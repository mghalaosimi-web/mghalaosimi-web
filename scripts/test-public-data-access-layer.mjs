import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const [layer, runtime, archive, detail, diaryArchive, diaryDetail, homeDiarySections, publishedResearch, packageJson] = await Promise.all([
  readFile(new URL("../lib/public-data/articles.server.ts", import.meta.url), "utf8"),
  readFile(new URL("../lib/mghal-api-runtime.mjs", import.meta.url), "utf8"),
  readFile(new URL("../app/posts/PostsPageView.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/posts/PostDetailView.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/diaries/DiariesPageView.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/diaries/DiaryDetail.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/diaries/HomeDiarySections.tsx", import.meta.url), "utf8"),
  readFile(new URL("../app/research/PublishedResearch.tsx", import.meta.url), "utf8"),
  readFile(new URL("../package.json", import.meta.url), "utf8"),
]);

test("public article data access is server-only and uses bounded Next.js shared cache", () => {
  assert.match(layer, /import ["']server-only["']/);
  assert.match(layer, /unstable_cache/);
  assert.match(layer, /PUBLIC_ARTICLE_CACHE_SECONDS = 300/);
  assert.match(layer, /revalidate: PUBLIC_ARTICLE_CACHE_SECONDS/);
  assert.match(layer, /public:articles/);
  assert.match(layer, /public:article:/);
  assert.match(layer, /isDatabaseUnavailable/);
  assert.match(layer, /if \(isDatabaseUnavailable\(error\)\) return \[\];/);
  assert.match(layer, /if \(isDatabaseUnavailable\(error\)\) return null;/);
});

test("article cache identity separates locale, slug and list limit", () => {
  assert.match(layer, /"list", safeLocale, String\(safeLimit\)/);
  assert.match(layer, /"detail", safeLocale, safeSlug/);
  assert.match(layer, /\[PUBLIC_ARTICLE_LIST_TAG, `\$\{PUBLIC_ARTICLE_LIST_TAG\}:\$\{safeLocale\}`\]/);
});

test("strict database reads fail closed and only select published records", () => {
  assert.match(runtime, /getPublishedArticlesStrict/);
  assert.match(runtime, /getPublishedArticleBySlugStrict/);
  assert.match(runtime, /PUBLIC_DATA_DATABASE_UNAVAILABLE/);
  assert.match(runtime, /a\.status = \$1 AND a\.published_at IS NOT NULL AND a\.locale = \$2/);
  assert.match(runtime, /a\.status = \$3 AND a\.published_at IS NOT NULL LIMIT 1/);
  assert.ok(runtime.includes("COALESCE((SELECT visibility FROM media_admin_metadata meta WHERE meta.media_id=m.id),'private') IN ('public','unlisted')"));
  assert.ok(runtime.includes("COALESCE((SELECT lifecycle_state FROM media_admin_metadata meta WHERE meta.media_id=m.id),'active')='active'"));
});

test("posts archive and detail use the shared public data facade", () => {
  assert.match(archive, /listPublicArticles\(locale, 50\)/);
  assert.match(archive, /public-data\/articles\.server/);
  assert.match(detail, /getPublicArticleBySlug/);
  assert.match(detail, /public-data\/articles\.server/);
  assert.doesNotMatch(detail, /cache\(\(slug/);
});

test("the data-layer contract is included in the normal build verification chain", () => {
  const parsed = JSON.parse(packageJson);
  assert.equal(parsed.scripts["test:public-data-access-layer"], "node --test scripts/test-public-data-access-layer.mjs");
  assert.match(parsed.scripts.build, /test:public-data-access-layer/);
});

console.log("Public article data access contract verified.");

test("public diary data uses bounded shared cache and lifecycle-filtered strict reads", () => {
  assert.match(layer, /PUBLIC_DIARY_CACHE_SECONDS = 300/);
  assert.match(layer, /listPublicDiaries/);
  assert.match(layer, /getPublicDiaryBySlug/);
  assert.match(layer, /public:diaries/);
  assert.match(layer, /public:diary:/);
  assert.match(runtime, /getDailyPostsStrict/);
  assert.match(runtime, /getDailyPostBySlugStrict/);
  assert.match(runtime, /PUBLIC_DATA_DATABASE_UNAVAILABLE/);
  assert.match(runtime, /resource_type='daily_posts'.*action IN \('archive','restore'\).*\) <> 'archive'/s);
  assert.match(diaryArchive, /listPublicDiaries\(50\)/);
  assert.match(diaryArchive, /public-data\/articles\.server/);
  assert.match(diaryDetail, /getPublicDiaryBySlug/);
  assert.match(diaryDetail, /public-data\/articles\.server/);
  assert.match(homeDiarySections, /listPublicDiaries\(50\)/);
  assert.match(homeDiarySections, /public-data\/articles\.server/);
  assert.match(publishedResearch, /listPublicArticles\(locale, 12\)/);
  assert.match(publishedResearch, /public-data\/articles\.server/);
});
