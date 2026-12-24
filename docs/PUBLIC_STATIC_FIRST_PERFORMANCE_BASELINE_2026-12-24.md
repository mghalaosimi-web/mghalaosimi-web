# Static-First Phase 0 — Performance Baseline

**Date:** 2026-12-24  
**Original application source baseline:** `aa7798a8453602d7efbfd8345ecd84e9e160fc97` (unchanged app runtime source in current production commit)  
**Production URL:** https://mghalaosimi-web.vercel.app  
**Status:** SOURCE BASELINE + LOCAL LAB + MULTIPLE PRODUCTION BROWSER / AXE / CACHE SAMPLES CAPTURED; FIELD / QUERY / MANUAL ACCESSIBILITY EVIDENCE INCOMPLETE

## 1. Production and deployment identity

- GitHub `main` currently resolves to `af1e7fb2ab047c577ebb9ab181ba2a28639cfb2b`.
- Current production deployment: `dpl_J6pEMmi6qutnrkfPPLDSGrC6ZmJR`, state READY, target production, alias `mghalaosimi-web.vercel.app`, application SHA `af1e7fb2ab047c577ebb9ab181ba2a28639cfb2b`.
- This deployment was automatically promoted by PR #216's contract/test-only merge; the public application runtime source is unchanged from original app baseline `aa7798a8453602d7efbfd8345ecd84e9e160fc97`.
- The complete Playwright/axe/cache baseline below was captured against the previous production deployment `dpl_CHr8MSn91zB11qAGEeFDAshppTxh` / SHA `aa7798a8453602d7efbfd8345ecd84e9e160fc97`. Post-deploy smoke checks on the new deployment returned `/` 200 ar/rtl, `/en` 200 en/ltr, `/public-sitemap.xml` 200 public max-age=300, and `/api/public/articles` 200 no-store. The full matrix against the new deployment SHA is pending.
- The public production alias was opened successfully by the authenticated Vercel browser-fetch integration (HTTP 200). The read-only Playwright captures below target that public alias, not localhost.
- The Playwright runner source commit is 7d305a8f0ba5e43c0eeb56ca7c600d7d4ce55c37 (merge candidate of PR #215 head a33402ff6248dfdc20f969ae16138edd04fa07b1 into base aa7798a8453602d7efbfd8345ecd84e9e160fc97). This is the capture-script/workflow revision, not the app version under measurement. The measured app remains production SHA aa7798a8453602d7efbfd8345ecd84e9e160fc97.

## 2. Browser performance metrics

### 2.1 Local candidate-build Playwright baseline

A CI artifact (mghal-public-performance-baseline, workflow run 51646690143, artifact 17793322582) contains 52 successful route/viewport measurements: 26 localized route paths × 2 viewports (375×812 and 1440×900). It was generated at 2026-12-24T18:52:19Z against http://127.0.0.1:3000, using candidate source commit 40c99f5d5633acd2c1a383d7e1803fcc75bc9e0c (the PR merge candidate). This is a one-run local production-build lab sample, not a live production measurement or field Core Web Vitals dataset.

| Metric | Mobile 375 (n=26) | Desktop 1440 (n=26) | Interpretation |
|---|---:|---:|---|
| Navigation responseStart median | 19.15 ms | 16.65 ms | Browser timing on local runner; not production TTFB |
| DOMContentLoaded median | 134.75 ms | 132.20 ms | Local candidate build |
| Load event median | 171.40 ms | 188.70 ms | Local candidate build |
| LCP observer median | 162 ms | 206 ms | 2.5-second post-load observation window |
| LCP observer p75 | 180 ms | 236 ms | Descriptive one-run lab percentile |
| CLS median / p75 | 0 / 0 | 0 / 0 | Desktop maximum observed 0.09 |
| Same-origin transfer median | 259,322.5 bytes | 262,767.5 bytes | Browser-reported transfer sizes |
| JavaScript transfer median | 148,748 bytes | 148,748 bytes | Browser-reported transfer sizes |
| CSS transfer median | 75,017 bytes | 75,017 bytes | Browser-reported transfer sizes |

All 52 observations returned HTTP 200, reported no browser errors, and reported no horizontal overflow. The dataset includes a single-run maximum CLS of 0.09 on desktop; it must not be hidden by the zero median.

Limitations: one CI runner and one pass; no CPU/network throttling; no INP interaction measurement; no CrUX/field data; no authenticated journeys; cross-origin transfer sizes may be unavailable; LCP/CLS observers are limited to the page lifecycle and 2.5-second post-load window. These numbers must not be compared directly with production Core Web Vitals or used as an SLA.

### 2.2 Production Playwright browser baseline

GitHub Actions run [51653169374](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51653169374) captured artifact **17795981363** (mghal-public-performance-baseline) at 2026-12-24T19:35:44.957Z. The capture used PERFORMANCE_BASELINE_ORIGIN=https://mghalaosimi-web.vercel.app and an external, read-only browser context. It recorded the production app at SHA aa7798a8453602d7efbfd8345ecd84e9e160fc97; the artifact's sourceCommit field records the workflow runner revision, not the deployed app SHA.

The artifact contains **52 measurements**: 26 routes × 2 viewports (375×812 and 1440×900). All 52 returned HTTP 200, had no navigation/evaluation errors, and reported no horizontal overflow.

| Metric | Mobile 375 (n=26) | Desktop 1440 (n=26) |
|---|---:|---:|
| Browser navigation responseStart median / p75 | 25.40 / 25.60 ms | 25.40 / 25.50 ms |
| DOMContentLoaded median / p75 | 261.10 / 276.60 ms | 252.05 / 269.80 ms |
| Load event median / p75 | 310.45 / 322.80 ms | 303.50 / 328.10 ms |
| LCP observer median / p75 | 298 / 324 ms | 324 / 400 ms |
| LCP observer maximum | 640 ms | 696 ms |
| CLS median / p75 / maximum | 0 / 0 / 0 | 0 / 0 / 0.0891 |
| Same-origin transfer median / p75 | 275,608 / 341,582 bytes | 274,768 / 347,676 bytes |
| JavaScript transfer median | 160,139 bytes | 160,139 bytes |
| CSS transfer median | 83,739 bytes | 83,739 bytes |

Routes covered: /, /en, /about, /en/about, /skills, /en/skills, /projects, /en/projects, /labs, /en/labs, /research, /en/research, /credentials, /en/credentials, /photos, /en/photos, /contact, /en/contact, /diaries, /en/diaries, /institutions, /en/institutions, /organizations, /en/organizations, /edunivora, and /en/edunivora.

These are **single-pass production browser laboratory measurements**, not CrUX/field Core Web Vitals and not an SLA. The script disables the browser HTTP cache, sets the locale cookie explicitly for each route, waits for DOM content, fonts and visible image decode (bounded), then observes LCP/CLS for a 2.5-second post-load window. It does not capture representative interaction-based INP, DNS/TLS breakdown, request/response headers, service-worker-on behavior, repeated cold/warm distributions, or server/Neon query timings. Browser responseStart is not a pure server-only TTFB measurement.

### 2.3 Production accessibility baseline

The same run emitted artifact **17796096550** (mghal-public-accessibility-baseline) at 2026-12-24T19:33:13.427Z. It contains **104 axe-core scans** (26 routes × 2 locales × 2 themes × 2 viewports): 52 Arabic and 52 English scans, equally split between dark/light and mobile-375/desktop-1440. All 104 returned HTTP 200, had no scan errors, and observed the requested theme.

| axe impact | Violation instances |
|---|---:|
| Critical | 0 |
| Serious | 0 |
| Moderate | 0 |
| Minor | 0 |

The ruleset uses axe-core WCAG 2.0/2.1/2.2 A/AA tags. This is an automated audit of initial route states only. It does not prove WCAG 2.2 AA conformance: keyboard-only flows, screen-reader behavior, zoom/reflow, reduced motion, cognitive accessibility, search/dialog/menu states, form errors, and other interactive states still require manual or dedicated journey testing.

### 2.4 Production cache-header and request-class snapshot

GitHub Actions performance artifact 17796294252 (run 51655029639; runner commit 8adc0f62ca7a1512ed7568f73f9d23e8fb6e9354; deployed app SHA aa7798a8453602d7efbfd8345ecd84e9e160fc97) captured 253 same-origin response-header samples from the 52 production page/viewport visits. The response-header allow-list deliberately excludes Set-Cookie values, authorization data, request bodies and response bodies.

| Response class | Samples | Observed production headers | Interpretation |
|---|---:|---|---|
| HTML documents | 52 | Cache-Control: private, no-cache, no-store, max-age=0, must-revalidate; Vercel MISS; Age 0; Vary includes RSC/router state | All 26 localized route paths remain request-time and are not shared HTML cache hits |
| Same-origin API fetches | 119 | Cache-Control: no-store; Vercel MISS; Vary includes Origin | Visitor, event, follower, reaction and public auth-config reads/writes remain outside shared cache |
| Optimized image responses | 81 | Cache-Control: public, max-age=0, must-revalidate; 78 responses were HTTP 200/Vercel HIT and 3 were HTTP 308 redirects; Vary: Accept | Images can be served from Vercel's edge cache while requiring revalidation |
| Sitemap probe in this artifact | 1 attempted | Probe recorded TypeError because APIResponse does not expose allHeaders() | Not counted as successful header evidence; corrected in latest branch commits 4634167bbf451bc16c1acc01eea2bf799db6948b and ee7a7626a6c42862e6e5be8484cb8c7353081d6f; rerun pending |

Independent read-only Vercel HTTP fetches at 2026-12-24T19:48Z verified:

| Resource | Status | Cache-Control | Age | x-vercel-cache |
|---|---:|---|---:|---|
| / | 200 | private, no-cache, no-store, max-age=0, must-revalidate | 0 | MISS |
| /en/about | 200 | private, no-cache, no-store, max-age=0, must-revalidate | 0 | MISS |
| /public-sitemap.xml | 200 | public, max-age=300 | 49 | HIT |
| /assets/search-index.json | 200 | public, max-age=0, must-revalidate | 1067 | HIT |
| /en/projects/waynah (legacy static HTML) | 200 | public, max-age=0, must-revalidate | 24 | HIT |
| /api/public/articles | 200 | no-store | 0 | MISS |

The sitemap source declares public max-age=300, s-maxage=300 and stale-while-revalidate=600; the observed Vercel response exposed public max-age=300. The search index and legacy English project HTML are separately cached static assets/documents and are not evidence that current App Router pages are shared-cacheable.

This confirms a clean safety boundary in the observed sample: page HTML is private/no-store, visitor and interaction API responses are no-store, while optimized images and selected static assets use public revalidation/edge caching. It also confirms the Static-First gap: **0 of the 52 App Router document observations were Vercel cache hits**.

### 2.5 Latest audit-branch production browser and build inventory

A subsequent audit workflow (run **51656600732**) produced:
- Performance artifact **17796249416**, generated 2026-12-24T19:59:57Z. The runner source is preview merge commit `baa308fbbddc49029c8987dc80afdaa7919de408` (PR #215 head `ca11356a3b5412ad13c27313ed81ecb77fe73b4b` merged into main `aa7798a8453602d7efbfd8345ecd84e9e160fc97`). The tested origin remains the explicit public production alias, not localhost.
- Accessibility artifact **17797725348**, generated 2026-12-24T19:57:28Z, 104 initial-state axe scans.
- Client bundle inventory artifact **17797570194**, generated 2026-12-24T19:54:58Z, same preview merge source commit.

Production browser results (52 observations; same 26 localized paths × 2 viewports):

| Metric | Median | Minimum | Maximum |
|---|---:|---:|---:|
| Browser elapsed to completed capture | 2,767.5 ms | 2,696 ms | 3,359 ms |
| DOMContentLoaded | 208.8 ms | 114.4 ms | 767.5 ms |
| Load event | 256.1 ms | 175.8 ms | 767.9 ms |
| LCP observer | 276 ms | 164 ms | 620 ms |
| CLS | 0 | 0 | 0.0890 |
| Same-origin transferred bytes | 275,184.5 | 228,729 | 1,216,974 |
| JavaScript transferred bytes | 160,139 | 141,467 | 192,045 |
| CSS transferred bytes | 83,739 | 81,364 | 95,794 |

All 52 route/viewport observations returned HTTP 200 with no recorded navigation errors or horizontal overflow. Browser `responseStart` is not treated as pure server TTFB. This remains a single-run browser lab sample with HTTP cache disabled and bounded LCP observation; INP, CrUX, repeated cold/warm distributions and server/Neon query timings remain unavailable.

The matching axe artifact contains 104 scans (26 route paths × 2 themes × 2 viewports across the localized route set); all returned HTTP 200, no scan errors, and zero critical/serious/moderate/minor violation instances. This is initial-state automated evidence only, not a WCAG 2.2 AA conformance claim.

The build bundle inventory reports 54 JavaScript chunk files totaling 1,293,411 bytes across 36 route entries. Largest individual chunks include framework (182,717 bytes), chunk 1255 (174,134 bytes), chunk 4bd1b696 (173,020 bytes), main (137,677 bytes), and Labs page (137,187 bytes). These are emitted chunk file sizes, not the sum transferred for one route; the browser's median JS transfer was 160,139 bytes. The inventory is a candidate build observation, not evidence that all chunks load on every route.

### 2.6 Corrected automated sitemap probe and expanded header sample

The corrected `APIResponse.headers()` probe was exercised in workflow run **51656600732** / performance artifact **17796249416**. It successfully read `/public-sitemap.xml`: HTTP 200, `Cache-Control: public, max-age=300`, `Age: 122`, `x-vercel-cache: HIT`, XML content type. This supersedes the failed probe noted in the earlier capture.

The newer run recorded **284 response-header observations** across the same 52 production page/viewport visits:

| Resource class | Count | Status distribution | Cache evidence |
|---|---:|---|---|
| HTML documents | 52 | 52 × HTTP 200 | 52 × private/no-store; 52 × Vercel MISS |
| API fetches | 121 | 19 × 200, 54 × 201, 48 × 202 | 121 × no-store; 121 × Vercel MISS |
| Optimized images | 110 | 107 × 200, 3 × 308 | 110 × public max-age=0/must-revalidate; 107 × Vercel HIT; 3 redirects did not expose x-vercel-cache |
| Sitemap probe | 1 | 1 × HTTP 200 | public max-age=300; Vercel HIT; Age 122 |

This is stronger coverage of the document/API/image classes and a verified sitemap probe, but it still does not inventory every CSS, JavaScript, font, static media, third-party resource or service-worker cache path. It is not a repeated cold/warm experiment.

### 2.7 Current build rendering classification

The production build from PR #215 preview merge candidate a7e1324e0a2fc628e398a49b339d078cd725ee6c (workflow run 51658180922; acceptance artifact 17798395289) reports 30 App Router entries: 5 SSG dynamic-segment patterns and 25 request-time dynamic patterns. The SSG patterns are certificate details, credential details, English project details, organization details and project details. The remaining 25 include the home page, all major listing pages, diary/post routes, API catch-all, language route and dynamic sitemap. This is candidate-build evidence, not a production deployment or a complete root-cause trace.

### 2.8 Production SEO and PWA endpoint probes

Read-only Vercel fetches verified `robots.txt` HTTP 200 (disallows /admin and /api; advertises both sitemaps), `sitemap.xml` HTTP 200 with 113 loc entries and 240 hreflang links (80 ar/en/x-default each; public revalidation and Vercel HIT), `public-sitemap.xml` HTTP 200 with 19 loc entries (public max-age=300 and HIT), `manifest.json` HTTP 200 and linked by homepage HTML, and `sw.js` HTTP 200 (public revalidation and HIT). Homepage canonical/hreflang and Arabic lang/dir were verified; sampled English routes reported LTR/English. The service worker script uses network-first navigation and stale-while-revalidate for static assets/search index. These are endpoint probes only; browser SW control state, SW-on/off behavior, and every route's canonical/hreflang remain unverified.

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

### 2.15 Production evidence still missing

| Metric / evidence | Result | Evidence state |
|---|---|---|
| Production deployment ID, READY state, alias and deployed SHA | Verified | Vercel deployment read and alias list |
| Production route status / initial browser state | 52/52 HTTP 200 | Playwright artifact 17795981363 |
| Production LCP / CLS browser lab sample | Captured | 52 observations; one pass only |
| Production axe initial-state scan | 104 scans, zero reported violations | Artifact 17796096550 |
| INP / CrUX field data | Not measured | No representative interaction/field dataset |
| Current-deployment same-origin response headers | 1,377 samples; 52 HTML + 114 API + 328 CSS + 780 JS + 102 images + 1 sitemap probe | See section 2.14; no font/media resources were requested in sample |
| DNS/TLS/connect/request waterfall | Not measured | Script records responseStart but not phase breakdown |
| Cache-Control / Vary / Age / CDN cache hit | Partially measured | 253 response samples in the earlier capture plus independent sitemap/static probes; newer browser run also verifies the sitemap probe; see section 2.4 |
| Service worker on/off comparison | Not measured | Capture does not report SW state |
| Production HTML/RSC/API payload inventory | Partial | Resource transfer totals only; no response-body capture |
| Diary query-plan sample | 0.624 ms list / 0.050 ms detail (single 2026-12-21 observation) | Historical read-only Neon audit; not current load telemetry |
| Production-wide Neon query count/duration | Not measured | No current authorized request-level query telemetry |
| Repeated cold/warm samples and p75/p95 confidence | Not measured | One CI pass per route/viewport |
| Interactive-state accessibility and manual WCAG review | Not measured | Initial-state axe only |

The strategy targets (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at the 75th percentile) remain acceptance targets. The observed single-pass browser LCP/CLS values are below those numerical thresholds in this capture, but they must not be represented as field Core Web Vitals or a stable p75 result.

## 3. Source-level critical-path observations

### 3.1 Root layout locale dependency

`app/layout.tsx` imports `cookies` from `next/headers` and awaits `cookies()` in `RootLayout`. This controls `html lang`, `dir`, shared header locale, and structured data. Because this is the root layout, the request-specific locale dependency is inherited by all App Router descendants. This is a strong static-generation constraint; its actual TTFB contribution is **not measured**.

### 3.2 Home route

`app/page.tsx` reads `portfolio-locale` in `generateMetadata()` and the route. It imports local project/credential/skills data. It renders `HomeDiarySections` separately and imports other editorial/organization/institution sections. The exact request waterfall and whether any nested component issues a blocking DB/API call remain unmeasured/untraced.

### 3.3 Diary and article routes

- Diary archive explicitly sets `dynamic = "force-dynamic"` and awaits `getDailyPosts(50)`.
- Posts archive explicitly sets `force-dynamic` and awaits `getPublishedArticles(locale,50)`.
- Post detail explicitly sets `force-dynamic`; it reads the published article for metadata and page output. React `cache()` deduplicates within the render context, but is not a persistent cache.
- Sitemap explicitly sets `force-dynamic`, declares `revalidate = 300`, and queries article and diary rows.

These establish request-time DB dependencies in source, not the latency they contribute in production.

### 3.4 PostgreSQL runtime

`lib/mghal-api-runtime.mjs` initializes a shared per-warm-instance `pg.Pool` with `max: 2`, `idleTimeoutMillis: 10000`, `connectionTimeoutMillis: 5000`, TLS certificate validation, and a module/global pool key. Cold function starts and pool connection setup are plausible contributors to tail latency, but this audit did not measure their frequency or duration.

### 3.5 Loading fallback

`app/loading.tsx` renders a full-height spinner and fixed light background. It can make a pending route look blank and does not currently adapt its fallback styling to dark mode. This is a user-perceived loading-state issue; changing it alone does not reduce TTFB, DB time, or page render time.

## 4. Existing prior measurements — context only

The repository contains historical performance/query documents. In particular, `docs/PUBLIC_DATABASE_QUERY_PLAN_AUDIT.md` records a 2026-12-21 read-only diary query-plan observation: 19 diary rows, one observed 0.624 ms feed SELECT and 0.050 ms detail SELECT. The same document explicitly warns this is a single small-data lab observation, not a stable benchmark. It is **not** a page-level production measurement and is not used as one here.

## 5. Required repeatable capture protocol

For the next comparable capture, use the same production SHA and browser/device profile, and add:

1. Record deployment URL, Vercel deployment ID, production READY status, alias, and exact source SHA.
2. Use a clean browser context with service workers disabled for the network baseline; repeat with service worker enabled as a separate scenario.
3. For each representative route (home, about, projects index/detail, credentials, research, photos, diaries index/detail, posts index/detail, contact), capture at least 5 cold navigations and 5 warm navigations.
4. Repeat Arabic and English route states, dark and light themes, mobile and desktop viewports. Preserve the same device/network profile for before/after comparison.
5. Capture navigation timing (DNS, connect, TLS, requestStart, responseStart/TTFB, DOMContentLoaded, load), paint entries (FCP), LCP, CLS and INP interaction entries; note that INP requires representative interactions and field INP requires sufficient real-user data.
6. Save request/response URL, method, status, resource type, transfer size, encoded/decoded body size, cache headers, and initiator chain.
7. Capture server-side trace/query timings only from authorized, non-invasive existing logs; never enable verbose production SQL logging or alter production secrets as part of this audit.
8. Separate CDN/cache hit/miss, server render duration, database connect time, query time, and browser rendering. Do not attribute a delay to Neon without evidence.
9. Report median and p75/p95 with sample count, not one cherry-picked request.

## 6. Phase 0 performance conclusion

Production deployment identity, a 52-case live production browser baseline, and a 104-case live production initial-state axe baseline are now evidenced. The route/data inventory remains partial, and cache headers, browser network waterfalls, INP/CrUX, server/Neon timings, repeated cold/warm samples, service-worker behavior and manual interactive accessibility remain unverified. The source proves request-time data dependencies and dynamic rendering on selected routes, but does not prove that database queries account for observed visitor delay. **Phase 0 remains open.**
