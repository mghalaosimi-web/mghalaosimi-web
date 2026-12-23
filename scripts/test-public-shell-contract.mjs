import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const layout = read('app/layout.tsx');
const header = read('app/components/SiteHeader.tsx');
const experience = read('app/components/SiteExperience.tsx');
const mobile = read('app/components/MobileBottomNav.tsx');
const css = read('app/mghal-portfolio.css');
const contract = read('docs/PUBLIC_SHELL_OWNERSHIP_CONTRACT.md');

assert.match(layout, /export default async function RootLayout/);
assert.match(layout, /<html lang=\{locale\} dir=\{isEn\?'ltr':'rtl'\}/);
assert.match(layout, /<a className="skip-link" href="#main">/);
assert.match(layout, /<SiteExperience\/>/);
assert.match(layout, /<SiteHeader isEn=\{isEn\}\/>/);
assert.match(layout, /<MobileBottomNav isEn=\{isEn\}\/>/);

const topRoutes = ['/', '/about', '/projects', '/credentials', '/institutions', '/organizations', '/edunivora', '/research', '/skills', '/labs'];
const bottomRoutes = ['/', '/diaries', '/posts', '/photos', '/contact'];
for (const route of topRoutes) assert.ok(header.includes(`{ href: '${route}'`), `Top route missing from route registry: ${route}`);
for (const route of bottomRoutes) assert.ok(mobile.includes(`{ href: '${route}'`), `Bottom route missing: ${route}`);
assert.ok(header.includes("const primaryRoutes = ['/', '/about', '/projects', '/credentials', '/institutions', '/organizations', '/edunivora', '/research', '/skills', '/labs']"));
assert.ok(!header.includes('mghal-nav-more') && !header.includes('moreRoutes') && !header.includes('moreOpen'), 'The header must not implement a More dropdown.');
assert.ok(!mobile.includes('حساب الزائر') && !mobile.includes('UserRound'), 'The visitor placeholder must not appear in the bottom navigation.');
assert.match(header, /const swipeLinks = links\.filter/);
assert.match(header, /document\.addEventListener\('touchstart'/);
assert.match(header, /if \(currentIndex < 0\) return/);
assert.match(experience, /window\.dispatchEvent\(new Event\('mghal:route-change'\)\)/);
assert.match(experience, /setTimeout\(/);
assert.match(experience, /serviceWorker/);
assert.match(experience, /ResizeObserver/);
assert.match(mobile, /min-h-\[44px\]/);
assert.match(mobile, /aria-current=\{active \? 'page' : undefined\}/);
assert.ok(css.includes('overflow-x:auto') && css.includes('touch-action:pan-x'), 'The primary navigation must support horizontal touch scrolling.');
for (const heading of ['## Ownership map', '## Required invariants', '## Verification']) assert.ok(contract.includes(heading));
console.log('Public shell contract passed: server layout, direct ten-route top navigation, five-slot bottom navigation, no dropdown, swipe scope, and responsive horizontal scrolling.');
