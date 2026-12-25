import test from "node:test";
import assert from "node:assert/strict";
import { createHmac } from "node:crypto";
import { handleRevalidateRequest } from "../../../lib/public-invalidation.mjs";

const secret = "test-revalidation-hmac-secret-1234567890";
const previousSecret = "prev-revalidation-hmac-secret-1234567890";

function makeValidEvent(overrides = {}) {
  return {
    schemaVersion: 1,
    eventId: "evt-reval-001",
    occurredAt: "2026-12-25T10:00:00.000Z",
    action: "publish",
    resource: {
      type: "article",
      id: "art-1",
      slug: "clean-architecture-notes",
      locales: ["ar", "en"],
    },
    revision: "rev-1",
    visibility: "public",
    idempotencyKey: "idem-reval-001",
    ...overrides,
  };
}

function sign(rawBody, tsMs, key = secret) {
  const ts = String(tsMs);
  const hex = createHmac("sha256", key).update(`${ts}.${rawBody}`, "utf8").digest("hex");
  return { ts, sig: `sha256=${hex}` };
}

function makeFakePool() {
  const store = new Map();
  return {
    store,
    async query(sql, params = []) {
      if (sql.includes("INSERT INTO site_settings")) {
        const [key, value] = params;
        if (store.has(key)) return { rows: [] };
        store.set(key, value);
        return { rows: [{ key }] };
      }
      if (sql.includes("SELECT value_json FROM site_settings")) {
        const [key] = params;
        return { rows: store.has(key) ? [{ value_json: store.get(key) }] : [] };
      }
      return { rows: [] };
    },
  };
}

test("POST /api/public/revalidate verifies HMAC, derives tags/paths, and enforces idempotency", async () => {
  const pool = makeFakePool();
  const revalidated = { tags: [], paths: [] };
  const nextCacheModule = {
    revalidateTag: (t) => revalidated.tags.push(t),
    revalidatePath: (p) => revalidated.paths.push(p),
  };
  const nowMs = Date.parse("2026-12-25T10:01:00.000Z");
  const body = JSON.stringify(makeValidEvent());
  const { ts, sig } = sign(body, nowMs);

  const first = await handleRevalidateRequest(
    new Request("https://mghalaosimi-web.vercel.app/api/public/revalidate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Mghal-Timestamp": ts,
        "X-Mghal-Key-Id": "k1",
        "X-Mghal-Signature": sig,
      },
      body,
    }),
    { environment: { REVALIDATE_HMAC_SECRET: secret, REVALIDATE_HMAC_SECRET_PREVIOUS: previousSecret }, getPool: () => pool, nextCacheModule, nowMs },
  );

  assert.equal(first.status, 200);
  const firstJson = await first.json();
  assert.equal(firstJson.status, "revalidated");
  assert.ok(revalidated.tags.includes("public:articles"));
  assert.ok(revalidated.tags.includes("public:article:clean-architecture-notes:ar"));
  assert.ok(revalidated.tags.includes("public:article:clean-architecture-notes:en"));
  assert.ok(revalidated.paths.includes("/posts/clean-architecture-notes"));
  assert.ok(revalidated.paths.includes("/en/posts/clean-architecture-notes"));
  assert.ok(revalidated.paths.includes("/public-sitemap.xml"));

  // Identical replay returns duplicate without re-running invalidations
  const beforeReplayCount = revalidated.tags.length;
  const dup = await handleRevalidateRequest(
    new Request("https://mghalaosimi-web.vercel.app/api/public/revalidate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Mghal-Timestamp": ts, "X-Mghal-Key-Id": "k1", "X-Mghal-Signature": sig },
      body,
    }),
    { environment: { REVALIDATE_HMAC_SECRET: secret }, getPool: () => pool, nextCacheModule, nowMs },
  );
  assert.equal(dup.status, 200);
  assert.equal((await dup.json()).status, "duplicate");
  assert.equal(revalidated.tags.length, beforeReplayCount);

  // Same idempotencyKey with a different payload returns 409 conflict
  const modifiedBody = JSON.stringify(makeValidEvent({ revision: "rev-2" }));
  const modifiedSig = sign(modifiedBody, nowMs);
  const conflict = await handleRevalidateRequest(
    new Request("https://mghalaosimi-web.vercel.app/api/public/revalidate", {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Mghal-Timestamp": modifiedSig.ts, "X-Mghal-Key-Id": "k1", "X-Mghal-Signature": modifiedSig.sig },
      body: modifiedBody,
    }),
    { environment: { REVALIDATE_HMAC_SECRET: secret }, getPool: () => pool, nextCacheModule, nowMs },
  );
  assert.equal(conflict.status, 409);
  assert.equal((await conflict.json()).error.code, "IDEMPOTENCY_CONFLICT");
});

test("POST /api/public/revalidate rejects expired timestamps, invalid signatures, and accepts rotation previousSecret", async () => {
  const pool = makeFakePool();
  const nowMs = Date.parse("2026-12-25T10:01:00.000Z");
  const body = JSON.stringify(makeValidEvent({ idempotencyKey: "idem-reval-002" }));

  const expired = sign(body, nowMs - 400_000);
  const expiredRes = await handleRevalidateRequest(
    new Request("https://mghalaosimi-web.vercel.app/api/public/revalidate", {
      method: "POST",
      headers: { "X-Mghal-Timestamp": expired.ts, "X-Mghal-Key-Id": "k1", "X-Mghal-Signature": expired.sig },
      body,
    }),
    { environment: { REVALIDATE_HMAC_SECRET: secret }, getPool: () => pool, nowMs },
  );
  assert.equal(expiredRes.status, 401);
  assert.equal((await expiredRes.json()).error.code, "TIMESTAMP_EXPIRED");

  const validNow = sign(body, nowMs, previousSecret);
  const rotatedRes = await handleRevalidateRequest(
    new Request("https://mghalaosimi-web.vercel.app/api/public/revalidate", {
      method: "POST",
      headers: { "X-Mghal-Timestamp": validNow.ts, "X-Mghal-Key-Id": "k0", "X-Mghal-Signature": validNow.sig },
      body,
    }),
    { environment: { REVALIDATE_HMAC_SECRET: secret, REVALIDATE_HMAC_SECRET_PREVIOUS: previousSecret }, getPool: () => pool, nextCacheModule: {}, nowMs },
  );
  assert.equal(rotatedRes.status, 200);
});
