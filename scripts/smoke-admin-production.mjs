import assert from "node:assert/strict";

const adminOrigin = "https://mghal-admin.m-gh-alaosimi.workers.dev";
const publicOrigin = "https://mghalaosimi-web.vercel.app";
const checks = [
  { name: "Admin static home", url: adminOrigin + "/", status: 200, html: true },
  { name: "Admin contact inbox page", url: adminOrigin + "/messages/", status: 200, html: true },
  { name: "Public Vercel API health", url: publicOrigin + "/api/health", status: 200, json: true },
  { name: "Admin Worker API health", url: adminOrigin + "/api/health", status: 200, json: true, origin: adminOrigin },
  { name: "Admin Worker API readiness", url: adminOrigin + "/api/ready", status: 200, json: true, origin: adminOrigin },
  { name: "Unauthenticated dashboard protection", url: adminOrigin + "/api/admin/dashboard", status: 401, json: true, origin: adminOrigin },
  { name: "Admin robots exclusion", url: adminOrigin + "/robots.txt", status: 200, text: "Disallow: /" },
];

const failures = [];
for (const check of checks) {
  try {
    const headers = check.origin ? { Origin: check.origin } : {};
    const response = await fetch(check.url, {
      method: "GET",
      headers,
      redirect: "manual",
      signal: AbortSignal.timeout(15_000),
    });
    const body = await response.text();
    if (response.status !== check.status) {
      failures.push(check.name + " expected HTTP " + check.status + " but received " + response.status);
      console.error("FAIL " + check.name + " — HTTP " + response.status + "; response: " + body.slice(0, 700));
      continue;
    }
    if (check.json) assert.doesNotThrow(() => JSON.parse(body), check.name + " must return valid JSON");
    if (check.html) assert.match(response.headers.get("content-type") || "", /text\/html/i, check.name + " must return HTML");
    if (check.text) assert.ok(body.includes(check.text), check.name + " must contain the expected directive");
    if (check.name === "Admin static home") {
      assert.match(response.headers.get("x-robots-tag") || "", /noindex/i, "admin pages must remain noindex");
    }
    console.log("PASS " + check.name + " — HTTP " + response.status);
  } catch (error) {
    failures.push(check.name + ": " + (error?.message || String(error)));
    console.error("FAIL " + check.name + " — " + (error?.message || String(error)));
  }
}
if (failures.length) throw new Error("Live administration smoke checks failed: " + failures.join(" | "));
console.log("Live administration smoke checks passed; no authenticated or write operation was performed.");
