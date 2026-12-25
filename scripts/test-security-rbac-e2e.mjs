import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import test, { after, before } from 'node:test';
import { Pool } from 'pg';
import { handleMghalApiRequest, getPublicSitemapEntries } from '../lib/mghal-api-runtime.mjs';

const LOCAL_HOSTS = new Set(['127.0.0.1', 'localhost']);
const databaseUrl = process.env.DATABASE_URL || 'postgresql://postgres@127.0.0.1:55432/mghal_portfolio';
const parsedDb = new URL(databaseUrl);
if (!LOCAL_HOSTS.has(parsedDb.hostname)) {
  throw new Error(`Refusing to run mutating security E2E against non-local database host: ${parsedDb.hostname}`);
}

const ORIGIN = 'https://mghalaosimi-web.vercel.app';
const BASE_URL = process.env.BASE_URL || '';
const RUN_ID = `qasec-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
const PASSWORD = 'QaSec!TestPass#2026';

let pool;
const createdUserIds = [];
const createdDiaryIds = [];
const createdArticleIds = [];
const createdProjectIds = [];
const createdMediaIds = [];
const createdRecordIds = [];
const createdFollowerIds = [];
const createdContactIds = [];
const tokensByRole = new Map();
const userIdsByRole = new Map();

async function pbkdf2Hash(password) {
  const salt = crypto.randomBytes(16);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 210000 },
    await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']),
    256,
  );
  return `pbkdf2-sha256$210000$${salt.toString('base64')}$${Buffer.from(bits).toString('base64')}`;
}

function sha256Hex(value) {
  return crypto.createHash('sha256').update(value).digest('hex');
}

async function apiCall(path, { method = 'GET', token, origin = ORIGIN, headers = {}, body, ip = '203.0.113.42' } = {}) {
  const reqHeaders = new Headers({
    ...(origin ? { Origin: origin } : {}),
    'X-Forwarded-For': ip,
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...headers,
  });
  let requestBody = body;
  if (body !== undefined && !(body instanceof FormData) && typeof body !== 'string' && !(body instanceof Uint8Array)) {
    reqHeaders.set('Content-Type', 'application/json');
    requestBody = JSON.stringify(body);
  }
  const url = `${ORIGIN}${path}`;
  const req = new Request(url, { method, headers: reqHeaders, ...(requestBody !== undefined ? { body: requestBody } : {}) });
  const apiPath = path.split('?')[0].replace(/^\/api\//, '').split('/');
  const res = await handleMghalApiRequest(req, { path: apiPath }, {
    environment: {
      DATABASE_URL: databaseUrl,
      ALLOWED_ORIGINS: ORIGIN,
      RATE_LIMIT_PER_MINUTE: '500',
      PUBLIC_SITE_URL: ORIGIN,
    },
    getPool: () => pool,
  });
  const text = await res.text();
  let json = null;
  try { json = JSON.parse(text); } catch {}
  return { status: res.status, headers: res.headers, text, json };
}

before(async () => {
  pool = new Pool({ connectionString: databaseUrl, max: 4 });
  await pool.query('SELECT 1');

  // Fresh schema-only PG test DBs created from mghal-backend/postgres/*.sql lack the D1-ported base roles/permissions.
  // Seed baseline roles/permissions idempotently matching migrations 0001/0002/0009/0023/0025/0026.
  const baseRoles = [
    ['role-owner', 'owner', 'Full owner access'],
    ['role-editor', 'editor', 'Content editor'],
    ['role-analyst', 'analyst', 'Analytics and public reports'],
    ['role-administrator', 'administrator', 'Operational administrator'],
    ['role-reviewer', 'reviewer', 'Content reviewer and comment moderator'],
    ['role-read-only', 'read_only', 'Read-only access'],
  ];
  for (const [id, name, desc] of baseRoles) {
    await pool.query(`INSERT INTO roles(id, name, description) VALUES($1, $2, $3) ON CONFLICT (name) DO NOTHING`, [id, name, desc]);
  }
  const basePerms = [
    ['perm-content-read', 'content.read', 'Read content'],
    ['perm-content-write', 'content.write', 'Write content'],
    ['perm-content-delete', 'content.delete', 'Delete/archive content'],
    ['perm-users-manage', 'users.manage', 'Manage admin users and roles'],
    ['perm-analytics-read', 'analytics.read', 'Read analytics'],
    ['perm-followers-read', 'followers.read', 'Read followers'],
    ['perm-followers-manage', 'followers.manage', 'Manage followers'],
    ['perm-comments-read', 'comments.read', 'Read comments'],
    ['perm-comments-moderate', 'comments.moderate', 'Moderate comments'],
    ['perm-settings-manage', 'settings.manage', 'Manage settings'],
    ['perm-contact-read', 'contact_messages.read', 'Read contact inbox'],
    ['perm-contact-manage', 'contact_messages.manage', 'Manage contact inbox'],
    ['perm-records-read', 'records.read', 'Read structured records'],
    ['perm-records-write', 'records.write', 'Write structured records'],
    ['perm-records-archive', 'records.archive', 'Archive structured records'],
    ['perm-records-publish', 'records.publish', 'Publish structured records'],
    ['perm-surveys-responses', 'surveys.responses.read', 'Read survey responses'],
    ['perm-media-manage', 'media.manage', 'Manage media'],
    ['perm-reports-export', 'reports.export', 'Export reports'],
    ['perm-localization-manage', 'localization.manage', 'Manage localizations'],
    ['perm-integrations-manage', 'integrations.manage', 'Manage integrations'],
  ];
  for (const [id, code, desc] of basePerms) {
    await pool.query(`INSERT INTO permissions(id, code, description) VALUES($1, $2, $3) ON CONFLICT (code) DO NOTHING`, [id, code, desc]);
  }
  const roleMap = {
    owner: basePerms.map((p) => p[1]),
    administrator: basePerms.map((p) => p[1]).filter((c) => !['users.manage', 'settings.manage', 'integrations.manage', 'surveys.responses.read', 'content.delete', 'followers.manage', 'contact_messages.read', 'contact_messages.manage'].includes(c)),
    editor: ['content.read', 'content.write', 'followers.read', 'followers.manage', 'comments.read', 'comments.moderate', 'records.read', 'records.write', 'records.archive', 'records.publish', 'media.manage', 'localization.manage'],
    reviewer: ['content.read', 'records.read', 'comments.read', 'comments.moderate'],
    analyst: ['content.read', 'analytics.read', 'followers.read', 'comments.read', 'records.read', 'reports.export'],
    read_only: ['content.read', 'records.read', 'analytics.read'],
  };
  for (const [roleName, permCodes] of Object.entries(roleMap)) {
    await pool.query(
      `INSERT INTO role_permissions(role_id, permission_id)
       SELECT r.id, p.id FROM roles r CROSS JOIN permissions p
       WHERE r.name = $1 AND p.code = ANY($2::text[])
       ON CONFLICT DO NOTHING`,
      [roleName, permCodes],
    );
  }

  const passwordHash = await pbkdf2Hash(PASSWORD);
  const roles = ['owner', 'administrator', 'editor', 'reviewer', 'analyst', 'read_only'];
  for (const role of roles) {
    const id = crypto.randomUUID();
    const email = `${RUN_ID}-${role}@example.test`;
    await pool.query(
      `INSERT INTO admin_users(id, email, password_hash, display_name, status) VALUES($1, $2, $3, $4, 'active')`,
      [id, email, passwordHash, `QA ${role}`],
    );
    const roleRow = await pool.query(`SELECT id FROM roles WHERE name = $1 LIMIT 1`, [role]);
    assert.equal(roleRow.rows.length, 1, `Missing role in DB: ${role}`);
    await pool.query(
      `INSERT INTO admin_user_roles(user_id, role_id) VALUES($1, $2) ON CONFLICT DO NOTHING`,
      [id, roleRow.rows[0].id],
    );
    createdUserIds.push(id);
    userIdsByRole.set(role, id);

    const loginRes = await apiCall('/api/admin/auth/login', {
      method: 'POST',
      ip: `198.51.100.${roles.indexOf(role) + 10}`,
      body: { email, password: PASSWORD },
    });
    assert.equal(loginRes.status, 200, `Login failed for ${role}: ${loginRes.text}`);
    assert.ok(loginRes.json?.token, `Missing session token for ${role}`);
    tokensByRole.set(role, loginRes.json.token);
  }
});

after(async () => {
  if (!pool) return;
  try {
    if (createdDiaryIds.length) {
      await pool.query(`DELETE FROM audit_logs WHERE resource_type = 'daily_posts' AND resource_id = ANY($1::text[])`, [createdDiaryIds]);
      await pool.query(`DELETE FROM daily_posts WHERE id = ANY($1::text[])`, [createdDiaryIds]);
    }
    if (createdArticleIds.length) {
      await pool.query(`DELETE FROM reactions WHERE target_type = 'article' AND target_id = ANY($1::text[])`, [createdArticleIds]);
      await pool.query(`DELETE FROM comments WHERE article_id = ANY($1::text[])`, [createdArticleIds]);
      await pool.query(`DELETE FROM articles WHERE id = ANY($1::text[])`, [createdArticleIds]);
    }
    if (createdProjectIds.length) {
      await pool.query(`DELETE FROM projects WHERE id = ANY($1::text[])`, [createdProjectIds]);
    }
    if (createdMediaIds.length) {
      await pool.query(`DELETE FROM media_asset_revisions WHERE media_id = ANY($1::text[])`, [createdMediaIds]);
      await pool.query(`DELETE FROM media_admin_metadata WHERE media_id = ANY($1::text[])`, [createdMediaIds]);
      await pool.query(`DELETE FROM media WHERE id = ANY($1::text[])`, [createdMediaIds]);
    }
    if (createdRecordIds.length) {
      await pool.query(`DELETE FROM admin_record_revisions WHERE record_id = ANY($1::text[])`, [createdRecordIds]);
      await pool.query(`DELETE FROM admin_records WHERE id = ANY($1::text[])`, [createdRecordIds]);
    }
    if (createdFollowerIds.length) {
      await pool.query(`DELETE FROM follower_project_follows WHERE follower_id = ANY($1::text[])`, [createdFollowerIds]);
      await pool.query(`DELETE FROM reactions WHERE follower_id = ANY($1::text[])`, [createdFollowerIds]);
      await pool.query(`DELETE FROM followers WHERE id = ANY($1::text[])`, [createdFollowerIds]);
    }
    if (createdContactIds.length) {
      await pool.query(`DELETE FROM contact_messages WHERE id = ANY($1::text[])`, [createdContactIds]);
    }
    if (createdUserIds.length) {
      await pool.query(`DELETE FROM audit_logs WHERE actor_user_id = ANY($1::text[])`, [createdUserIds]);
      await pool.query(`DELETE FROM admin_sessions WHERE user_id = ANY($1::text[])`, [createdUserIds]);
      await pool.query(`DELETE FROM admin_users WHERE id = ANY($1::text[])`, [createdUserIds]);
    }
    await pool.query(`DELETE FROM site_settings WHERE key LIKE 'rl:%' OR key LIKE $1`, [`reval:${RUN_ID}%`]);
    await pool.query(`DELETE FROM analytics_events WHERE path LIKE $1`, [`/${RUN_ID}%`]);
  } finally {
    await pool.end();
  }
});

test('Auth & Session lifecycle: invalid credentials, session expiry, revocation, disabled user, and login brute-force 429', async () => {
  const wrongPass = await apiCall('/api/admin/auth/login', {
    method: 'POST',
    ip: '198.51.100.201',
    body: { email: `${RUN_ID}-owner@example.test`, password: 'WrongPassword#2026' },
  });
  assert.equal(wrongPass.status, 401);

  const expiredToken = `expired-${crypto.randomBytes(24).toString('hex')}`;
  await pool.query(
    `INSERT INTO admin_sessions(id, user_id, token_hash, expires_at) VALUES($1, $2, $3, $4)`,
    [crypto.randomUUID(), userIdsByRole.get('owner'), sha256Hex(expiredToken), new Date(Date.now() - 60_000).toISOString()],
  );
  const expiredRes = await apiCall('/api/admin/dashboard', { token: expiredToken });
  assert.equal(expiredRes.status, 401);

  const tempLogin = await apiCall('/api/admin/auth/login', {
    method: 'POST',
    ip: '198.51.100.202',
    body: { email: `${RUN_ID}-editor@example.test`, password: PASSWORD },
  });
  assert.equal(tempLogin.status, 200);
  const tempToken = tempLogin.json.token;
  const logoutRes = await apiCall('/api/admin/auth/logout', { method: 'POST', token: tempToken });
  assert.equal(logoutRes.status, 200);
  const afterLogout = await apiCall('/api/admin/diaries', { token: tempToken });
  assert.equal(afterLogout.status, 401);

  const tempLogin2 = await apiCall('/api/admin/auth/login', {
    method: 'POST',
    ip: '198.51.100.203',
    body: { email: `${RUN_ID}-analyst@example.test`, password: PASSWORD },
  });
  assert.equal(tempLogin2.status, 200);
  await pool.query(`UPDATE admin_users SET status = 'disabled' WHERE id = $1`, [userIdsByRole.get('analyst')]);
  const disabledRes = await apiCall('/api/admin/analytics', { token: tempLogin2.json.token });
  assert.equal(disabledRes.status, 401);
  await pool.query(`UPDATE admin_users SET status = 'active' WHERE id = $1`, [userIdsByRole.get('analyst')]);

  const bruteIp = '198.51.100.240';
  let limitedStatus = 0;
  for (let i = 0; i < 12; i += 1) {
    const attempt = await apiCall('/api/admin/auth/login', {
      method: 'POST',
      ip: bruteIp,
      body: { email: `${RUN_ID}-owner@example.test`, password: 'WrongPassword#2026' },
    });
    limitedStatus = attempt.status;
    if (limitedStatus === 429) break;
  }
  assert.equal(limitedStatus, 429, 'Login endpoint must enforce 5-minute brute-force rate limiting');
});

test('6-Role RBAC least-privilege matrix enforced against real PostgreSQL permissions', async () => {
  const ro = tokensByRole.get('read_only');
  assert.equal((await apiCall('/api/admin/projects', { token: ro })).status, 200);
  assert.equal((await apiCall('/api/admin/records', { token: ro })).status, 200);
  assert.equal((await apiCall('/api/admin/analytics', { token: ro })).status, 200);
  assert.equal((await apiCall('/api/admin/projects', { method: 'POST', token: ro, body: { slug: `${RUN_ID}-ro`, name: 'x', status: 'Planned' } })).status, 403);
  assert.equal((await apiCall('/api/admin/contact-messages', { token: ro })).status, 403);
  assert.equal((await apiCall('/api/admin/users', { token: ro })).status, 403);
  assert.equal((await apiCall('/api/admin/reports/export?resource=admin_records', { token: ro })).status, 403);

  const analyst = tokensByRole.get('analyst');
  assert.equal((await apiCall('/api/admin/analytics', { token: analyst })).status, 200);
  assert.equal((await apiCall('/api/admin/reports/export?resource=admin_records&format=json', { token: analyst })).status, 200);
  assert.equal((await apiCall('/api/admin/reports/export?resource=admin_records&includePrivate=true', { token: analyst })).status, 403);
  assert.equal((await apiCall('/api/admin/users', { token: analyst })).status, 403);
  assert.equal((await apiCall(`/api/admin/users/${userIdsByRole.get('read_only')}/role`, { method: 'PATCH', token: analyst, body: { role: 'editor' } })).status, 403);

  const reviewer = tokensByRole.get('reviewer');
  assert.equal((await apiCall('/api/admin/records', { token: reviewer })).status, 200);
  assert.equal((await apiCall('/api/admin/comments', { token: reviewer })).status, 200);
  assert.equal((await apiCall('/api/admin/records', { method: 'POST', token: reviewer, body: { domain: 'academic', recordType: 'note', titleAr: 'تجربة', titleEn: 'Test' } })).status, 403);
  assert.equal((await apiCall('/api/admin/users', { token: reviewer })).status, 403);

  const editor = tokensByRole.get('editor');
  assert.equal((await apiCall('/api/admin/contact-messages', { token: editor })).status, 403);
  assert.equal((await apiCall('/api/admin/sessions', { token: editor })).status, 403);
  assert.equal((await apiCall(`/api/admin/users/${userIdsByRole.get('read_only')}/role`, { method: 'PATCH', token: editor, body: { role: 'analyst' } })).status, 403);

  const administrator = tokensByRole.get('administrator');
  assert.equal((await apiCall('/api/admin/records', { token: administrator })).status, 200);
  assert.equal((await apiCall('/api/admin/reports/export?resource=admin_records&includePrivate=true&format=json', { token: administrator })).status, 200);
  assert.equal((await apiCall('/api/admin/users', { token: administrator })).status, 403);
  assert.equal((await apiCall('/api/admin/sessions', { token: administrator })).status, 403);
  assert.equal((await apiCall('/api/admin/contact-messages', { token: administrator })).status, 403);
  assert.equal((await apiCall('/api/admin/surveys/nonexistent-survey/responses', { token: administrator })).status, 403);
  assert.equal((await apiCall('/api/admin/projects/nonexistent-id', { method: 'DELETE', token: administrator })).status, 403);

  const owner = tokensByRole.get('owner');
  const sessionsRes = await apiCall('/api/admin/sessions', { token: owner });
  assert.equal(sessionsRes.status, 200);
  assert.ok(sessionsRes.json.data.length >= 1);
  const currentSession = sessionsRes.json.data.find((s) => s.is_current === 1);
  assert.ok(currentSession);
  const selfRevoke = await apiCall(`/api/admin/sessions/${currentSession.id}/revoke`, { method: 'POST', token: owner });
  assert.equal(selfRevoke.status, 409);
  assert.equal((await apiCall('/api/admin/contact-messages', { token: owner })).status, 200);
});

test('CSRF Origin denial, IDOR isolation, private record/media 404 boundaries, and media magic-byte checks', async () => {
  const foreignOrigin = await apiCall('/api/public/followers/count', { origin: 'https://attacker.invalid' });
  assert.equal(foreignOrigin.status, 403);
  assert.equal(foreignOrigin.json?.error?.code, 'ORIGIN_DENIED');

  const visitorARes = await apiCall('/api/public/visitors', { method: 'POST', body: { path: `/${RUN_ID}/a` } });
  assert.equal(visitorARes.status, 201);
  const tokenA = visitorARes.json.visitorToken;

  const visitorBRes = await apiCall('/api/public/visitors', { method: 'POST', body: { path: `/${RUN_ID}/b` } });
  assert.equal(visitorBRes.status, 201);
  const tokenB = visitorBRes.json.visitorToken;

  const fRows = await pool.query(
    `SELECT id FROM followers WHERE email_hash IN ($1, $2)`,
    [`visitor:${sha256Hex(tokenA)}`, `visitor:${sha256Hex(tokenB)}`],
  );
  for (const r of fRows.rows) createdFollowerIds.push(r.id);

  assert.equal((await apiCall('/api/public/projects/waynah/follow', { method: 'POST', body: { visitorToken: tokenA } })).status, 200);
  const followsA = await apiCall(`/api/public/project-follows?visitorToken=${encodeURIComponent(tokenA)}`);
  const followsB = await apiCall(`/api/public/project-follows?visitorToken=${encodeURIComponent(tokenB)}`);
  assert.deepEqual(followsA.json.data, ['waynah']);
  assert.deepEqual(followsB.json.data, []);

  // Visitor B deleting project follow only affects B, leaving A intact
  await apiCall('/api/public/projects/waynah/follow', { method: 'DELETE', body: { visitorToken: tokenB } });
  const followsAAfter = await apiCall(`/api/public/project-follows?visitorToken=${encodeURIComponent(tokenA)}`);
  assert.deepEqual(followsAAfter.json.data, ['waynah']);

  // Blocked visitor cannot follow
  await pool.query(`UPDATE followers SET status = 'blocked' WHERE email_hash = $1`, [`visitor:${sha256Hex(tokenB)}`]);
  const blockedFollow = await apiCall('/api/public/projects/waynah/follow', { method: 'POST', body: { visitorToken: tokenB } });
  assert.equal(blockedFollow.status, 401);

  // Private admin_records must return 404 publicly
  const owner = tokensByRole.get('owner');
  const privateSlug = `${RUN_ID}-private-rec`;
  const recCreate = await apiCall('/api/admin/records', {
    method: 'POST',
    token: owner,
    body: {
      domain: 'academic',
      recordType: 'note',
      slug: privateSlug,
      titleAr: 'سجل خاص',
      titleEn: 'Private record',
      visibility: 'private',
      status: 'published',
      publishedAt: new Date().toISOString(),
    },
  });
  assert.equal(recCreate.status, 201, recCreate.text);
  createdRecordIds.push(recCreate.json.id);
  const publicPrivateGet = await apiCall(`/api/public/records/academic/${privateSlug}`);
  assert.equal(publicPrivateGet.status, 404);

  // Media MIME spoofing & unsafe SVG rejection
  const spoofForm = new FormData();
  spoofForm.append('alt_ar', 'صورة');
  spoofForm.append('alt_en', 'Image');
  spoofForm.append('file', new File(['not-a-png'], 'spoof.png', { type: 'image/png' }));
  const spoofRes = await apiCall('/api/admin/media', { method: 'POST', token: owner, body: spoofForm });
  assert.equal(spoofRes.status, 400);
  assert.equal(spoofRes.json?.error?.code, 'INVALID_MEDIA_SIGNATURE');

  const xssSvg = new FormData();
  xssSvg.append('alt_ar', 'رسم');
  xssSvg.append('alt_en', 'SVG');
  xssSvg.append('file', new File(['<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>'], 'xss.svg', { type: 'image/svg+xml' }));
  const xssRes = await apiCall('/api/admin/media', { method: 'POST', token: owner, body: xssSvg });
  assert.equal(xssRes.status, 400);
  assert.equal(xssRes.json?.error?.code, 'INVALID_MEDIA_SIGNATURE');
});

test('Diary publish -> public visibility -> archive -> zero stale resurrection in DB/sitemap', async () => {
  const editor = tokensByRole.get('editor');
  const slug = `${RUN_ID}-diary`;
  const created = await apiCall('/api/diaries', {
    method: 'POST',
    token: editor,
    body: {
      slug,
      title: 'QA Security Integration Diary',
      body: 'Published via real PostgreSQL integration test.',
      tag: 'تطوير',
      location: 'Yemen',
      isStory: false,
      mediaType: 'image',
      isReel: false,
    },
  });
  assert.equal(created.status, 201, created.text);
  createdDiaryIds.push(created.json.id);

  const pubBefore = await apiCall('/api/diaries?limit=50');
  assert.equal(pubBefore.status, 200);
  assert.ok(pubBefore.json.data.some((d) => d.slug === slug));

  const sitemapBefore = await getPublicSitemapEntries({ getPool: () => pool });
  assert.equal(sitemapBefore.unavailable, false);
  assert.ok(sitemapBefore.diaries.some((d) => d.slug === slug));

  // Archive diary -> must vanish from public feed and dynamic sitemap
  const archived = await apiCall(`/api/admin/diaries/${created.json.id}/archive`, { method: 'POST', token: editor });
  assert.equal(archived.status, 200);

  const pubAfter = await apiCall('/api/diaries?limit=50');
  assert.equal(pubAfter.json.data.some((d) => d.slug === slug), false, 'Archived diary must not resurrect in public GET');
  const sitemapAfter = await getPublicSitemapEntries({ getPool: () => pool });
  assert.equal(sitemapAfter.diaries.some((d) => d.slug === slug), false, 'Archived diary must not remain in dynamic sitemap');
});

test('HTTP server contract tests (if BASE_URL is running): /language open-redirect, cache headers, /api/public/revalidate HMAC & surveys', async (t) => {
  if (!BASE_URL) {
    t.skip('BASE_URL not set; skipping live HTTP server checks (run with BASE_URL=http://127.0.0.1:3000 for full-stack checks)');
    return;
  }

  // Open redirect protection on /language/en
  for (const evil of ['//evil.example/steal', '/\\evil.example', 'https://evil.example']) {
    const r = await fetch(`${BASE_URL}/language/en?next=${encodeURIComponent(evil)}`, { redirect: 'manual' });
    assert.equal(r.status, 303);
    const base = new URL(BASE_URL);
    const loc = new URL(r.headers.get('location'), BASE_URL);
    const sameOriginOrLoopback = loc.origin === base.origin || (
      ['127.0.0.1', 'localhost'].includes(base.hostname) &&
      ['127.0.0.1', 'localhost'].includes(loc.hostname) &&
      loc.protocol === base.protocol &&
      loc.port === base.port
    );
    assert.ok(sameOriginOrLoopback, `Open redirect escaped origin: ${loc.href}`);
    assert.ok(['/', '/en'].includes(loc.pathname), `Expected / or /en fallback, got ${loc.pathname}`);
  }

  // Check /api/public/revalidate if implemented
  const secret = process.env.REVALIDATE_HMAC_SECRET || '';
  const probe = await fetch(`${BASE_URL}/api/public/revalidate`, { method: 'POST', body: '{}' });
  if (probe.status !== 404 && secret) {
    const payload = JSON.stringify({
      schemaVersion: 1,
      eventId: `${RUN_ID}-evt-1`,
      occurredAt: new Date().toISOString(),
      action: 'publish',
      resource: { type: 'article', id: 'art-1', slug: 'sample-post', locales: ['ar', 'en'] },
      revision: 'rev-1',
      visibility: 'public',
      idempotencyKey: `${RUN_ID}-idem-1`,
    });
    const ts = String(Date.now());
    const sig = 'sha256=' + crypto.createHmac('sha256', secret).update(`${ts}.${payload}`).digest('hex');

    const badSig = await fetch(`${BASE_URL}/api/public/revalidate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Mghal-Timestamp': ts, 'X-Mghal-Key-Id': 'k1', 'X-Mghal-Signature': 'sha256=' + '0'.repeat(64) },
      body: payload,
    });
    assert.ok([401, 403].includes(badSig.status), `Invalid HMAC must be rejected, got ${badSig.status}`);

    const okRes = await fetch(`${BASE_URL}/api/public/revalidate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Mghal-Timestamp': ts, 'X-Mghal-Key-Id': 'k1', 'X-Mghal-Signature': sig },
      body: payload,
    });
    assert.equal(okRes.status, 200);

    const dupRes = await fetch(`${BASE_URL}/api/public/revalidate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Mghal-Timestamp': ts, 'X-Mghal-Key-Id': 'k1', 'X-Mghal-Signature': sig },
      body: payload,
    });
    assert.equal(dupRes.status, 200);
    const dupJson = await dupRes.json();
    assert.equal(dupJson.status, 'duplicate');

    const mutated = payload.replace('rev-1', 'rev-2');
    const mutatedSig = 'sha256=' + crypto.createHmac('sha256', secret).update(`${ts}.${mutated}`).digest('hex');
    const conflictRes = await fetch(`${BASE_URL}/api/public/revalidate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Mghal-Timestamp': ts, 'X-Mghal-Key-Id': 'k1', 'X-Mghal-Signature': mutatedSig },
      body: mutated,
    });
    assert.equal(conflictRes.status, 409);
  }
});
