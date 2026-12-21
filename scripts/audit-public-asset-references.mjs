import { readdir, readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const ignored = new Set(['.git', '.next', 'node_modules', 'dist', 'build', 'coverage', '.vercel']);
const sourceExtensions = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.cjs', '.css', '.scss', '.html', '.md', '.mdx', '.json']);
const publicRoot = path.join(root, 'public');
const sourceRoots = ['app', 'components', 'lib', 'scripts', 'data', 'public', 'docs'];
const files = [];
const publicFiles = [];

async function walk(dir, callback) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); } catch { return; }
  for (const entry of entries) {
    if (entry.name.startsWith('.') && ignored.has(entry.name)) continue;
    if (ignored.has(entry.name)) continue;
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(absolute, callback);
    else if (entry.isFile()) await callback(absolute);
  }
}

for (const relativeRoot of sourceRoots) {
  await walk(path.join(root, relativeRoot), async absolute => {
    const relative = path.relative(root, absolute).split(path.sep).join('/');
    const extension = path.extname(absolute).toLowerCase();
    if (relative.startsWith('public/')) publicFiles.push(relative);
    if (sourceExtensions.has(extension)) files.push(relative);
  });
}

const references = new Map();
const externalReferences = new Map();
const publicPathPattern = /(?:^|[(\"'\x60=:\s])(\/[A-Za-z0-9._~/-]+\.(?:html?|css|js|mjs|png|jpe?g|webp|avif|svg|gif|ico|pdf|woff2?|ttf|otf|json|xml|txt|webmanifest))(?=$|[?#\"'\x60)<>\s])/gi;
const relativeAssetPattern = /(?:href|src|poster)\s*=\s*["']([^"'#?]+\.(?:html?|css|js|mjs|png|jpe?g|webp|avif|svg|gif|ico|pdf|woff2?|ttf|otf))["']/gi;

for (const relative of files) {
  const absolute = path.join(root, relative);
  const text = await readFile(absolute, 'utf8').catch(() => '');
  const candidates = new Set();
  for (const match of text.matchAll(publicPathPattern)) candidates.add(match[1]);
  for (const match of text.matchAll(relativeAssetPattern)) {
    const raw = match[1];
    if (/^(?:https?:|data:|mailto:|tel:|#)/i.test(raw)) {
      if (/^https?:/i.test(raw)) {
        const key = raw.split(/[?#]/)[0];
        if (!externalReferences.has(key)) externalReferences.set(key, new Set());
        externalReferences.get(key).add(relative);
      }
      continue;
    }
    if (raw.startsWith('/')) candidates.add(raw);
    else if (!raw.startsWith('..')) candidates.add('/' + path.posix.normalize(path.posix.join(path.posix.dirname(relative), raw)));
  }
  for (const candidate of candidates) {
    const target = 'public' + candidate;
    const exists = publicFiles.includes(target);
    if (!references.has(candidate)) references.set(candidate, { exists, referencedBy: new Set() });
    references.get(candidate).referencedBy.add(relative);
  }
}

const rows = [...references.entries()].map(([asset, value]) => ({
  asset,
  exists: value.exists,
  referencedBy: [...value.referencedBy].sort(),
})).sort((a, b) => a.asset.localeCompare(b.asset));
const unreferencedPublicFiles = publicFiles
  .filter(file => !rows.some(row => row.exists && file === 'public' + row.asset))
  .sort();
const missingLocalReferences = rows.filter(row => !row.exists);
const report = {
  generatedAt: new Date().toISOString(),
  scope: sourceRoots,
  totals: {
    scannedSourceFiles: files.length,
    publicFiles: publicFiles.length,
    referencedPaths: rows.length,
    resolvedReferences: rows.filter(row => row.exists).length,
    unresolvedLocalReferences: missingLocalReferences.length,
    unreferencedPublicFiles: unreferencedPublicFiles.length,
    externalHttpReferences: externalReferences.size,
  },
  references: rows,
  unreferencedPublicFiles,
  unresolvedLocalReferences: missingLocalReferences,
  externalHttpReferences: [...externalReferences.entries()].map(([url, owners]) => ({ url, referencedBy: [...owners].sort() })).sort((a,b)=>a.url.localeCompare(b.url)),
};
console.log(JSON.stringify(report, null, 2));
if (process.argv.includes('--strict-missing') && missingLocalReferences.length) process.exitCode = 1;
