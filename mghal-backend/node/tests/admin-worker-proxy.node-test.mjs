import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import test from "node:test";
import { createAdminWorker } from "../../../cloudflare/admin-worker-runtime.mjs";

const ADMIN_ORIGIN = "https://mghal-admin.m-gh-alaosimi.workers.dev";

function createHarness(options = {}) {
  const clients = [];
  const apiCalls = [];
  const invalidationRequests = [];
  class FakeClient {
    constructor(config) { this.config = config; this.queries = []; this.ended = false; clients.push(this); }
    async connect() { if (options.connectError) throw options.connectError; this.connected = true; }
    async query(sql, params = []) {
      this.queries.push({ sql, params });
      if (options.queryError) throw options.queryError;
      return { rows: [{ ok: 1 }], rowCount: 1 };
    }
    async end() { this.ended = true; }
  }
  class FakePreparedDatabase { constructor(pool) { this.pool = pool; } }
  const apiHandler = {
    async fetch(request, env) {
      apiCalls.push({ request, env });
      if (options.apiError) throw options.apiError;
      return Response.json({
        path: new URL(request.url).pathname,
        search: new URL(request.url).search,
        originAllowlist: env.ALLOWED_ORIGINS,
        hasDatabase: env.DB instanceof FakePreparedDatabase,
        clientIp: request.headers.get("X-Client-IP"),
        hasCookie: request.headers.has("cookie"),
        authorization: request.headers.get("authorization"),
      });
    },
  };
  const worker = createAdminWorker({
    Client: FakeClient,
    apiHandler,
    PgPreparedDatabase: FakePreparedDatabase,
    fetchImpl: async (url, init) => { invalidationRequests.push({ url, init }); return new Response(null, { status: 200 }); },
  });
  return {
    worker,
    clients,
    apiCalls,
    invalidationRequests,
    env: {
      ASSETS: { fetch: async () => new Response("static-admin-asset", { status: 200 }) },
      HYPERDRIVE: { connectionString: "postgresql://runtime:opaque@hyperdrive.local:5432/mghal_portfolio" },
    },
  };
}

test("admin API executes locally through the Hyperdrive PostgreSQL binding", async () => {
  const harness = createHarness();
  const response = await harness.worker.fetch(new Request(
    ADMIN_ORIGIN + "/api/admin/dashboard?locale=ar",
    { headers: {
      Origin: ADMIN_ORIGIN,
      Authorization: "Bearer owner-session-token",
      Cookie: "legacy_cookie=must-not-forward",
      "CF-Connecting-IP": "203.0.113.10",
    } },
  ), harness.env);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.path, "/api/admin/dashboard");
  assert.equal(body.search, "?locale=ar");
  assert.equal(body.originAllowlist, ADMIN_ORIGIN);
  assert.equal(body.hasDatabase, true);
  assert.equal(body.clientIp, "203.0.113.10");
  assert.equal(body.hasCookie, false);
  assert.equal(body.authorization, "Bearer owner-session-token");
  assert.equal(harness.apiCalls[0].env.LOGIN_CHALLENGE_REQUIRED, "true");
  assert.equal(harness.clients.length, 1);
  assert.equal(harness.clients[0].connected, true);
  assert.equal(harness.clients[0].ended, true);
  assert.equal(harness.clients[0].config.application_name, "mghal-admin-cloudflare");
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("x-robots-tag"), "noindex, nofollow, noarchive");
});

test("health requests are routed to the shared API health handler", async () => {
  const harness = createHarness();
  const response = await harness.worker.fetch(new Request(ADMIN_ORIGIN + "/api/health"), harness.env);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).path, "/health");
  assert.equal(harness.clients[0].ended, true);
});

test("readiness verifies a live PostgreSQL query without invoking the API handler", async () => {
  const harness = createHarness();
  const response = await harness.worker.fetch(new Request(ADMIN_ORIGIN + "/api/ready"), harness.env);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ready", database: "connected" });
  assert.equal(harness.clients[0].queries[0].sql, "SELECT 1 AS ok");
  assert.equal(harness.apiCalls.length, 0);
  assert.equal(harness.clients[0].ended, true);
});

test("cross-origin API requests are rejected before database access", async () => {
  const harness = createHarness();
  const response = await harness.worker.fetch(new Request(
    ADMIN_ORIGIN + "/api/admin/dashboard",
    { headers: { Origin: "https://attacker.example" } },
  ), harness.env);
  assert.equal(response.status, 403);
  assert.equal((await response.json()).error.code, "ORIGIN_DENIED");
  assert.equal(harness.clients.length, 0);
  assert.equal(harness.apiCalls.length, 0);
});

test("API requests fail closed when Hyperdrive is not configured", async () => {
  const harness = createHarness();
  const response = await harness.worker.fetch(
    new Request(ADMIN_ORIGIN + "/api/admin/dashboard"),
    { ...harness.env, HYPERDRIVE: undefined },
  );
  assert.equal(response.status, 503);
  assert.equal((await response.json()).error.code, "ADMIN_DATABASE_NOT_CONFIGURED");
  assert.equal(harness.clients.length, 0);
});

test("unsupported methods are rejected before opening a database connection", async () => {
  const harness = createHarness();
  const response = await harness.worker.fetch(
    new Request(ADMIN_ORIGIN + "/api/admin/dashboard", { method: "PUT" }),
    harness.env,
  );
  assert.equal(response.status, 405);
  assert.equal((await response.json()).error.code, "METHOD_NOT_ALLOWED");
  assert.equal(harness.clients.length, 0);
});

test("oversized request bodies are rejected before opening a database connection", async () => {
  const harness = createHarness();
  const body = "x".repeat(2_500_001);
  const response = await harness.worker.fetch(new Request(
    ADMIN_ORIGIN + "/api/admin/media",
    { method: "POST", headers: { Origin: ADMIN_ORIGIN }, body },
  ), harness.env);
  assert.equal(response.status, 413);
  assert.equal((await response.json()).error.code, "PAYLOAD_TOO_LARGE");
  assert.equal(harness.clients.length, 0);
});

test("CORS preflight is handled without opening a PostgreSQL connection", async () => {
  const harness = createHarness();
  const response = await harness.worker.fetch(new Request(
    ADMIN_ORIGIN + "/api/admin/dashboard",
    { method: "OPTIONS", headers: { Origin: ADMIN_ORIGIN, "Access-Control-Request-Method": "POST" } },
  ), harness.env);
  assert.equal(response.status, 200);
  assert.equal(harness.clients.length, 0);
  assert.equal(harness.apiCalls.length, 1);
});

test("database connection failures return a sanitized 503 response", async () => {
  const harness = createHarness({ connectError: new Error("private database password details") });
  const response = await harness.worker.fetch(new Request(ADMIN_ORIGIN + "/api/admin/dashboard"), harness.env);
  assert.equal(response.status, 503);
  const body = await response.text();
  assert.ok(body.includes("ADMIN_DATABASE_UNAVAILABLE"));
  assert.equal(body.includes("private database password"), false);
  assert.equal(harness.clients[0].ended, false);
});

test("API handler failures return a sanitized 500 response and close the connection", async () => {
  const harness = createHarness({ apiError: new Error("private SQL statement details") });
  const response = await harness.worker.fetch(new Request(ADMIN_ORIGIN + "/api/admin/dashboard"), harness.env);
  assert.equal(response.status, 500);
  const body = await response.text();
  assert.ok(body.includes("INTERNAL_ERROR"));
  assert.equal(body.includes("private SQL statement"), false);
  assert.equal(harness.clients[0].ended, true);
});


test("public cache invalidation maps resource aliases and signs the webhook payload", async () => {
  const harness = createHarness();
  const secret = "test-secret-value-that-is-long-enough";
  const env = {
    ...harness.env,
    REVALIDATE_HMAC_SECRET: secret,
    PUBLIC_SITE_URL: "https://mghalaosimi-web.vercel.app",
  };
  await harness.worker.fetch(new Request(ADMIN_ORIGIN + "/api/admin/projects"), env);
  await harness.apiCalls[0].env.onContentMutated({
    action: "edit",
    resourceType: "projects",
    id: "project-123",
    slug: "project-123",
    locales: ["ar", "en"],
    visibility: "public",
  });

  assert.equal(harness.invalidationRequests.length, 1);
  const { url, init } = harness.invalidationRequests[0];
  assert.equal(url, "https://mghalaosimi-web.vercel.app/api/public/revalidate");
  const event = JSON.parse(init.body);
  assert.equal(event.resource.type, "project");
  assert.equal(event.resource.id, "project-123");
  assert.deepEqual(event.resource.locales, ["ar", "en"]);
  const headers = new Headers(init.headers);
  const timestamp = headers.get("X-Mghal-Timestamp");
  const expected = createHmac("sha256", secret).update(timestamp + "." + init.body, "utf8").digest("hex");
  assert.equal(headers.get("X-Mghal-Signature"), "sha256=" + expected);
  assert.equal(headers.get("X-Mghal-Key-Id"), "mghal-admin-worker");
});

test("static assets remain isolated from the database runtime", async () => {
  const harness = createHarness();
  const response = await harness.worker.fetch(new Request(ADMIN_ORIGIN + "/"), harness.env);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "static-admin-asset");
  assert.equal(harness.clients.length, 0);
  assert.equal(response.headers.get("x-frame-options"), "DENY");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
});
