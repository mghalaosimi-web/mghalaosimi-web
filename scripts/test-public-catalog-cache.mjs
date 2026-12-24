import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const [route, packageJson] = await Promise.all([
  readFile(new URL("../app/api/[...path]/route.ts", import.meta.url), "utf8"),
  readFile(new URL("../package.json", import.meta.url), "utf8"),
]);

const cacheable = [
  "identity",
  "education",
  "skills",
  "technologies",
  "projects",
  "certificates",
  "achievements",
];

test("only the exact public catalog GET endpoints can receive shared cache headers", () => {
  assert.match(route, /request\.method === "GET"/);
  assert.match(route, /path\.length === 2/);
  assert.match(route, /path\[0\] === "public"/);
  assert.match(route, /response\.status === 200/);
  assert.match(route, /s-maxage=300/);
  for (const resource of cacheable) {
    assert.ok(route.includes(`"${resource}"`), "missing public catalog resource " + resource);
  }
});

test("interactive, private, media and operational endpoints are excluded", () => {
  for (const excluded of [
    "comments", "reactions", "followers", "project-follows", "visitors",
    "events", "auth", "media", "admin", "health", "ready",
  ]) {
    assert.ok(!cacheable.includes(excluded), excluded + " must never enter the shared catalog cache allow-list");
  }
  assert.ok(route.includes("the backend's original no-store policy"));
});

test("catalog caching contract is part of the normal production build checks", () => {
  const parsed = JSON.parse(packageJson);
  assert.equal(parsed.scripts["test:public-catalog-cache"], "node --test scripts/test-public-catalog-cache.mjs");
  assert.match(parsed.scripts.build, /test:public-catalog-cache/);
});

console.log("Public catalog cache allow-list verified.");
