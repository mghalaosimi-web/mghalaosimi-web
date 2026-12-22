import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(path, 'utf8');
const archive = read('app/posts/page.tsx');
const detail = read('app/posts/[slug]/page.tsx');
const runtime = read('lib/mghal-api-runtime.mjs');
const dynamicSitemap = read('app/public-sitemap.xml/route.ts');
const middleware = read('middleware.ts');
const sitemap = read('public/sitemap.xml');
const robots = read('public/robots.txt');
const header = read('app/components/SiteHeader.tsx');
const mobileNav = read('app/components/MobileBottomNav.tsx');
const social = read('public/assets/social-engagement.js');
const socialCss = read('public/assets/social-engagement.css');

assert.match(archive, /getPublishedArticles/);
assert.match(archive, /ArticleSummary\[\]/);
assert.match(detail, /getPublishedArticleBySlug/);
assert.match(detail, /notFound\(\)/);
assert.match(runtime, /export async function getPublishedArticles/);
assert.match(runtime, /export async function getPublishedArticleBySlug/);
assert.ok(runtime.includes('other.status = $3'), 'translated article status lookup must be parameterized');
assert.match(runtime, /resource_type\s*=\s*'daily_posts'/, 'dynamic sitemap must inspect diary archive audit events');
assert.match(runtime, /action\s+IN\s*\('archive',\s*'restore'\)/, 'dynamic sitemap must consider both archive and restore events');
assert.match(runtime, /\)\s*,\s*'restore'\)\s*<>\s*'archive'/, 'dynamic sitemap must exclude diaries whose latest lifecycle event is archive');
assert.match(dynamicSitemap, /getPublicSitemapEntries/);
assert.ok(middleware.includes("'/public-sitemap.xml'"), 'dynamic sitemap must bypass locale redirects');
assert.ok(sitemap.includes('/posts') && sitemap.includes('/en/posts'), 'static sitemap must include both archive locales');
assert.ok(robots.includes('/public-sitemap.xml'), 'robots.txt must advertise the dynamic content sitemap');
assert.ok(mobileNav.includes("href: '/posts'"), 'posts archive must be discoverable from the five-item bottom navigation');
assert.ok(!header.includes("href: '/posts'"), 'posts archive must not displace one of the nine approved header destinations');
assert.match(social, /function articleComments\(articleId\)/);
assert.match(social, /function articleDetail\(\)/);
assert.ok(social.includes('articleDetail();'), 'article interactions must be mounted on route hydration');
assert.match(socialCss, /\.mghal-article-comments/);

console.log('Posts publishing checks passed: bilingual archive/detail, parameterized reads, article reactions/comments, navigation and archive-safe sitemaps.');
