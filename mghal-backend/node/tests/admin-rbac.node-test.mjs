import test from "node:test";
import assert from "node:assert/strict";
import apiHandler from "../../api-handler.mjs";

const actorId = "owner-user-1";
const targetId = "editor-user-2";
const token = "unit-test-admin-session-token";

function makeDb({ actorRole = "owner", targetRole = "editor", hasPermission = true } = {}) {
  const calls = [];
  let batches = 0;
  const DB = {
    prepare(sql) {
      const statement = {
        sql,
        params: [],
        bind(...params) { this.params = params; return this; },
        async first() {
          calls.push({ sql, params: this.params, method: "first" });
          if (sql.includes("SELECT value_json FROM site_settings WHERE key=?")) return { value_json: "1" };
          if (sql.includes("FROM admin_sessions s JOIN admin_users u")) return { id: actorId, email: "owner@example.test" };
          if (sql.includes("FROM admin_user_roles ur JOIN role_permissions rp")) return hasPermission ? { ok: 1 } : null;
          if (sql.includes("SELECT r.name FROM admin_user_roles ur JOIN roles r")) return { name: actorRole };
          if (sql.includes("SELECT id FROM roles WHERE name=?")) return { id: "role-" + this.params[0] };
          if (sql.includes("SELECT u.id,r.name role FROM admin_users")) return { id: targetId, role: targetRole };
          return null;
        },
        async all() { calls.push({ sql, params: this.params, method: "all" }); return { results: [] }; },
        async run() { calls.push({ sql, params: this.params, method: "run" }); return { meta: { changes: 1 } }; },
      };
      return statement;
    },
    async batch(statements) {
      batches += 1;
      calls.push({ batch: statements.map((item) => ({ sql: item.sql, params: item.params })) });
      return statements.map(() => ({ meta: { changes: 1 } }));
    },
  };
  return { DB, calls, get batches() { return batches; } };
}

async function invoke({ actorRole, targetRole, hasPermission = true, target = targetId, role = "analyst" } = {}) {
  const db = makeDb({ actorRole, targetRole, hasPermission });
  const response = await apiHandler.fetch(
    new Request("https://mghalaosimi-web.vercel.app/api/admin/users/" + target + "/role", {
      method: "PATCH",
      headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
      body: JSON.stringify({ role }),
    }),
    { DB: db.DB, ALLOWED_ORIGINS: "https://mghalaosimi-web.vercel.app" },
  );
  return { response, data: await response.json(), db };
}

test("role assignment requires users.manage permission", async () => {
  const result = await invoke({ actorRole: "owner", hasPermission: false });
  assert.equal(result.response.status, 403);
  assert.equal(result.data.error.code, "FORBIDDEN");
  assert.equal(result.db.batches, 0);
});

test("editor with users.manage cannot reassign administrative roles", async () => {
  const result = await invoke({ actorRole: "editor", hasPermission: true });
  assert.equal(result.response.status, 403);
  assert.match(result.data.error.message, /Only the owner/);
  assert.equal(result.db.batches, 0);
});

test("owner cannot change their own role", async () => {
  const result = await invoke({ actorRole: "owner", target: actorId });
  assert.equal(result.response.status, 409);
  assert.equal(result.data.error.code, "SELF_ROLE_CHANGE_DENIED");
  assert.equal(result.db.batches, 0);
});

test("owner cannot assign or replace the owner role", async () => {
  const invalidAssignment = await invoke({ actorRole: "owner", role: "owner" });
  assert.equal(invalidAssignment.response.status, 400);
  assert.equal(invalidAssignment.data.error.code, "VALIDATION_ERROR");
  assert.equal(invalidAssignment.db.batches, 0);

  const protectedTarget = await invoke({ actorRole: "owner", targetRole: "owner", role: "editor" });
  assert.equal(protectedTarget.response.status, 409);
  assert.equal(protectedTarget.data.error.code, "OWNER_ROLE_PROTECTED");
  assert.equal(protectedTarget.db.batches, 0);
});

test("owner can reassign a non-owner role and the operation records an audit event", async () => {
  const result = await invoke({ actorRole: "owner", targetRole: "editor", role: "analyst" });
  assert.equal(result.response.status, 200);
  assert.deepEqual(result.data, { success: true, id: targetId, role: "analyst" });
  assert.equal(result.db.batches, 1);
  const batch = result.db.calls.find((call) => Array.isArray(call.batch));
  assert.ok(batch);
  const audit = batch.batch.find((statement) => statement.sql.includes("INSERT INTO audit_logs"));
  assert.ok(audit);
  assert.equal(audit.params[1], actorId);
  assert.equal(audit.params[2], "role_change");
  assert.equal(audit.params[3], "admin_user");
  assert.equal(audit.params[4], targetId);
  assert.deepEqual(JSON.parse(audit.params[5]), { role: "editor" });
  assert.deepEqual(JSON.parse(audit.params[6]), { role: "analyst" });
});
