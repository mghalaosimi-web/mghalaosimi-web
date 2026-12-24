# Static-First Phase 0 — Route and Data Matrix

**Date:** 2026-12-24  
**Repository:** `mghalaosimi-web/mghalaosimi-web`  
**Inspected source:** `main` at `aa7798a8453602d7efbfd8345ecd84e9e160fc97`  
**Audit branch:** `audit/static-first-phase-0-2026-12-24`  
**Status:** PARTIAL SOURCE INVENTORY — Phase 0 exit gate NOT MET

## 1. Evidence and method

The App Router tree was read from GitHub's recursive tree API (913 repository entries; the `app/` subtree was inspected recursively). The strategy document, root layout, home route, loading fallback, diary archive/detail, posts archive/detail, sitemap route, public API inventory, API runtime, PostgreSQL adapter, and service worker were inspected at source level.

This is a source inventory, not a complete dynamic trace. The source tree contains 28 page/route entry files under `app/` (listed below). Each nested component import chain, all database call sites across every route, deployed response headers, and every admin-side publish mutation have not yet been traced. Do not treat an unverified dependency as absent.

## 2. Current route inventory

| Route / route family | Source entry | Locale / dynamic input | Data class (provisional) | Observed source/dependency | Current rendering evidence | Phase 0 status |
|---|---|---|---|---|---|---|
| Home `/` | `app/page.tsx` | Locale cookie `portfolio-locale` | A/B/C/D mix | Local `data/projects`, credentials and Credly wallet modules; homepage diary section is a separate Suspense child | `cookies()` in page and metadata; root layout also reads cookie | Partial |
| About `/about` | `app/about/page.tsx` | Root locale cookie | A, provisional | Not fully traced | Root layout request cookie makes shared shell request-dependent | Pending |
| Skills `/skills` | `app/skills/page.tsx` | Root locale cookie | A/B, provisional | Not fully traced | Root layout request cookie | Pending |
| Projects index `/projects` | `app/projects/page.tsx` | Root locale cookie | B, provisional | Not fully traced; local project data exists on home | Root layout request cookie | Pending |
| Project detail `/projects/[slug]` | `app/projects/[slug]/page.tsx` | Dynamic slug + root locale cookie | B, provisional | Not fully traced | Dynamic segment; root cookie | Pending |
| English projects index `/en/projects` | `app/en/projects/page.tsx` | URL locale | B, provisional | Not fully traced | Explicit locale route | Pending |
| English project detail `/en/projects/[slug]` | `app/en/projects/[slug]/page.tsx` | URL locale + slug | B, provisional | Not fully traced | Dynamic segment | Pending |
| Labs `/labs` | `app/labs/page.tsx` | Root locale cookie | A/B/D, provisional | Explorer client component; full data source not traced | Root cookie; interactive island likely | Pending |
| Research `/research` | `app/research/page.tsx` | Root locale cookie | A/B, provisional | Published research component; source not fully traced | Root cookie | Pending |
| Credentials index `/credentials` | `app/credentials/page.tsx` | Root locale cookie | B/F, provisional | Credentials center; source not fully traced | Root cookie | Pending |
| Credential detail `/credentials/[slug]` | `app/credentials/[slug]/page.tsx` | Slug + root locale cookie | B/F, provisional | Credential detail; source not fully traced | Dynamic segment | Pending |
| Certificates index `/certificates` | `app/certificates/page.tsx` | Compatibility/legacy surface | B/F, provisional | Source not fully traced; prior architecture inventory describes compatibility with credentials | Verify actual redirect/page behavior | Pending |
| Certificate detail `/certificates/[slug]` | `app/certificates/[slug]/page.tsx` | Slug | B/F, provisional | Source not fully traced | Dynamic segment | Pending |
| Photos `/photos` | `app/photos/page.tsx` | Root locale cookie | B/D, provisional | Gallery client component; API/data dependency not traced | Root cookie + client gallery | Pending |
| Diaries index `/diaries` | `app/diaries/page.tsx` | Cookie locale + search param `view` | C/D | `getDailyPosts(50)` via `lib/mghal-api-runtime.mjs` | Explicit `dynamic = "force-dynamic"`; metadata and page read locale cookie; awaits DB query | Confirmed dynamic |
| Diary detail `/diaries/[slug]` | `app/diaries/[slug]/page.tsx` → `DiaryDetail` | Slug + inherited locale | C/D | Shared diary detail module; query helper in runtime | Detail component not yet traced in this pass | Partial |
| English diary detail `/en/diaries/[slug]` | `app/en/diaries/[slug]/page.tsx` | URL locale + slug | C/D | Not fully traced | Dynamic segment | Pending |
| Posts index `/posts` | `app/posts/page.tsx` | Cookie locale | C | `getPublishedArticles(locale,50)` via PostgreSQL runtime helper | Explicit `force-dynamic`; cookie read; database-backed page data | Confirmed dynamic |
| Post detail `/posts/[slug]` | `app/posts/[slug]/page.tsx` | Slug + cookie locale | C | `getPublishedArticleBySlug(slug,locale)`; React `cache()` only deduplicates within render/request, not a persistent cross-request cache | Explicit `force-dynamic`; query also used in metadata and page | Confirmed dynamic |
| Contact `/contact` | `app/contact/page.tsx` | Root locale cookie | D | Form/API dependency not fully traced | Root cookie; form should remain interaction-time | Pending |
| Organizations `/organizations` | `app/organizations/page.tsx` | Root locale cookie | A/B | Directory component; data source not fully traced | Root cookie | Pending |
| Organization detail `/organizations/[slug]` | `app/organizations/[slug]/page.tsx` | Slug + root locale cookie | B | Not fully traced | Dynamic segment | Pending |
| EduNivora organization `/organizations/edunivora` | `app/organizations/edunivora/page.tsx` | Root locale cookie | A/B | Not fully traced | Root cookie | Pending |
| EduNivora `/edunivora` | `app/edunivora/page.tsx` | Root locale cookie | A/B | Not fully traced | Root cookie | Pending |
| Institutions `/institutions` | `app/institutions/page.tsx` | Root locale cookie | A/B | Not fully traced | Root cookie | Pending |
| API catch-all `/api/[...path]` | `app/api/[...path]/route.ts` | Request path, method, auth/session | D/E; selected public reads | `lib/mghal-api-runtime.mjs` → `mghal-backend/api-handler.mjs` → PostgreSQL adapter | Request-time route; all exported methods dispatch to shared handler | Confirmed API boundary |
| Locale setter `/language/[locale]` | `app/language/[locale]/route.ts` | URL locale + cookie mutation | D | Cookie preference flow | Route handler; exact response/cache behavior not inspected | Pending |
| Dynamic sitemap `/public-sitemap.xml` | `app/public-sitemap.xml/route.ts` | Published articles/diaries | B/C | `getPublicSitemapEntries()` queries PostgreSQL | `force-dynamic` plus `revalidate=300`; response 503/no-store if DB unavailable, otherwise 300s shared cache headers | Confirmed request-time DB |

### Additional app-router surfaces

- `app/layout.tsx`: shared shell; calls `cookies()` and changes `html lang/dir`, header labels and structured data by locale. This makes every descendant route inherit a request-specific root layout.
- `app/loading.tsx`: full-page spinner fallback with fixed light background; not a performance cause by itself, but it can visually replace content while a route segment is pending.
- `app/organizations/layout.tsx`: nested layout; not yet inspected.
- `app/not-found.tsx`, `app/opengraph-image.tsx`: not page routes but must be included in metadata/error-path verification.
- Static legacy HTML and redirects are present in `public/` and `next.config.ts`; these are not equivalent to App Router pages and need separate URL/canonical checks.

## 3. Public API and data-source inventory (source-backed)

The existing `docs/PUBLIC_API_ROUTE_DATA_INVENTORY.md` was reviewed. Its key public families are:

| API family | Source tables / upstream | Class | Visit-time behavior / caveat |
|---|---|---|---|
| `/api/public/:resource` | `identity_profiles`, `education`, `skills`, `technologies`, `projects`, `certificates`, `achievements` | A/B | SQL query per API request; public allow-list and published project filter in handler |
| `/api/diaries` | `daily_posts`, archive lifecycle in `audit_logs` | C | Request-time DB read |
| `/api/public/articles`, `/api/public/articles/:slug` | `articles` | C | Published-only DB reads |
| `/api/public/comments` | `comments`, `articles`, `followers` | C/D | GET and visitor-authenticated POST; keep interaction isolated |
| `/api/public/reactions`, `site-reactions` | `reactions`, `analytics_events`, article/project rows | D | Optional visitor context and mutation |
| `/api/public/followers/*`, project follows | `followers`, `follower_project_follows`, `follower_identities` | D | Visitor-specific; must not enter shared page cache |
| `/api/public/media/:id` | `media`, `media_admin_metadata`, published entity tables | B/D | Public/unlisted lifecycle guard; existing source inventory notes 24h public Cache-Control but CDN invalidation unverified |
| `/api/contact` | `contact_messages`, rate-limit settings | D/E | Submit-only interaction; never shared-cache |
| `/api/public/auth/google/*` | OAuth transactions, followers, identities, sessions, Google provider | D/E/F | Auth flow; no shared caching |
| `/api/public/events`, visitors | `analytics_events`, followers | D | Request-time visitor/analytics behavior |
| `/api/health`, `/api/ready` | PostgreSQL connectivity | E/ops | `no-store`; not page content |

Admin endpoints are documented in the existing API inventory but are not part of this public-route cache design and were not invoked or modified in this audit.

## 4. Confirmed dynamic and cache signals

1. `app/layout.tsx` reads `portfolio-locale` using `next/headers` cookies. It chooses `lang`, `dir`, header locale, navigation labels and JSON-LD locale from that request cookie.
2. `app/page.tsx` reads the same cookie in `generateMetadata()` and in the page route to select Arabic/English content.
3. `app/diaries/page.tsx` and `app/posts/page.tsx` explicitly export `dynamic = "force-dynamic"`.
4. `app/posts/[slug]/page.tsx` also exports `force-dynamic`; React `cache()` is request/render memoization and is not evidence of persistent cross-request caching.
5. `app/public-sitemap.xml/route.ts` exports `force-dynamic` and `revalidate = 300`; its handler performs parallel article and diary SELECTs.
6. `lib/mghal-api-runtime.mjs` uses a module/global per-instance PostgreSQL pool (max 2, 5s connection timeout). Helpers `getDailyPosts`, `getDailyPostBySlug`, `getPublishedArticles`, `getPublishedArticleBySlug`, and sitemap entries issue direct SQL through that pool. No persistent Next.js cache wrapper was observed in the inspected helper code.
7. `public/sw.js` uses cache `mghal-pwa-v7`, pre-caches legacy documents, applies network-first to navigation and stale-while-revalidate to static assets/search-index. It explicitly says Next.js pages vary by locale cookie and only caches locale-stable legacy documents. Its `APP_PAGES` list contains legacy HTML paths, not the current App Router route inventory.

### 4.1 Locale routing and static legacy surfaces

Source review of middleware.ts, next.config.ts, vercel.json, and the public/en directory changes the interpretation of the URL matrix:

- For most /en/* requests, middleware sets the portfolio-locale=en cookie and rewrites the request internally to the matching unprefixed path. The App Router page then reads the cookie. For an English cookie on an unprefixed public page, middleware redirects to the /en-prefixed URL.
- Therefore /en/about, /en/skills, /en/labs, /en/research, /en/credentials, /en/photos, /en/contact, /en/diaries, /en/organizations, /en/institutions, and /en/edunivora are not independent locale-segment App Router pages in the current request flow. They resolve through middleware to the same unprefixed route and retain request-time cookie selection.
- /en/projects is also rewritten to /projects by the general /en rule; the app/en/projects/page.tsx file exists in source but is not the effective route while this middleware rewrite applies. English project detail paths have an explicit middleware allow-list for legacy static HTML documents.
- Middleware exceptions preserve selected legacy static English HTML pages/project details. next.config.ts rewrites a small legacy page allow-list to public HTML files. public/en contains a separate legacy HTML collection (achievements, article, certificates, contact, education, index, knowledge, profile, projects, research, resume, showcase, skills, and project-detail files). These are separate artifacts from the current App Router route families and must not be conflated with them.
- The locale setter at /language/[locale] writes an HttpOnly portfolio-locale cookie and redirects to the requested destination. The language preference is therefore stateful and cookie-driven, not currently encoded solely in a static route segment.

A source search on main found direct cookies() usage in these 22 App Router modules: app/layout.tsx, app/page.tsx, app/about/page.tsx, app/skills/page.tsx, app/projects/page.tsx, app/projects/[slug]/page.tsx, app/labs/page.tsx, app/research/page.tsx, app/credentials/page.tsx, app/credentials/[slug]/page.tsx, app/certificates/page.tsx, app/certificates/[slug]/page.tsx, app/photos/page.tsx, app/diaries/page.tsx, app/diaries/DiaryDetail.tsx, app/posts/page.tsx, app/posts/[slug]/page.tsx, app/contact/page.tsx, app/organizations/page.tsx, app/organizations/[slug]/page.tsx, app/institutions/page.tsx, and app/edunivora/page.tsx.

The same source search found no use of revalidateTag, revalidatePath, or unstable_cache in the inspected main source. No headers() use was found in an App Router page/layout; search matches were next.config.ts and the standalone backend Node server. These search findings do not replace transitive import or API-handler tracing.

### 4.2 Next.js production-build rendering classification (source baseline)

The consolidated acceptance build on PR #215's preview merge candidate (a7e1324e0a2fc628e398a49b339d078cd725ee6c, workflow run 51658180922, artifact 17798395289) used Next.js 15.5.29 and completed the production build. Its emitted App Router table contained **30 route entries: 5 SSG route patterns and 25 dynamic route patterns**. This is a candidate build of the current application source (the PR changes are audit/docs/workflow only), not a production deployment.

SSG patterns reported by Next.js:
- /certificates/[slug] (33 generated paths)
- /credentials/[slug] (33 generated paths)
- /en/projects/[slug] (19 generated paths)
- /organizations/[slug] (2 generated paths)
- /projects/[slug] (19 generated paths)

Dynamic patterns reported:
 /, /_not-found, /about, /api/[...path], /certificates, /contact, /credentials, /diaries, /diaries/[slug], /edunivora, /en/diaries/[slug], /en/projects, /institutions, /labs, /language/[locale], /opengraph-image, /organizations, /organizations/edunivora, /photos, /posts, /posts/[slug], /projects, /public-sitemap.xml, /research, /skills.

This confirms the current build's static output is concentrated in generated dynamic-segment detail paths, while the majority of top-level public route patterns remain request-time dynamic. The root locale-cookie dependency and middleware rewrite behavior are consistent with this finding, but each route's transitive trigger must still be traced before changing rendering mode. The build reports Dynamic server-rendered on demand and SSG prerendered as static HTML; it also warns that an edge-runtime page disables static generation.

## 5. Production browser evidence captured

Read-only Vercel deployment inspection confirms production deployment dpl_CHr8MSn91zB11qAGEeFDAshppTxh is READY, alias mghalaosimi-web.vercel.app, with deployed app SHA aa7798a8453602d7efbfd8345ecd84e9e160fc97.

Playwright production capture (GitHub Actions run 51653169374; performance artifact 17795981363) covered 26 localized route paths × 2 viewports = 52 observations. All observations returned HTTP 200, reported no browser errors and no horizontal overflow. A separate axe artifact (17796096550) contains 104 initial-state scans across 26 routes × 2 locales × 2 themes × 2 viewports, with zero reported violation instances.

A later production capture (run 51655029639; artifact 17796294252) retained 253 response-header samples. The corrected follow-up capture (run 51656600732; artifact 17796249416) retained 284 samples: 52 HTML documents (all private/no-store and Vercel MISS), 121 API fetches (all no-store and Vercel MISS), 110 optimized-image responses (all public max-age=0/must-revalidate; 107 Vercel HIT; 3 redirects), and a successful sitemap probe (HTTP 200, public max-age=300, Vercel HIT, Age 122). This confirms the automated sitemap header reader now works. The expanded sample includes 328 stylesheets and 780 JavaScript resources, all HTTP 200 and Vercel HIT; see the performance baseline for the full cache-policy breakdown.

This evidence verifies only the captured initial states and one-pass browser lab sample. Cache-header evidence is partial by resource class, not a complete inventory of all CSS/JS/fonts/media or a cold/warm cache-hit study. Full route/import tracing, server/database query timings, field Core Web Vitals, interactive accessibility and stable repeated cold/warm distributions remain unverified.


### 5.1 Responsive public acceptance matrix

The successful quality workflow run **51656600732** (commit `ca11356a3b5412ad13c27313ed81ecb77fe73b4b`) also completed the public bilingual responsive acceptance capture. Its job log records **280 route screenshots plus 20 Labs modal screenshots** across 14 targeted routes × Arabic/English × dark/light × five viewports (320×740, 375×812, 768×1024, 1024×900, 1440×1000). The screenshot artifact is `17797771901` (`mghal-content-acceptance-ar-en-dark-light-320-375-768-1024-1440`, 299,411,931 bytes). The job log explicitly reports the capture passed. This is responsive/visual acceptance evidence for the targeted matrix, not a substitute for the complete transitive data audit or manual assistive-technology review.

Additional successful public UI acceptance groups in the same run include About V2 (16 isolated-track screenshots plus two header captures and CV print preview; artifact `17798076154`), Organizations (24 screenshots covering two organizations, ten projects, search/filter, dark/light, RTL/LTR, 375/1440, keyboard focus and reduced motion; artifact `17798555283`), Certificates (artifact `17798351223`) and Diaries (artifact `17796909170`). Admin-specific captures were not used as evidence for the public Static-First phase.

### 5.2 Production SEO, sitemap, manifest and service-worker probes

Read-only Vercel HTTP fetches on 2026-12-24 verified:
- `/robots.txt`: HTTP 200; allows public crawling, disallows `/admin` and `/api`, and advertises both `/sitemap.xml` and `/public-sitemap.xml`.
- `/sitemap.xml`: HTTP 200; 113 `<loc>` URLs and 240 hreflang links (80 each for `ar`, `en`, and `x-default`); observed `Cache-Control: public, max-age=0, must-revalidate`, Vercel HIT, Age 21.
- `/public-sitemap.xml`: HTTP 200; 19 `<loc>` entries; observed `Cache-Control: public, max-age=300`, Vercel HIT, Age 21.
- Homepage HTML links to `/manifest.json`; that manifest returns HTTP 200 and JSON. `/manifest.webmanifest` returned 404 but is not the referenced manifest URL and is not evidence of a broken PWA manifest.
- `/sw.js`: HTTP 200; `Cache-Control: public, max-age=0, must-revalidate`, Vercel HIT, Age 23. The script identifies cache `mghal-pwa-v7`, pre-caches legacy static assets, uses network-first for navigations, and stale-while-revalidate for static assets/search index. This HTTP probe does not establish whether the browser was controlled by the service worker during the Playwright captures; SW-on/off behavior remains an open gate.
- Homepage HTML exposed canonical `https://mghalaosimi-web.vercel.app`, hreflang `ar`, `en`, `x-default`, and `<html lang="ar" dir="rtl">`. Sampled English pages returned `lang="en"` and `dir="ltr"`.

These probes establish the observed current SEO/PWA endpoint behavior only. They do not replace full per-route canonical/hreflang checks, sitemap-to-route reconciliation, service-worker-controlled browser tests, or search-engine indexing verification.

### 2.10 Homepage CSS/JavaScript static-asset header sample

A read-only asset follow-up fetched the 7 stylesheets linked by the production homepage and its 12 directly linked JavaScript chunks:

| Asset class | Samples | Status | Cache policy / provider result |
|---|---:|---:|---|
| Hashed Next.js CSS | 5 | 5 × HTTP 200 | `public, max-age=31536000, immutable`; 5 × Vercel HIT |
| Project CSS | 2 | 2 × HTTP 200 | `public, max-age=0, must-revalidate`; 2 × Vercel HIT |
| Hashed Next.js JavaScript | 12 | 12 × HTTP 200 | `public, max-age=31536000, immutable`; 11 × Vercel HIT, 1 × Vercel MISS |

The seven sampled CSS files contained no font-file `url(...woff/ttf/otf...)` references. This is evidence for the homepage-linked stylesheet/chunk set only; route-specific lazy chunks, fonts loaded through other mechanisms, media, third-party assets and all other page-specific resources still need inventory. The 1 MISS was the polyfills chunk during this read; it is not a failure, but confirms cache warmness varies by asset.

### 2.12 Existing read-only Neon query-plan evidence (not a new production measurement)

The repository's prior audit `docs/PUBLIC_DATABASE_QUERY_PLAN_AUDIT.md` records a read-only Neon PostgreSQL 17 inspection on 2026-12-21:

| Query | Rows | Observed plan | Single-run execution |
|---|---:|---|---:|
| Diary archive/story feed (limit 50) | 19 | `idx_daily_posts_created_at`; correlated lifecycle subplan executed 19 times; `audit_logs` sequential scan returned 0 rows each loop | 0.624 ms |
| Diary detail by slug | 1 | `daily_posts_slug_key`; lifecycle subplan executed once | 0.050 ms |

At that snapshot `daily_posts` had 19 rows and `audit_logs` had 0 rows. The correlated lifecycle scan is a growth risk, but this single small-data observation does not justify a query/schema/index change. The prior audit explicitly recommends re-measurement after meaningful diary/audit growth and no index addition from the 19-row snapshot alone. This is historical source-backed telemetry, not current live query instrumentation or a p95/p99 benchmark. No Neon schema/data/index change was performed.

### 2.14 Expanded current-deployment response-header inventory

The expanded Playwright capture from workflow run **51660240303**, artifact **17798494323**, was generated at 2026-12-24T20:25:25Z. Runner source merge SHA `706918a93263071f7cd9262f9c4959d75fe0438c` has parents current main `af1e7fb2ab047c577ebb9ab181ba2a28639cfb2b` and audit branch `14eeaa6856712d3a82fba6c1208fe5c6601bf77b`. Its target origin was the public production alias after PR #216's automatic contract-only deployment.

The 52 route/viewport observations retained **1,377 same-origin response-header samples**:

| Resource class | Samples | Status / cache observations |
|---|---:|---|
| HTML documents | 52 | 52 × HTTP 200; all private/no-store; all Vercel MISS |
| API fetches | 114 | 114 × HTTP 200/201/202; all no-store; all Vercel MISS |
| Stylesheets | 328 | 328 × HTTP 200; all Vercel HIT; 224 immutable one-year, 104 public revalidation |
| JavaScript | 780 | 780 × HTTP 200; all Vercel HIT; 572 immutable one-year, 156 public revalidation, 52 public max-age=2,678,400 |
| Images | 102 | 99 × HTTP 200 / Vercel HIT with public revalidation; 3 × HTTP 308 redirects without cache status |
| Sitemap probe | 1 | HTTP 200; public max-age=300; Vercel HIT |

No same-origin font or media resource was requested in this route sample (zero samples for those resource types). The capture records only an allow-listed set of cache headers and excludes Set-Cookie values, authorization data, request/response bodies and secrets.

The same 52 route/viewport visits returned HTTP 200 with no navigation/evaluation errors and no horizontal overflow. Current-deployment one-run lab medians: DOMContentLoaded 324.7 ms, load event 364.6 ms, observed LCP 368 ms (max 1,012 ms), CLS median 0 (max 0.089), same-origin transfer 275,185 bytes, JS 160,140 bytes, CSS 83,739 bytes. These are not field Core Web Vitals and are not a controlled before/after comparison.

## 6. Unresolved Phase 0 work

- Inspect all 28 route entries and every imported Server/Client Component transitively; identify all `fetch`, DB, API, external provider, cookie, header, search-param and cache call sites.
- Complete the per-handler response-cache-header and method/auth matrix, and verify route metadata/canonical/hreflang against actual deployed responses. Middleware, next.config.ts, vercel.json and legacy public/en HTML were source-inspected.
- Trace all admin publish/hide/delete/reorder/media actions from public-side contracts only; no admin app access or modification is authorized.
- Repeat the production browser capture for at least five cold and five warm navigations per representative route; current 52 observations are a single pass.
- Capture DNS/TLS/request waterfalls and complete response-header/resource-size inventory for CSS, JavaScript, fonts, static assets and media; current header capture covers documents, API fetches and optimized images.
- Repeat cold/warm requests and quantify cache-hit behavior; current production data is one pass with cache disabled in the browser.
- Capture service-worker-disabled and service-worker-enabled scenarios separately.
- Measure representative interaction INP and check CrUX/field data availability.
- Obtain server/query timings from an authorized existing telemetry source; no production DB instrumentation or schema change is authorized.
- Obtain server/query timings and response payload sizes from a safe existing observability source; do not infer these from code.
- Verify service-worker control state and cache contents in an actual browser session.

## 6. Classification rule

Classes above are provisional where noted. A route may depend on multiple classes; cache only its public read model and keep personalized/interactive data separate. Root cookie rendering currently crosses all routes, so a route's underlying editorial content being class A/B does not prove that the route can be statically generated today.
