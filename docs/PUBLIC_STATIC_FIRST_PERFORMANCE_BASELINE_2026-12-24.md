# Static-First Phase 0 — Performance Baseline

**Date:** 2026-12-24  
**Source commit:** `aa7798a8453602d7efbfd8345ecd84e9e160fc97`  
**Production URL:** https://mghalaosimi-web.vercel.app  
**Status:** SOURCE BASELINE CAPTURED; LIVE RUM/LAB BASELINE NOT CAPTURED

## 1. Production and deployment identity

- GitHub `main` currently resolves to `aa7798a8453602d7efbfd8345ecd84e9e160fc97`.
- The public URL is known from repository metadata and site configuration.
- The production site could not be opened by the available web inspection service in this run (request returned an internal access error for the URL). No authenticated Vercel deployment API/CLI or browser session was available in this execution context.
- Consequently, **the current production deployment ID, READY state, alias assignment, production commit SHA, and whether production serves this current main commit are unverified**. Historical deployment observations must not be substituted for a current check.

## 2. Browser performance metrics

| Metric | Result | Evidence state |
|---|---:|---|
| TTFB | Not measured | No direct HTTP timing/browser trace available |
| FCP | Not measured | No Playwright/browser performance observer run |
| LCP | Not measured | No Playwright/browser performance observer run |
| INP | Not measured | Requires real interaction and/or field data; not measured |
| CLS | Not measured | No browser trace/PerformanceObserver run |
| DNS/TLS/connect/request waterfall | Not measured | No browser network log |
| HTML/RSC/API payload sizes | Not measured | No browser response-body/network capture |
| Neon query duration/count on production page view | Not measured | No safe production tracing/log export available |
| Cold vs warm cache hit ratio | Not measured | No repeatable browser session and response headers |
| CDN/Vercel cache headers | Not measured | Live response could not be retrieved |

No numeric performance values are asserted in this report. The target values in the strategy (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 at the 75th percentile) are acceptance targets, not measurements.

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

When a supported browser/Playwright runtime and production response access are available:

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

A credible production performance baseline has **not** been established. The source proves request-time data dependencies and dynamic rendering on selected routes, but it does not prove that database queries account for the observed visitor delay. Phase 0 remains open until live browser measurements, deployment identity and route-level dependency tracing are collected.
