import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const migration = read("mghal-backend/postgres/0010_daily_posts.sql");
const mediaMigration = read("mghal-backend/postgres/0011_daily_posts_media_reels.sql");
const storyViewer = read("app/components/StoryViewer.tsx");
const storyRail = read("app/diaries/StoryRail.tsx");
const projectMigration = read("mghal-backend/postgres/0012_project_stories_follows.sql");
const api = read("mghal-backend/api-handler.mjs");
const runtime = read("lib/mghal-api-runtime.mjs");
const page = read("app/diaries/page.tsx");
const diaryDetail = read("app/diaries/DiaryDetail.tsx");
const diaryDetailRoute = read("app/diaries/[slug]/page.tsx");
const diaryDetailEnglishRoute = read("app/en/diaries/[slug]/page.tsx");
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
const portfolioStyles = read("app/mghal-portfolio.css");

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
assert.ok(api.includes('diaryEditMatch&&method==="PATCH"'), "diary edits must use the authenticated PATCH route");
assert.ok(api.includes('can("content.write")'), "diary publishing must require content.write");
assert.ok(api.includes("env.DB.query("), "diary API must use direct parameterized PostgreSQL queries");
assert.ok(api.includes("VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12)"));
assert.ok(api.includes("WHERE id=$1 AND COALESCE") && api.includes("RETURNING likes_count"));
assert.ok(api.includes('path.match(/^\\/api\\/diaries\\/'));
assert.ok(runtime.includes("route === 'diaries' || route.startsWith('diaries/')"));
assert.ok(runtime.includes("LIMIT $1"), "SSR reads must parameterize limits");
assert.ok(runtime.includes("getDailyPostBySlug"), "diary detail lookup must be available to SSR");
assert.ok(runtime.includes("WHERE slug = $1 AND COALESCE"), "diary detail lookup must use a parameterized slug and hide archived records");

assert.ok(page.includes('export const dynamic = "force-dynamic"'));
assert.ok(page.includes("generateMetadata"));
assert.ok(diaryDetail.includes("getDailyPostBySlug") && diaryDetail.includes("localizedAlternates"), "diary details must render canonical database records with localized SEO");
assert.ok(diaryDetailRoute.includes("generateDiaryMetadata"));
assert.ok(diaryDetailEnglishRoute.includes("generateDiaryMetadata(props,'en')"));
assert.ok(page.includes('localizedAlternates("/diaries"'));
assert.ok(page.includes('params.view === "reels" ? "reels" : "diaries"'));
assert.ok(client.includes('initialTab="diaries"'));
assert.ok(client.includes('id="mghal-reels-feed"'));
assert.ok(client.includes('id="mghal-diary-grid"'));
assert.ok(client.includes("StoryViewer"));
for (const label of ["الكل", "يوميات", "تطوير", "مشاريع", "الشهادات", "الصور", "وَيْنَه؟"]) assert.ok(client.includes(label), "missing UI label: " + label);
for (const action of ["likePost", "toggleSave", "sharePost"]) assert.ok(client.includes(action), "missing post action: " + action);

assert.ok(storyRail.includes("story-credentials") && storyRail.includes("story-photos"));
assert.ok(storyRail.includes("projectSlug") && storyRail.includes("toggleFollow") && storyRail.includes("StoryViewer"));
assert.match(projectMigration, /ADD COLUMN IF NOT EXISTS project_slug TEXT/);
assert.match(projectMigration, /CREATE TABLE IF NOT EXISTS public.follower_project_follows/);
assert.ok(api.includes("follower_project_follows") && api.includes("/api/public/project-follows"));
const homeDiarySections = read("app/diaries/HomeDiarySections.tsx");
assert.ok(home.includes("<Suspense fallback={<HomeDiarySectionsFallback locale=\"ar\" />}>") && home.includes("<HomeDiarySections locale=\"ar\" />"), "Arabic homepage must stream diary sections behind a Suspense boundary");
assert.ok(homeEn.includes("<Suspense fallback={<HomeDiarySectionsFallback locale=\"en\" />}>") && homeEn.includes("<HomeDiarySections locale=\"en\" />"), "English homepage must stream diary sections behind a Suspense boundary");
assert.ok(homeDiarySections.includes("<StoryRail posts={posts} en={en} />"), "shared streamed homepage sections must render the localized story rail");
assert.ok(homeDiarySections.includes("<DiariesExperience posts={posts} compact en={en} hideStories />"), "shared streamed homepage sections must render the compact diary experience");
assert.ok(homeDiarySections.includes("getDailyPosts(50)"), "diary data must load inside the streamed server component");
assert.ok(social.includes("positionHomeEngagement"), "home follow and like widgets must sit before the diary rail");
assert.ok(header.includes("href: '/diaries'"));
assert.ok(layout.includes("'/en/diaries':'/diaries'"));
assert.ok(admin.includes('data-view="diaries"'));
assert.ok(adminJs.includes("if(name==='diaries')"));
assert.ok(adminJs.includes("name=\"mediaType\""));
assert.ok(adminJs.includes("name=\"isReel\""));
assert.ok(adminJs.includes("name=\"projectUrl\""));
assert.ok(adminJs.includes("api('/api/diaries',{method:'POST'"));
assert.ok(adminJs.includes("method:'PATCH'"), "admin diary editor must send PATCH updates");
assert.ok(adminJs.includes("diary-cancel"), "admin diary editor must allow cancelling an edit");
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
assert.ok(client.includes("disabled={isLiked}"));
assert.ok(!client.includes("disabled={isLiked||post.isDemo}"));
assert.ok(client.includes('mediaType==="video"'));
assert.ok(client.includes('<Image src={story.src} alt=""'), 'Story category thumbnails duplicate the visible adjacent label and must remain decorative.');
assert.ok(storyRail.includes('aria-label={(en?"Open stories: ":"عرض قصص: ")+item.label}'), 'Story rail buttons must expose a localized accessible name.');
assert.ok(storyRail.includes('src={item.src} alt=""'), 'Story rail thumbnails duplicate the button label and must remain decorative.');
assert.ok(client.includes("projectUrl"));
assert.ok(client.includes('+"/diaries/"+encodeURIComponent(post.slug)'), "published diary cards and stories must link to permanent detail URLs with the correct locale prefix.");
assert.ok(storyViewer.includes("Share2"));
assert.ok(storyViewer.includes("detailUrl"));
assert.ok(storyViewer.includes('mediaType==="video"'));
assert.match(portfolioStyles, /@media\s*\(max-width:\s*640px\)[\s\S]*?\.mghal-diaries-page\s+\.mghal-archive-hero\s*\{[^}]*padding:\s*16px 18px/);
assert.match(portfolioStyles, /\.mghal-diaries-page\s+\.mghal-diaries-heading\s*\{[^}]*margin-bottom:\s*8px/);
assert.match(portfolioStyles, /\.mghal-diaries-page\s+\.mghal-diary-tabs\s*\{[^}]*margin:\s*4px 0 14px/);

console.log("Daily diaries checks passed: additive migration, parameterized API, protected publishing, SSR SEO, stories, filters, home integration, admin form, and bilingual sitemap.");


assert.ok(api.includes('diaryEditMatch&&method==="PATCH"'),"diary editing must require the authenticated admin route");
assert.ok(api.includes('can("content.write")'),"diary editing must enforce content.write");
assert.ok(api.includes('UPDATE daily_posts d SET'),"diary editing must update the canonical PostgreSQL row");
assert.ok(api.includes("FOR UPDATE")&&api.includes("to_jsonb(b)::text")&&api.includes("to_jsonb(u)::text"),"diary update and before/after audit snapshots must be atomic");
assert.ok(api.includes('diaryRevisionsMatch&&method==="GET"'),"diary revision history must have a dedicated API route");
assert.ok(api.includes('diaryLifecycleMatch&&method==="POST"'),"diary archive and restore must use a protected lifecycle route");
assert.ok(api.includes('if(path==="/api/admin/diaries"&&method==="GET")'),"admin diary list must include archived records");
assert.ok(api.includes("action IN ('archive','restore')"),"public API and admin state must derive from lifecycle audit events");
assert.ok(runtime.includes("action IN ('archive','restore')"),"SSR diary feeds and details must exclude archived records");
assert.ok(adminJs.includes("/api/admin/diaries?limit=50"),"admin must load the complete owner diary inventory");
assert.ok(adminJs.includes("row.isArchived?'استعادة':'أرشفة'"),"admin must provide archive and restore actions");
assert.ok(api.includes('requestedStatus=url.searchParams.get("status")') && api.includes("ILIKE"),"admin diary listing must support server-side search and lifecycle filters");
assert.ok(api.includes('requestedSort==="newest"?"created_at DESC,id DESC":requestedSort==="oldest"'),"admin diary sorting must use an allowlisted order map");
assert.ok(adminJs.includes('id="diary-filters"') && adminJs.includes('name="status"') && adminJs.includes('name="sort"'),"admin diary UI must expose search, lifecycle, and ordering controls");


assert.ok(adminJs.includes("form.dataset.editId"),"diary editing must keep the selected record ID in the form state");
assert.ok(adminJs.includes("form.elements.slug.disabled=true"),"diary editing must keep the canonical slug immutable");
assert.ok(adminJs.includes("method:'PATCH'"),"diary editing must submit a PATCH request");
assert.ok(adminJs.includes("حفظ التعديلات"),"admin diary editor must support editing existing records");
assert.ok(adminJs.includes("سجل التعديلات")&&adminJs.includes("/revisions"),"admin diary editor must expose revision history");

assert.ok(api.includes("INSERT INTO audit_logs")&&api.includes("to_jsonb(created)::text"),"diary publishing must write an atomic audit event");


assert.ok(api.includes('diaryLifecycleMatch&&method==="POST"'), "diary archive and restore must use the protected lifecycle route");
assert.ok(api.includes("action IN ('archive','restore')"), "public diary reads must exclude archived records");
assert.ok(runtime.includes("action IN ('archive','restore')"), "SSR diary reads must exclude archived records");
assert.ok(runtime.includes("WHERE slug = $1 AND COALESCE"), "archived diary detail pages must not remain publicly addressable");
assert.ok(adminJs.includes("/api/admin/diaries?limit=50") && adminJs.includes("row.isArchived?'استعادة':'أرشفة'"), "admin must list archived diaries and offer restore");

assert.ok(storyRail.includes("const localizedPosts=en?posts.filter(post=>!hasArabicScript(post.title+' '+post.body)):posts"), 'English story rail must suppress database posts without reviewed English copy.');
assert.ok(client.includes("const localizedPosts=en?posts.filter(post=>!hasArabicScript(post.title+' '+post.body)):posts"), 'English diary feed must suppress unsupported Arabic-only post text.');
assert.ok(client.includes("(en?[]:posts.length?posts:demoPosts)"), 'English diary feed must not fall back to Arabic demo content when no reviewed English posts exist.');

const diaryDetailSource = read('app/diaries/DiaryDetail.tsx');
assert.ok(diaryDetailSource.includes("if(en&&hasArabicScript(title+' '+post.body))return {title:'Diary not available in English',robots:{index:false,follow:false}}"), 'Arabic-only diary content must not be indexed as English.');
assert.ok(diaryDetailSource.includes("if(en&&hasArabicScript(post.title+' '+post.body))notFound()"), 'English diary detail must not render untranslated Arabic content.');
