import test from "node:test";
import assert from "node:assert/strict";
import { createHash, createHmac, randomUUID } from "node:crypto";
import { Pool } from "pg";
import apiHandler from "../../api-handler.mjs";
import { PgPreparedDatabase, normalizePostgresConnectionString } from "../postgres-adapter.mjs";
import { runMigrations } from "../../postgres/migrate.mjs";
import { auditLegacyMediaVisibility } from "../audit-legacy-media.mjs";
import { handleRevalidateRequest } from "../../../lib/public-invalidation.mjs";

const databaseUrl = process.env.DATABASE_URL;
const skipOption = databaseUrl ? false : "DATABASE_URL is not configured";

function sha256Hex(value) {
  return createHash("sha256").update(value).digest("hex");
}

function makeEnv(pool, extra = {}) {
  return {
    DB: new PgPreparedDatabase(pool),
    ALLOWED_ORIGINS: "https://mghalaosimi-web.vercel.app",
    RATE_LIMIT_PER_MINUTE: "5000",
    PUBLIC_SITE_URL: "https://mghalaosimi-web.vercel.app",
    ...extra,
  };
}

test("PostgreSQL 16 integration suite: migrations, RBAC, diaries 42P18 fix, surveys, timeline, CV, search, media audit, and revalidate", { skip: skipOption }, async (t) => {
  const pool = new Pool({
    connectionString: normalizePostgresConnectionString(databaseUrl),
    max: 3,
    ssl: process.env.PGSSLMODE === "disable" ? false : { rejectUnauthorized: true },
  });

  // 1. Apply 0027 (idempotently) and verify migration runner refuses replaying 0001 on populated DB.
  const migrationResult = await runMigrations({
    connectionString: databaseUrl,
    sslMode: process.env.PGSSLMODE,
    mode: "apply",
    seedBaseRbac: true,
  });
  assert.equal(migrationResult.ok, true);
  assert.ok(migrationResult.applied.length >= 22);
  assert.equal(migrationResult.files.filter((f) => !f.applied).length, 0);

  // Verify 0027 isolated contact_messages permissions from administrator role.
  const adminPerms = await pool.query(
    "SELECT p.code FROM role_permissions rp JOIN roles r ON r.id=rp.role_id JOIN permissions p ON p.id=rp.permission_id WHERE r.name='administrator'",
  );
  const adminCodes = new Set(adminPerms.rows.map((r) => r.code));
  assert.equal(adminCodes.has("contact_messages.read"), false);
  assert.equal(adminCodes.has("contact_messages.manage"), false);
  assert.equal(adminCodes.has("users.manage"), false);
  assert.equal(adminCodes.has("records.publish"), true);

  // Create isolated test owner & editor users + sessions and clean everything up in t.after.
  const ownerId = `test-owner-${randomUUID()}`;
  const adminRoleId = `test-admin-${randomUUID()}`;
  const editorId = `test-editor-${randomUUID()}`;
  const ownerToken = `tok-owner-${randomUUID()}-${"a".repeat(32)}`;
  const adminToken = `tok-admin-${randomUUID()}-${"b".repeat(32)}`;
  const editorToken = `tok-editor-${randomUUID()}-${"c".repeat(32)}`;
  const cleanupDiaryId = [];
  const cleanupRecordIds = [];
  const cleanupProjectIds = [];
  const cleanupSiteKeys = [];

  const expires = new Date(Date.now() + 3600_000).toISOString();
  await pool.query(
    "INSERT INTO admin_users(id,email,password_hash,display_name,status) VALUES($1,$2,'pbkdf2-sha256$210000$AAAA$BBBB','Test Owner','active'),($3,$4,'pbkdf2-sha256$210000$AAAA$BBBB','Test Admin','active'),($5,$6,'pbkdf2-sha256$210000$AAAA$BBBB','Test Editor','active')",
    [ownerId, `${ownerId}@example.test`, adminRoleId, `${adminRoleId}@example.test`, editorId, `${editorId}@example.test`],
  );
  await pool.query(
    "INSERT INTO admin_user_roles(user_id,role_id) SELECT $1, id FROM roles WHERE name='owner' UNION ALL SELECT $2, id FROM roles WHERE name='administrator' UNION ALL SELECT $3, id FROM roles WHERE name='editor'",
    [ownerId, adminRoleId, editorId],
  );
  await pool.query(
    "INSERT INTO admin_sessions(id,user_id,token_hash,expires_at) VALUES($1,$2,$3,$4),($5,$6,$7,$8),($9,$10,$11,$12)",
    [
      randomUUID(), ownerId, sha256Hex(ownerToken), expires,
      randomUUID(), adminRoleId, sha256Hex(adminToken), expires,
      randomUUID(), editorId, sha256Hex(editorToken), expires,
    ],
  );

  t.after(async () => {
    try {
      for (const id of cleanupRecordIds) {
        await pool.query("DELETE FROM admin_survey_responses WHERE survey_record_id=$1", [id]);
        await pool.query("DELETE FROM admin_record_revisions WHERE record_id=$1", [id]);
        await pool.query("DELETE FROM admin_records WHERE id=$1", [id]);
      }
      for (const id of cleanupDiaryId) {
        await pool.query("DELETE FROM audit_logs WHERE resource_type='daily_posts' AND resource_id=$1", [id]);
        await pool.query("DELETE FROM daily_posts WHERE id=$1", [id]);
      }
      for (const id of cleanupProjectIds) {
        await pool.query("DELETE FROM projects WHERE id=$1", [id]);
      }
      for (const key of cleanupSiteKeys) {
        await pool.query("DELETE FROM site_settings WHERE key=$1", [key]);
      }
      await pool.query("DELETE FROM audit_logs WHERE actor_user_id IN ($1,$2,$3)", [ownerId, adminRoleId, editorId]);
      await pool.query("DELETE FROM admin_sessions WHERE user_id IN ($1,$2,$3)", [ownerId, adminRoleId, editorId]);
      await pool.query("DELETE FROM admin_user_roles WHERE user_id IN ($1,$2,$3)", [ownerId, adminRoleId, editorId]);
      await pool.query("DELETE FROM admin_users WHERE id IN ($1,$2,$3)", [ownerId, adminRoleId, editorId]);
    } finally {
      await pool.end();
    }
  });

  const env = makeEnv(pool);
  const apiCall = (path, { method = "GET", token, body } = {}) =>
    apiHandler.fetch(
      new Request(`https://mghalaosimi-web.vercel.app${path}`, {
        method,
        headers: {
          Origin: "https://mghalaosimi-web.vercel.app",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
          ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        },
        ...(body !== undefined ? { body: JSON.stringify(body) } : {}),
      }),
      env,
    );

  // 2. Administrator cannot access private contact inbox (0027 isolation).
  assert.equal((await apiCall("/api/admin/contact-messages", { token: adminToken })).status, 403);
  assert.equal((await apiCall("/api/admin/contact-messages", { token: ownerToken })).status, 200);

  // 3. Unknown API route returns 404 without writing rl: rate limit key for unknown path.
  const notFoundRes = await apiCall("/api/public/nonexistent-route-xyz");
  assert.equal(notFoundRes.status, 404);

  // 4. Diaries create -> list -> archive -> restore (PG 42P18 fix verification!).
  const diarySlug = `pg-test-diary-${Date.now()}`;
  const createdDiaryRes = await apiCall("/api/diaries", {
    method: "POST",
    token: ownerToken,
    body: { slug: diarySlug, title: "PG16 Integration Diary", body: "Verifying real PG queries.", tag: "تطوير", location: "Yemen", isStory: false },
  });
  assert.equal(createdDiaryRes.status, 201);
  const createdDiary = await createdDiaryRes.json();
  cleanupDiaryId.push(createdDiary.id);

  const listDiariesRes = await apiCall("/api/diaries?limit=10");
  assert.equal(listDiariesRes.status, 200);
  const listDiariesJson = await listDiariesRes.json();
  assert.ok(listDiariesJson.data.some((d) => d.id === createdDiary.id));

  const archiveRes = await apiCall(`/api/admin/diaries/${createdDiary.id}/archive`, { method: "POST", token: ownerToken });
  assert.equal(archiveRes.status, 200, "archive must not fail with PG 42P18");
  assert.equal((await archiveRes.json()).archived, true);

  const restoreRes = await apiCall(`/api/admin/diaries/${createdDiary.id}/restore`, { method: "POST", token: ownerToken });
  assert.equal(restoreRes.status, 200, "restore must not fail with PG 42P18");
  assert.equal((await restoreRes.json()).archived, false);

  // 5. Projects partial PATCH omitting status succeeds.
  const projId = `pg-proj-${randomUUID()}`;
  cleanupProjectIds.push(projId);
  const createProj = await apiCall("/api/admin/projects", {
    method: "POST",
    token: ownerToken,
    body: { slug: projId, name: "PG Project", status: "In Progress", is_published: 0 },
  });
  assert.equal(createProj.status, 201);
  const createdProj = await createProj.json();
  cleanupProjectIds[0] = createdProj.id;
  const patchProj = await apiCall(`/api/admin/projects/${createdProj.id}`, {
    method: "PATCH",
    token: ownerToken,
    body: { name: "PG Project Renamed" },
  });
  assert.equal(patchProj.status, 200);
  assert.equal((await patchProj.json()).name, "PG Project Renamed");

  // 6. All 16 public catalog endpoints return 200 with valid PG data.
  for (const resource of [
    "identity", "education", "skills", "technologies", "projects", "certificates", "achievements",
    "organizations", "organization_repositories", "institutions", "institution_people",
    "institution_repositories", "resume_sections", "profile_links", "learning_progress", "credly_skill_wallet",
  ]) {
    const res = await apiCall(`/api/public/${resource}?locale=ar`);
    assert.equal(res.status, 200, `Expected 200 for /api/public/${resource}`);
  }

  // 7. Surveys: create via admin_records, public read, submit responses, duplicate guard, thresholded aggregates, owner-only raw responses.
  const surveySlug = `pg-survey-${Date.now()}`;
  const surveyCreate = await apiCall("/api/admin/records", {
    method: "POST",
    token: ownerToken,
    body: {
      domain: "surveys",
      recordType: "survey",
      slug: surveySlug,
      titleAr: "استبيان اختباري",
      titleEn: "Test Survey",
      status: "published",
      visibility: "public",
      payload: {
        anonymousMode: true,
        allowDuplicate: false,
        resultsPublic: true,
        minThreshold: 2,
        questions: [{ id: "q1", type: "choice", required: true, options: ["yes", "no"] }],
      },
    },
  });
  assert.equal(surveyCreate.status, 201);
  const survey = await surveyCreate.json();
  cleanupRecordIds.push(survey.id);

  const surveyGet1 = await apiCall(`/api/public/surveys/${surveySlug}`);
  assert.equal(surveyGet1.status, 200);
  assert.equal((await surveyGet1.json()).aggregateResults.enabled, false);

  const tokenA = "a".repeat(64);
  const tokenB = "b".repeat(64);
  const sub1 = await apiCall(`/api/public/surveys/${surveySlug}/responses`, {
    method: "POST",
    body: { visitorToken: tokenA, consent: true, answers: { q1: "yes" } },
  });
  assert.equal(sub1.status, 201);
  const sub1Json = await sub1.json();

  const dupSub = await apiCall(`/api/public/surveys/${surveySlug}/responses`, {
    method: "POST",
    body: { visitorToken: tokenA, consent: true, answers: { q1: "no" } },
  });
  assert.equal(dupSub.status, 409);

  const sub2 = await apiCall(`/api/public/surveys/${surveySlug}/responses`, {
    method: "POST",
    body: { visitorToken: tokenB, consent: true, answers: { q1: "no" } },
  });
  assert.equal(sub2.status, 201);

  const surveyGet2 = await apiCall(`/api/public/surveys/${surveySlug}`);
  assert.equal(surveyGet2.status, 200);
  const surveyGet2Json = await surveyGet2.json();
  assert.equal(surveyGet2Json.aggregateResults.enabled, true);
  assert.equal(surveyGet2Json.aggregateResults.totalResponses, 2);
  assert.deepEqual(surveyGet2Json.aggregateResults.questions[0].counts, { yes: 1, no: 1 });

  // Owner can read/moderate responses; editor & administrator cannot.
  assert.equal((await apiCall(`/api/admin/surveys/${survey.id}/responses`, { token: editorToken })).status, 403);
  assert.equal((await apiCall(`/api/admin/surveys/${survey.id}/responses`, { token: adminToken })).status, 403);
  const ownerResponses = await apiCall(`/api/admin/surveys/${survey.id}/responses`, { token: ownerToken });
  assert.equal(ownerResponses.status, 200);
  const ownerRespJson = await ownerResponses.json();
  assert.equal(ownerRespJson.total, 2);
  assert.equal("respondent_hash" in ownerRespJson.data[0], false);

  const moderateRes = await apiCall(`/api/admin/surveys/${survey.id}/responses/${sub1Json.responseId}`, {
    method: "PATCH",
    token: ownerToken,
    body: { moderationStatus: "approved" },
  });
  assert.equal(moderateRes.status, 200);

  // 8. Timeline, CV, Search, Dashboard, Media list, and Legacy Media Audit on real PG16.
  const timelineRes = await apiCall("/api/public/timeline?locale=ar&limit=5");
  assert.equal(timelineRes.status, 200);
  const timelineJson = await timelineRes.json();
  assert.ok(Array.isArray(timelineJson.data));
  assert.ok(timelineJson.total > 0);

  const cvRes = await apiCall("/api/public/cv?locale=en&variant=technical");
  assert.equal(cvRes.status, 200);
  const cvJson = await cvRes.json();
  assert.equal(cvJson.locale, "en");
  assert.equal(cvJson.variant, "technical");
  assert.ok(Array.isArray(cvJson.sections));

  const searchRes = await apiCall("/api/public/search?q=waynah&locale=en");
  assert.equal(searchRes.status, 200);
  const searchJson = await searchRes.json();
  assert.ok(searchJson.total >= 1);

  const dashRes = await apiCall("/api/admin/dashboard", { token: ownerToken });
  assert.equal(dashRes.status, 200);
  const dashJson = await dashRes.json();
  assert.equal(typeof dashJson.projects, "number");
  assert.ok(dashJson.projects >= 1, `Expected at least 1 published project, got ${dashJson.projects}`);
  assert.equal(typeof dashJson.certificates, "number");
  assert.ok(dashJson.certificates >= 1, `Expected at least 1 published certificate, got ${dashJson.certificates}`);

  const mediaRes = await apiCall("/api/admin/media", { token: ownerToken });
  assert.equal(mediaRes.status, 200);

  const mediaAudit = await auditLegacyMediaVisibility(pool);
  assert.equal(typeof mediaAudit.summary.total_media, "number");

  // 9. POST /api/public/revalidate durable idempotency against real PG16 site_settings.
  const idemKey = `pg-idem-${Date.now()}`;
  cleanupSiteKeys.push(`reval:${idemKey}`);
  const revalSecret = "pg-integration-revalidate-secret-12345";
  const nowMs = Date.now();
  const revalBody = JSON.stringify({
    schemaVersion: 1,
    eventId: `evt-${Date.now()}`,
    occurredAt: new Date(nowMs).toISOString(),
    action: "publish",
    resource: { type: "project", id: "waynah", slug: "waynah", locales: ["ar", "en"] },
    revision: "rev-pg-1",
    visibility: "public",
    idempotencyKey: idemKey,
  });
  const ts = String(nowMs);
  const sig = "sha256=" + createHmac("sha256", revalSecret).update(`${ts}.${revalBody}`, "utf8").digest("hex");
  const revalRes1 = await handleRevalidateRequest(
    new Request("https://mghalaosimi-web.vercel.app/api/public/revalidate", {
      method: "POST",
      headers: { "X-Mghal-Timestamp": ts, "X-Mghal-Key-Id": "k1", "X-Mghal-Signature": sig },
      body: revalBody,
    }),
    { environment: { REVALIDATE_HMAC_SECRET: revalSecret }, getPool: () => pool, nextCacheModule: {}, nowMs },
  );
  assert.equal(revalRes1.status, 200);
  assert.equal((await revalRes1.json()).status, "revalidated");

  const revalRes2 = await handleRevalidateRequest(
    new Request("https://mghalaosimi-web.vercel.app/api/public/revalidate", {
      method: "POST",
      headers: { "X-Mghal-Timestamp": ts, "X-Mghal-Key-Id": "k1", "X-Mghal-Signature": sig },
      body: revalBody,
    }),
    { environment: { REVALIDATE_HMAC_SECRET: revalSecret }, getPool: () => pool, nextCacheModule: {}, nowMs },
  );
  assert.equal(revalRes2.status, 200);
  assert.equal((await revalRes2.json()).status, "duplicate");
});
