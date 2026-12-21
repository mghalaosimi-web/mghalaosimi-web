import test from "node:test";
import assert from "node:assert/strict";
import apiHandler from "../../api-handler.mjs";

function makeDb(mediaRow) {
  const statements = [];
  const DB = {
    prepare(sql) {
      const statement = {
        sql,
        params: [],
        bind(...params) { this.params = params; return this; },
        async run() {
          statements.push({ sql: this.sql, params: this.params, method: "run" });
          return { meta: { changes: 1 } };
        },
        async first() {
          statements.push({ sql: this.sql, params: this.params, method: "first" });
          if (this.sql.includes("SELECT value_json FROM site_settings WHERE key=?")) return { value_json: "1" };
          if (this.sql.includes("SELECT m.blob_data")) return mediaRow;
          return null;
        },
        async all() {
          statements.push({ sql: this.sql, params: this.params, method: "all" });
          return { results: [] };
        },
      };
      return statement;
    },
  };
  return { DB, statements };
}

async function requestMedia(mediaRow) {
  const db = makeDb(mediaRow);
  const response = await apiHandler.fetch(
    new Request("https://mghalaosimi-web.vercel.app/api/public/media/media-123"),
    { DB: db.DB, ALLOWED_ORIGINS: "https://mghalaosimi-web.vercel.app" },
  );
  return { response, db };
}

test("public media is served with the documented one-day cache and restrictive content headers", async () => {
  const bytes = Uint8Array.from([0x89, 0x50, 0x4e, 0x47]);
  const { response, db } = await requestMedia({ blob_data: bytes, mime_type: "image/png" });

  assert.equal(response.status, 200);
  assert.equal(response.headers.get("content-type"), "image/png");
  assert.equal(response.headers.get("cache-control"), "public, max-age=86400");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("content-security-policy"), "default-src 'none'; sandbox");
  assert.deepEqual(new Uint8Array(await response.arrayBuffer()), bytes);

  const mediaQuery = db.statements.find((item) => item.sql.includes("SELECT m.blob_data"))?.sql || "";
  assert.match(mediaQuery, /visibility.*IN \('public','unlisted'\)/);
  assert.match(mediaQuery, /lifecycle_state.*='active'/);
  assert.ok(mediaQuery.includes("p.is_published=1"));
  assert.ok(mediaQuery.includes("a.status='Published'"));
  assert.ok(mediaQuery.includes("c.is_published=1"));
});

test("media excluded by visibility, lifecycle or publication linkage is indistinguishable from missing media", async () => {
  const { response, db } = await requestMedia(null);
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), {
    error: { code: "MEDIA_NOT_FOUND", message: "Public media not found" },
  });
  assert.ok(db.statements.some((item) => item.sql.includes("visibility") && item.sql.includes("lifecycle_state")));
});
