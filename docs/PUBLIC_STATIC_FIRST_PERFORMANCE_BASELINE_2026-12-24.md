# Static-First Phase 0 — Performance Baseline

**Date:** 2026-12-24  
**Source commit:** `aa7798a8453602d7efbfd8345ecd84e9e160fc97`  
**Production URL:** https://mghalaosimi-web.vercel.app  
**Status:** SOURCE BASELINE + LOCAL LAB BROWSER BASELINE CAPTURED; PRODUCTION BASELINE NOT CAPTURED

## 1. Production and deployment identity

- GitHub `main` currently resolves to `aa7798a8453602d7efbfd8345ecd84e9e160fc97`.
- The public URL is known from repository metadata and site configuration.
- The production site could not be opened by the available web inspection service in this run (request returned an internal access error for the URL). No authenticated Vercel deployment API/CLI was available in this execution context.
- GitHub Actions run 51646690143 completed successfully for PR #215 and emitted a Playwright browser artifact. The artifact targets http://127.0.0.1:3000, labels its environment local candidate production build, and records source commit 40c99f5d5633acd2c1a383d7e1803fcc75bc9e0c (the PR merge candidate), not the public production host.
- Read-only Vercel deployment inspection subsequently confirmed the current production deployment: ID `dpl_CHr8MSn91zB11qAGEeFDAshppTxh`, state `READY`, ready state `READY`, target `production`, alias `mghalaosimi-web.vercel.app`, and Git commit `aa7798a8453602d7efbfd8345ecd84e9e160fc97` on `main`. The alias list also contains `mghalaosimi-web-git-main-mghalaosimi-webs-projects.vercel.app`. This confirms deployment identity and alias assignment; it does not provide live browser metrics or prove cache behavior.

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

### 2.2 Automated accessibility baseline

The same CI run emitted mghal-public-accessibility-baseline (artifact 17792888436): 104 axe-core scans across localized routes, two themes and two viewports. The artifact reports zero critical, serious, moderate and minor axe violation instances in those initial route states.

This is an automated axe-core WCAG 2.0/2.1/2.2 A/AA rule scan against the local candidate build, not proof of WCAG 2.2 AA conformance. Keyboard-only operation, screen-reader output, zoom/reflow, reduced motion, forms, menus, dialogs and other interactive states still require manual or dedicated journey testing. It is not a production accessibility audit.

### 2.3 Production-only metrics still missing

| Metric / evidence | Result | Evidence state |
|---|---|---|
| Production deployment ID, READY state, alias and deployed SHA | Verified | Vercel read: `dpl_CHr8MSn91zB11qAGEeFDAshppTxh`, `READY`, `mghalaosimi-web.vercel.app`, SHA `aa7798a8453602d7efbfd8345ecd84e9e160fc97` |
| Production TTFB / responseStart | Not measured | No direct production browser trace |
| Production FCP / LCP / CLS | Not measured | Local lab values above are not production values |
| INP / CrUX field data | Not measured | Requires representative interaction and/or sufficient field data |
| Production DNS/TLS/connect/request waterfall | Not measured | No production network trace |
| Production HTML/RSC/API payload sizes | Not measured | No production response-body capture |
| Production Neon query duration/count | Not measured | No authorized production telemetry |
| Production cold/warm cache hit ratio and CDN headers | Not measured | Live response headers unavailable |

The strategy targets (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at the 75th percentile) remain acceptance targets, not demonstrated production results.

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

When production deployment evidence and production browser access are available:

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

Production deployment identity is now verified, and a local candidate-build Playwright baseline plus automated axe baseline exist. A credible production performance/accessibility baseline has **not** been established. The source proves request-time data dependencies and dynamic rendering on selected routes, but it does not prove that database queries account for the observed visitor delay. Phase 0 remains open until live browser measurements, deployment identity and route-level dependency tracing are collected.
