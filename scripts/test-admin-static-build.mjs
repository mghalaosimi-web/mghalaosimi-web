import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtemp, readFile, readdir, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const output = await mkdtemp(join(tmpdir(), 'mghal-admin-static-'));

try {
  execFileSync(process.execPath, ['scripts/build-admin-static.mjs'], {
    stdio: 'pipe',
    env: { ...process.env, MGHAL_ADMIN_OUTPUT_DIR: output, MGHAL_ADMIN_API_BASE: '' },
  });
  const adminHtml = await readFile(join(output, 'index.html'), 'utf8');
  const messagesHtml = await readFile(join(output, 'messages/index.html'), 'utf8');
  const adminJs = await readFile(join(output, 'assets/admin.js'), 'utf8');
  const workspaceJs = await readFile(join(output, 'assets/admin-workspace.js'), 'utf8');
  const mediaJs = await readFile(join(output, 'assets/admin-media.js'), 'utf8');
  const messagesJs = await readFile(join(output, 'assets/admin-messages.js'), 'utf8');
  const worker = await readFile('cloudflare/admin-worker.mjs', 'utf8');
  const runtime = await readFile('cloudflare/admin-worker-runtime.mjs', 'utf8');
  const assets = await readdir(join(output, 'assets'));

  assert.ok(adminHtml.includes('src="/assets/admin-media.js"'), 'admin page must load the media governance client');
  assert.ok(mediaJs.includes('MGHALAdminMedia'), 'media governance client must expose its renderer');
  assert.ok(adminHtml.includes('src="/assets/admin-workspace.js"'), 'admin page must load the structured workspace client');
  assert.ok(workspaceJs.includes('MGHALAdminWorkspace'), 'structured workspace client must expose its renderer');
  assert.ok(adminHtml.includes('href="/messages/"'), 'admin navigation must use the independent messages route');
  assert.ok(!new RegExp('href="/messages"').test(adminHtml), 'the independent messages route must retain its directory slash on Cloudflare assets');
  assert.ok(!adminHtml.includes('/admin/messages/'), 'admin navigation must not depend on the old Vercel path');
  assert.ok(messagesHtml.includes('href="/">'), 'messages page must return to the independent admin root');
  assert.ok(messagesHtml.includes('src="/assets/admin-messages.js"'), 'messages page must load its static client');
  const messagesTopbar = messagesHtml.match(/<header class="topbar">([\s\S]*?)<\/header>/)?.[1] || '';
  assert.ok(messagesTopbar.includes('id="refresh"'), 'contact inbox top toolbar must retain its refresh action');
  assert.equal((messagesTopbar.match(/<button\b/g) || []).length, 1, 'contact inbox top toolbar must contain only one action');
  assert.doesNotMatch(messagesTopbar, /id="logout"|العودة إلى لوحة الإدارة/, 'contact inbox top toolbar must not contain logout or back controls');
  assert.ok(messagesHtml.indexOf('id="logout"') < messagesHtml.indexOf('<main class="main">'), 'contact inbox logout must live in the sidebar');

  assert.ok(adminJs.includes("const API='',PROXY='',TOKEN_KEY="), 'admin client must use same-origin API requests');
  assert.ok(adminJs.includes("fetch(API+'/api/health'"), 'admin health probe must use the same-origin Worker API');
  assert.ok(adminJs.includes("fetch(API+'/api/admin/bootstrap/status'"), 'admin bootstrap status must use the same-origin Worker API');
  assert.ok(adminJs.includes("/api/admin/auth/challenge"), 'admin login must request a one-time challenge');
  assert.ok(adminJs.includes("crypto.subtle.deriveBits"), 'PBKDF2 password work must stay in the browser');
  assert.ok(adminJs.includes("challengeId:challenge.challengeId,proof"), 'admin login must send only the one-time proof, never the password');
  assert.ok(messagesJs.includes("const API='';"), 'messages client must use the same-origin Worker API');
  assert.ok(messagesJs.includes('fetch(API+path'), 'messages requests must use the same-origin Worker API');
  assert.ok(messagesJs.includes("location.replace('/')"), 'expired sessions must return to the independent admin root');
  assert.doesNotMatch(adminJs + messagesJs, /onrender\.com|DATABASE_URL|NEON_DATABASE_URL|PGPASSWORD/i, 'the static bundle must not retain Render or database credentials/configuration');
  assert.ok(adminHtml.includes('noindex,nofollow,noarchive') && messagesHtml.includes('noindex,nofollow,noarchive'), 'both admin documents must remain noindex');
  assert.ok(assets.includes('admin.css') && assets.includes('design-tokens.css') && assets.includes('admin-workspace.js') && assets.includes('admin-media.js'), 'all admin styles and workspace assets must be included');

  assert.ok(worker.includes('createAdminWorker'), 'Worker entrypoint must use the direct Cloudflare API runtime');
  assert.ok(worker.includes('from "pg"'), 'Worker must use the supported node-postgres driver');
  assert.doesNotMatch(worker + runtime, /proxyAdminApi|DEFAULT_API_ORIGIN|ADMIN_API_UPSTREAM_UNAVAILABLE|fetch\(upstreamRequest\)/, 'admin API must not proxy to Vercel');
  assert.ok(runtime.includes('env.HYPERDRIVE.connectionString'), 'admin API must connect through the Hyperdrive binding');
  assert.ok(runtime.includes('new PgPreparedDatabase'), 'admin API must reuse the canonical PostgreSQL adapter');
  assert.ok(runtime.includes('ALLOWED_ORIGINS: ADMIN_ORIGIN'), 'admin API must enforce the exact administration origin');
  assert.ok(runtime.includes('LOGIN_CHALLENGE_REQUIRED: "true"'), 'Worker API must reject legacy server-side PBKDF2 login');

  const robots = await readFile(join(output, 'robots.txt'), 'utf8');
  assert.ok(robots.includes('Disallow: /'), 'the admin host must disallow crawler indexing');
  const headers = await readFile(join(output, '_headers'), 'utf8');
  assert.ok(headers.includes('X-Robots-Tag: noindex'), 'static responses must be noindex without Worker-first execution');
  assert.ok(headers.includes('X-Frame-Options: DENY'), 'static responses must deny framing');
  console.log('Independent admin static build acceptance passed.');
} finally {
  await rm(output, { recursive: true, force: true });
}
