import test from "node:test";
import assert from "node:assert/strict";
import { webcrypto } from "node:crypto";
import apiHandler from "../../api-handler.mjs";

if (!globalThis.crypto) globalThis.crypto = webcrypto;

const post = {
  id: "12345678-1234-1234-1234-123456789abc",
  slug: "engineering-notes",
  title: "Engineering notes",
  body: "A test post stored through the diary API.",
  tag: "تطوير",
  location: "Yemen",
  imageUrl: null,
  isStory: true,
  mediaType: "image",
  isReel: false,
  projectUrl: null,
  likesCount: 0,
  createdAt: "2026-12-03T00:00:00.000Z",
};

function makeEnvironment() {
  const queries = [];
  const DB = {
    prepare(sql) {
      return {
        bind(...params) {
          return {
            async first() {
              if (sql.includes("FROM admin_sessions")) return { id: "admin-1", email: "owner@example.test" };
              if (sql.includes("FROM admin_user_roles")) return { allowed: 1 };
              if (sql.includes("SELECT value_json FROM site_settings")) return { value_json: "1" };
              return null;
            },
            async run() { return { meta: { changes: 1 } }; },
            async all() { return { results: [], meta: { changes: 0 } }; },
          };
        },
      };
    },
    async query(sql, params = []) {
      queries.push({ sql, params });
      if (sql.includes("SELECT 1 FROM daily_posts WHERE slug=$1")) return { rows: [] };
      if (sql.includes("INSERT INTO daily_posts")) return { rows: [{ ...post, ...{
        id: params[0], slug: params[1], title: params[2], body: params[3], tag: params[4],
        location: params[5], imageUrl: params[6], isStory: params[7], mediaType: params[8], isReel: params[9], projectUrl: params[10],
      }}] };
      if (sql.includes("UPDATE daily_posts d SET")) return { rows: [{ ...post, title: params[0], body: params[1], tag: params[2], location: params[3], imageUrl: params[4], isStory: params[5], mediaType: params[6], isReel: params[7], projectUrl: params[8] }] };
      if (sql.includes("FROM audit_logs WHERE resource_type='daily_posts'")) return { rows: [{ id: "audit-1", action: "update", before: "{\\"title\\":\\"Old title\\"}", after: "{\\"title\\":\\"New title\\"}", createdAt: "2026-12-19T00:00:00.000Z" }] };
      if (sql.includes("UPDATE daily_posts SET likes_count=likes_count+1")) return { rows: [{ likes_count: 1 }] };
      if (sql.includes("FROM daily_posts ORDER BY created_at DESC")) return { rows: [post] };
      return { rows: [] };
    },
  };
  return { DB, queries, ALLOWED_ORIGINS: "https://mghalaosimi-web.vercel.app", RATE_LIMIT_PER_MINUTE: "120" };
}

async function call(path, { method = "GET", body, token } = {}) {
  const env = makeEnvironment();
  const request = new Request("https://mghalaosimi-web.vercel.app" + path, {
    method,
    headers: {
      Origin: "https://mghalaosimi-web.vercel.app",
      ...(token ? { Authorization: "Bearer " + token } : {}),
      ...(body ? { "Content-Type": "application/json" } : {}),
    },
    ...(body ? { body: JSON.stringify(body) } : {}),
  });
  const response = await apiHandler.fetch(request, env);
  return { response, data: await response.json(), queries: env.queries };
}

test("public diary GET uses a bound limit and returns diary rows", async () => {
  const { response, data, queries } = await call("/api/diaries?limit=3");
  assert.equal(response.status, 200);
  assert.equal(data.data[0].slug, "engineering-notes");
  const query = queries.find((item) => item.sql.includes("FROM daily_posts ORDER BY"));
  assert.ok(query);
  assert.match(query.sql, /LIMIT \$1/);
  assert.deepEqual(query.params, [3]);
});

test("diary POST rejects anonymous callers and accepts an authorized admin", async () => {
  const payload = { slug: "engineering-notes", title: "Engineering notes", body: "A test post stored through the diary API.", tag: "تطوير", location: "Yemen", imageUrl: "/assets/reel.mp4", isStory: true, mediaType: "video", isReel: true, projectUrl: "/projects/waynah" };
  const anonymous = await call("/api/diaries", { method: "POST", body: payload });
  assert.equal(anonymous.response.status, 401);

  const { response, data, queries } = await call("/api/diaries", { method: "POST", body: payload, token: "valid-admin-session-token" });
  assert.equal(response.status, 201);
  assert.equal(data.slug, payload.slug);
  const insert = queries.find((item) => item.sql.includes("INSERT INTO daily_posts"));
  assert.ok(insert);
  assert.match(insert.sql, /VALUES\(\$1,\$2,\$3,\$4,\$5,\$6,\$7,\$8,\$9,\$10,\$11,\$12\)/);
  assert.deepEqual(insert.params.slice(1, 12), [payload.slug, payload.title, payload.body, payload.tag, payload.location, payload.imageUrl, payload.isStory, payload.mediaType, payload.isReel, payload.projectUrl, "waynah"]);
  assert.match(insert.params[12], /^[0-9a-f-]{36}$/i, "creation must bind a distinct audit event id");
  assert.equal(insert.params[13], "admin-1", "creation audit must identify the authenticated owner");
  assert.match(insert.sql, /INSERT INTO audit_logs[\s\S]*to_jsonb\(created\)::text/);
});


test("diary PATCH preserves canonical identity and atomically records before/after snapshots", async () => {
  const id = "12345678-1234-1234-1234-123456789abc";
  const payload = { title: "Updated notes", body: "Updated diary body.", tag: "تطوير", location: "Yemen", imageUrl: "/assets/notes.png", isStory: true, mediaType: "image", isReel: false, projectUrl: "/projects/waynah" };
  const { response, data, queries } = await call("/api/diaries/" + id, { method: "PATCH", body: payload, token: "valid-admin-session-token" });
  assert.equal(response.status, 200);
  assert.equal(data.title, payload.title);
  const update = queries.find((item) => item.sql.includes("UPDATE daily_posts d SET"));
  assert.ok(update);
  assert.match(update.sql, /FROM daily_posts WHERE id=\$11 FOR UPDATE/);
  assert.match(update.sql, /INSERT INTO audit_logs[\s\S]*to_jsonb\(b\)::text[\s\S]*to_jsonb\(u\)::text/);
  assert.deepEqual(update.params.slice(0, 11), [payload.title, payload.body, payload.tag, payload.location, payload.imageUrl, payload.isStory, payload.mediaType, payload.isReel, payload.projectUrl, "waynah", id]);
  assert.match(update.params[11], /^[0-9a-f-]{36}$/i);
  assert.equal(update.params[12], "admin-1");
});

test("diary revision history requires owner read permission and returns audit snapshots", async () => {
  const id = "12345678-1234-1234-1234-123456789abc";
  const { response, data, queries } = await call("/api/admin/diaries/" + id + "/revisions", { token: "valid-admin-session-token" });
  assert.equal(response.status, 200);
  assert.equal(data.total, 1);
  assert.equal(data.data[0].action, "update");
  const history = queries.find((item) => item.sql.includes("FROM audit_logs WHERE resource_type='daily_posts'"));
  assert.ok(history);
  assert.deepEqual(history.params, [id]);
  assert.match(history.sql, /ORDER BY created_at DESC,id DESC LIMIT 50/);
});

test("diary like increments the count with one atomic parameterized update", async () => {
  const { response, data, queries } = await call("/api/diaries/12345678-1234-1234-1234-123456789abc/like", { method: "POST" });
  assert.equal(response.status, 200);
  assert.equal(data.likesCount, 1);
  const update = queries.find((item) => item.sql.includes("UPDATE daily_posts SET likes_count"));
  assert.ok(update);
  assert.match(update.sql, /WHERE id=\$1 RETURNING likes_count/);
  assert.deepEqual(update.params, ["12345678-1234-1234-1234-123456789abc"]);
});
