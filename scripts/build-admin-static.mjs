import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const root = process.cwd();
const output = resolve(root, process.env.MGHAL_ADMIN_OUTPUT_DIR || '.cloudflare/admin-dist');
const configuredApiBase = process.env.MGHAL_ADMIN_API_BASE || '';

function validateApiBase(value) {
  if (value === '') return ''; // Empty means same-origin; the Cloudflare Worker handles /api/* directly.
  let parsed;
  try { parsed = new URL(value); }
  catch { throw new Error('MGHAL_ADMIN_API_BASE must be a valid absolute HTTPS origin when explicitly configured.'); }
  if (parsed.protocol !== 'https:' || parsed.username || parsed.password ||
      parsed.pathname !== '/' || parsed.search || parsed.hash) {
    throw new Error('MGHAL_ADMIN_API_BASE must be an HTTPS origin without credentials, path, query, or fragment.');
  }
  return parsed.origin;
}

function replaceOnce(source, search, replacement, label) {
  const first = source.indexOf(search);
  if (first < 0 || source.indexOf(search, first + search.length) >= 0) {
    throw new Error('Expected exactly one ' + label + ' marker while building the independent admin site.');
  }
  return source.slice(0, first) + replacement + source.slice(first + search.length);
}

const apiBase = validateApiBase(configuredApiBase);
await rm(output, { recursive: true, force: true });
await mkdir(resolve(output, 'assets'), { recursive: true });
await mkdir(resolve(output, 'messages'), { recursive: true });

let adminHtml = await readFile(resolve(root, 'public/admin/index.html'), 'utf8');
adminHtml = adminHtml.replace('<link rel="icon" href="/favicon.svg">', '');
adminHtml = adminHtml.replace('class="brand" href="/"', 'class="brand" href="https://mghalaosimi-web.vercel.app/"');
adminHtml = adminHtml.replace('href="/" target="_blank"', 'href="https://mghalaosimi-web.vercel.app/" target="_blank"');
adminHtml = adminHtml.replaceAll('href="/admin/messages/"', 'href="/messages/"');
adminHtml = adminHtml.replaceAll('href="/admin/messages"', 'href="/messages/"');
adminHtml = adminHtml.replaceAll('href="/messages"', 'href="/messages/"');

let messagesHtml = await readFile(resolve(root, 'public/admin/messages/index.html'), 'utf8');
messagesHtml = messagesHtml.replace('<link rel="icon" href="/favicon.svg">', '');
messagesHtml = messagesHtml.replaceAll('/admin/messages/', '/messages/');
messagesHtml = messagesHtml.replaceAll('/admin/messages', '/messages/');
messagesHtml = messagesHtml.replaceAll('href="/admin/"', 'href="/"');
messagesHtml = messagesHtml.replaceAll('href="/admin"', 'href="/"');
messagesHtml = messagesHtml.replaceAll('/admin/', '/');

let adminJs = await readFile(resolve(root, 'public/assets/admin.js'), 'utf8');
adminJs = replaceOnce(adminJs, "const API='',PROXY='',", "const API='" + apiBase + "',PROXY='',", 'admin API base');
adminJs = replaceOnce(adminJs, "fetch('/api/health'", "fetch(API+'/api/health'", 'admin health request');
adminJs = replaceOnce(adminJs, "fetch('/api/admin/bootstrap/status'", "fetch(API+'/api/admin/bootstrap/status'", 'admin bootstrap status request');

let messagesJs = await readFile(resolve(root, 'public/assets/admin-messages.js'), 'utf8');
messagesJs = replaceOnce(messagesJs, "const TOKEN_KEY=", "const API='" + apiBase + "';const TOKEN_KEY=", 'messages API base');
messagesJs = replaceOnce(messagesJs, "fetch(path,{...options", "fetch(API+path,{...options", 'messages API request');
messagesJs = messagesJs.replaceAll("location.replace('/admin/')", "location.replace('/')");

await writeFile(resolve(output, 'index.html'), adminHtml);
await writeFile(resolve(output, 'messages/index.html'), messagesHtml);
await writeFile(resolve(output, 'assets/admin.js'), adminJs);
await cp(resolve(root, 'public/assets/admin-workspace.js'), resolve(output, 'assets/admin-workspace.js'));
await cp(resolve(root, 'public/assets/admin-media.js'), resolve(output, 'assets/admin-media.js'));
await writeFile(resolve(output, 'assets/admin-messages.js'), messagesJs);
await cp(resolve(root, 'public/assets/admin.css'), resolve(output, 'assets/admin.css'));
await cp(resolve(root, 'public/assets/design-tokens.css'), resolve(output, 'assets/design-tokens.css'));
await writeFile(resolve(output, 'robots.txt'), 'User-agent: *\nDisallow: /\n');
await writeFile(resolve(output, '_headers'), '/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n  X-Content-Type-Options: nosniff\n  X-Frame-Options: DENY\n  Referrer-Policy: strict-origin-when-cross-origin\n  Cache-Control: no-store\n');
console.log('Built independent M.GH.AL admin assets at ' + output);
console.log('Admin API origin: ' + apiBase);
