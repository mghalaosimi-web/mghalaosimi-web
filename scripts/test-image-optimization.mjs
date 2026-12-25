import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const config = read('../next.config.ts');
const credentials = read('../app/credentials/CredentialsCenter.tsx');
const photos = read('../app/photos/PhotosGalleryClient.tsx');
const home = read('../app/HomePageArabic.tsx');

assert.doesNotMatch(
  config,
  /images\s*:\s*\{\s*unoptimized\s*:\s*true\s*\}/,
  'Local Next.js images must use the Vercel image optimizer by default.',
);
assert.match(
  credentials,
  /unoptimized=\{src\.startsWith\("http"\)\}/,
  'Remote credential previews must remain unoptimized while local assets use the image optimizer.',
);
assert.match(
  credentials,
  /item\.preview \|\| item\.badgeImage/,
  'Credential artwork must preserve the original preview and badge image sources.',
);
assert.match(photos, /<Image[\s\S]*?fill[\s\S]*?sizes=/, 'The gallery must use responsive Next.js image sizing.');
assert.match(home, /<Image[\s\S]*?priority[\s\S]*?sizes=/, 'The primary profile image must retain priority and responsive sizing.');

console.log('M.GH.AL image optimization audit passed: local images optimized, remote credential images preserved, responsive sizing retained.');
