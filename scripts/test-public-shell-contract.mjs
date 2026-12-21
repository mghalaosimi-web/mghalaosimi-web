import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const layout = read('app/layout.tsx');
const header = read('app/components/SiteHeader.tsx');
const experience = read('app/components/SiteExperience.tsx');
const mobile = read('app/components/MobileBottomNav.tsx');
const contract = read('docs/PUBLIC_SHELL_OWNERSHIP_CONTRACT.md');

assert.match(layout, /export default async function RootLayout/);
assert.match(layout, /<html lang=\{locale\} dir=\{isEn\?'ltr':'rtl'\}/);
assert.match(layout, /<a className="skip-link" href="#main">/);
assert.match(layout, /<SiteExperience\/>/);
assert.match(layout, /<SiteHeader isEn=\{isEn\}\/>/);
assert.match(layout, /<MobileBottomNav isEn=\{isEn\}\/>/);
assert.match(header, /const swipeLinks = links\.filter/);
assert.match(header, /\['\/', '\/about', '\/skills', '\/projects', '\/research', '\/contact'\]/);
assert.match(header, /document\.addEventListener\('touchstart'/);
assert.match(header, /if \(currentIndex < 0\) return/);
assert.match(experience, /window\.dispatchEvent\(new Event\('mghal:route-change'\)\)/);
assert.match(experience, /setTimeout\(/);
assert.match(experience, /serviceWorker/);
assert.match(experience, /ResizeObserver/);
assert.match(mobile, /min-h-\[44px\]/);
assert.match(mobile, /aria-current=\{active \? 'page' : undefined\}/);
for (const heading of ['## Ownership map', '## Required invariants', '## Verification']) assert.ok(contract.includes(heading));
console.log('Public shell contract passed: server layout, single shell composition, six-route swipe scope, deferred enhancements and mobile navigation invariants.');
