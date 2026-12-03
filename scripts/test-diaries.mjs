import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const migration = read("mghal-backend/postgres/0010_daily_posts.sql");
const mediaMigration = read("mghal-backend/postgres/0011_daily_posts_media_reels.sql");
const storyViewer = read("app/components/StoryViewer.tsx");
const api = read("mghal-backend/api-handler.mjs");
const runtime = read("lib/mghal-api-runtime.mjs");
const page = read("app/diaries/page.tsx");
const client = read("app/diaries/DiariesExperience.tsx");
const home = read("app/page.tsx");
const homeEn = read("app/HomePageEnglish.tsx");
const header = read("app/components/SiteHeader.tsx");
const layout = read("app/layout.tsx");
const admin = read("public/admin/index.html");
const adminJs = read("public/assets/admin.js");
const social = read("public/assets/social-engagement.js");
const seo = read("lib/seo-paths.mjs");
const sitemap = read("public/sitemap.xml");
const rootSitemap = read("sitemap.xml");

assert.match(migration, /CREATE TABLE IF NOT EXISTS public\.daily_posts/);
for (const column of ["id TEXT PRIMARY KEY", "slug TEXT NOT NULL UNIQUE", "title TEXT NOT NULL", "body TEXT NOT NULL", "tag TEXT NOT NULL", "location TEXT", "image_url TEXT", "is_story BOOLEAN", "likes_count INTEGER", "created_at TIMESTAMPTZ"]) {
  assert.ok(migration.includes(column), "missing migration field: " + column);
}
assert.match(migration, /CREATE INDEX IF NOT EXISTS idx_daily_posts_created_at/);
assert.match(migration, /CREATE INDEX IF NOT EXISTS idx_daily_posts_tag_created/);
assert.match(migration, /0010_daily_posts/);
assert.match(migration, /postgres-daily-posts-v1-2026-12-03/);
assert.doesNotMatch(migration, /\b(?:ALTER|DROP|TRUNCATE)\s+(?:TABLE|COLUMN|INDEX)\b/i);

assert.ok(api.includes('path==="/api/diaries"&&method==="GET"'));
assert.ok(api.includes('path==="/api/diaries"&&method==="POST"'));
assert.ok(api.includes('can("content.write")'), "diary publishing must require content.write");
assert.ok(api.includes("env.DB.query("), "diary API must use direct parameterized PostgreSQL queries");
assert.ok(api.includes("VALUES($1,$2,$3,$4,$5,$6,$7,$8)"));
assert.ok(api.includes("WHERE id=$1 RETURNING likes_count"));
assert.ok(api.includes('path.match(/^\\/api\\/diaries\\/'));
assert.ok(runtime.includes("route === 'diaries' || route.startsWith('diaries/')"));
assert.ok(runtime.includes("LIMIT $1"), "SSR reads must parameterize limits");

assert.ok(page.includes('export const dynamic = "force-dynamic"'));
assert.ok(page.includes("generateMetadata"));
assert.ok(page.includes('localizedAlternates("/diaries"'));
assert.ok(client.includes("StoryViewer"));
for (const label of ["الكل", "يوميات", "تطوير", "مشاريع", "الشهادات", "الصور", "وَيْنَه؟"]) assert.ok(client.includes(label), "missing UI label: " + label);
for (const action of ["likePost", "toggleSave", "sharePost"]) assert.ok(client.includes(action), "missing post action: " + action);

assert.ok(home.includes("DiariesExperience posts={posts} compact"));
assert.ok(homeEn.includes("DiariesExperience posts={posts} compact en"));
assert.ok(home.includes("getDailyPosts(3)"));
assert.ok(homeEn.includes("posts:DailyPost[]"));
assert.ok(social.includes("positionHomeEngagement"), "home follow and like widgets must sit before the diary rail");
assert.ok(header.includes("href: '/diaries'"));
assert.ok(layout.includes("'/en/diaries':'/diaries'"));
assert.ok(admin.includes('data-view="diaries"'));
assert.ok(adminJs.includes("if(name==='diaries')"));
assert.ok(adminJs.includes("api('/api/diaries',{method:'POST'"));
assert.ok(seo.includes("'/diaries': { ar: '/diaries', en: '/en/diaries' }"));
assert.ok(sitemap.includes("https://mghalaosimi-web.vercel.app/diaries</loc>"));
assert.ok(sitemap.includes("https://mghalaosimi-web.vercel.app/en/diaries</loc>"));
assert.equal(rootSitemap, sitemap, "root sitemap copy must match public/sitemap.xml");
assert.match(mediaMigration, /ADD COLUMN IF NOT EXISTS media_type TEXT NOT NULL DEFAULT 'image'/);
assert.match(mediaMigration, /ADD COLUMN IF NOT EXISTS is_reel BOOLEAN NOT NULL DEFAULT FALSE/);
assert.match(mediaMigration, /ADD COLUMN IF NOT EXISTS project_url TEXT/);
assert.match(mediaMigration, /CREATE INDEX IF NOT EXISTS idx_daily_posts_reels_created/);
assert.doesNotMatch(mediaMigration, /\b(?:DROP|TRUNCATE)\s+(?:TABLE|COLUMN|INDEX)\b/i);
assert.ok(client.includes("الريلز (Reels)"));
assert.ok(client.includes("snap-y snap-mandatory"));
assert.ok(client.includes("isDemo"));
assert.ok(client.includes('mediaType==="video"'));
assert.ok(client.includes("projectUrl"));
assert.ok(storyViewer.includes("Share2"));
assert.ok(storyViewer.includes("detailUrl"));
assert.ok(storyViewer.includes('mediaType==="video"'));
console.log("Daily diaries checks passed: additive migration, parameterized API, protected publishing, SSR SEO, stories, filters, home integration, admin form, and bilingual sitemap.");
