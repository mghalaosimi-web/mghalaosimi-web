import assert from "node:assert/strict";
import test, { afterEach, mock } from "node:test";
import worker from "../../../cloudflare/admin-worker.mjs";

afterEach(() => mock.restoreAll());

const assets = { fetch: async () => new Response("asset", { status: 200 }) };

test("same-origin API requests proxy to the fixed HTTPS origin and strip browser cookies", async () => {
  let upstreamRequest;
  mock.method(globalThis, "fetch", async (request) => {
    upstreamRequest = request;
    return new Response("upstream-ok", { status: 200, headers: { "content-type": "text/plain" } });
  });

  const response = await worker.fetch(new Request(
    "https://admin.example/api/admin/projects?limit=10",
    { headers: { Origin: "https://admin.example", Cookie: "admin_session=must-not-forward", "Cookie2": "legacy=1" } },
  ), { ASSETS: assets });

  assert.equal(response.status, 200);
  assert.equal(await response.text(), "upstream-ok");
  assert.equal(upstreamRequest.url, "https://mghalaosimi-web.vercel.app/api/admin/projects?limit=10");
  assert.equal(upstreamRequest.headers.get("origin"), "https://mghalaosimi-web.vercel.app");
  assert.equal(upstreamRequest.headers.has("cookie"), false);
  assert.equal(upstreamRequest.headers.has("cookie2"), false);
  assert.equal(upstreamRequest.redirect, "manual");
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow, noarchive");
});

test("cross-origin API requests are rejected before contacting the upstream API", async () => {
  let upstreamCalled = false;
  mock.method(globalThis, "fetch", async () => {
    upstreamCalled = true;
    return new Response("unexpected", { status: 200 });
  });

  const response = await worker.fetch(new Request(
    "https://admin.example/api/admin/records",
    { headers: { Origin: "https://attacker.example" } },
  ), { ASSETS: assets });

  assert.equal(response.status, 403);
  assert.equal((await response.json()).error.code, "ORIGIN_DENIED");
  assert.equal(upstreamCalled, false);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("an explicitly configured additional UI origin is accepted", async () => {
  let upstreamCalled = false;
  mock.method(globalThis, "fetch", async () => {
    upstreamCalled = true;
    return new Response(null, { status: 204 });
  });

  const response = await worker.fetch(new Request(
    "https://admin.example/api/admin/session",
    { headers: { Origin: "https://admin-preview.example" } },
  ), { ASSETS: assets, ADMIN_UI_ORIGINS: "https://admin-preview.example" });

  assert.equal(response.status, 204);
  assert.equal(upstreamCalled, true);
});

test("invalid non-HTTPS API origins fail closed", async () => {
  let upstreamCalled = false;
  mock.method(globalThis, "fetch", async () => {
    upstreamCalled = true;
    return new Response("unexpected", { status: 200 });
  });

  const response = await worker.fetch(new Request("https://admin.example/api/admin/session"), {
    ASSETS: assets,
    API_ORIGIN: "http://localhost:3000",
  });

  assert.equal(response.status, 503);
  assert.equal((await response.json()).error.code, "ADMIN_API_NOT_CONFIGURED");
  assert.equal(upstreamCalled, false);
});

test("upstream network failures return a sanitized 502 response", async () => {
  mock.method(globalThis, "fetch", async () => {
    throw new Error("sensitive upstream socket details");
  });

  const response = await worker.fetch(new Request(
    "https://admin.example/api/admin/session",
    { headers: { Origin: "https://admin.example" } },
  ), { ASSETS: assets });

  assert.equal(response.status, 502);
  const body = await response.json();
  assert.equal(body.error.code, "ADMIN_API_UPSTREAM_UNAVAILABLE");
  assert.equal(JSON.stringify(body).includes("sensitive upstream"), false);
  assert.equal(response.headers.get("cache-control"), "no-store");
});

test("static assets retain the administration security headers", async () => {
  const response = await worker.fetch(new Request("https://admin.example/"), { ASSETS: assets });

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow, noarchive");
  assert.equal(response.headers.get("cache-control"), "no-store");
});
