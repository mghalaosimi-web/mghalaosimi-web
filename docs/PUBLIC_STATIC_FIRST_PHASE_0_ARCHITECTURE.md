# Static-First Phase 0 — Current-State Architecture Map

**Date:** 2026-12-24  
**Source:** `main@aa7798a8453602d7efbfd8345ecd84e9e160fc97`

## 1. Observed current-state flow

```mermaid
flowchart TD
  V[Anonymous visitor] --> CDN[Vercel delivery / CDN]
  CDN --> NX[Next.js App Router]
  NX --> ROOT[Root layout: cookies portfolio-locale]
  ROOT --> PAGE[Public page and Server Components]
  PAGE --> LOCAL[Local TypeScript data / public assets]
  PAGE --> API[Next.js API catch-all]
  PAGE --> DYN[Dynamic route data helpers]
  DYN --> POOL[Per-instance pg Pool]
  API --> HANDLER[Shared backend API handler]
  HANDLER --> POOL
  POOL --> DB[(Neon PostgreSQL)]
  PAGE --> ISLANDS[Client interaction islands]
  ISLANDS --> API
  NX --> SW[Browser service worker: legacy document cache]
  SW --> CACHE[Cache Storage mghal-pwa-v7]
  ADMIN[Separate admin Worker] -. "out of scope; no calls made" .-> DB
```

## 2. Confirmed source observations

- Root locale cookie is read inside `app/layout.tsx`; therefore request-specific locale affects the shared App Router shell.
- Home also reads the locale cookie for metadata and page selection.
- Diaries, posts archive, post detail and sitemap have explicit request-time behavior and call PostgreSQL helpers.
- The API catch-all delegates to the shared backend handler and PostgreSQL adapter.
- The service worker caches a set of legacy static HTML pages and assets; it does not establish cache behavior for all current Next.js routes.
- Admin is a separate system and was not inspected or modified.

## 3. Target architecture (design intent only; not implemented)

```mermaid
flowchart TD
  ADMIN[Separate authorized admin] --> WRITE[Commit canonical content to Neon]
  WRITE --> EVENT[Authenticated, replay-safe invalidation event]
  EVENT --> REVALIDATE[Public Next.js tag/path revalidation]
  REVALIDATE --> READMODEL[Regenerated public read model]
  VISITOR[Visitor] --> EDGE[CDN / prepared HTML or RSC]
  EDGE --> READMODEL
  EDGE --> ISLAND[Small dynamic interaction islands]
  ISLAND --> API[Protected/request-time API]
  API --> LIVE[(Neon only for live/private/interactive data)]
```

## 4. Important caveats

- The target flow is a design diagram, not evidence of implemented caching or invalidation.
- Vercel read-only deployment evidence confirms production deployment dpl_CHr8MSn91zB11qAGEeFDAshppTxh is READY, aliases mghalaosimi-web.vercel.app, and runs app SHA aa7798a8453602d7efbfd8345ecd84e9e160fc97.
- Playwright production artifact 17795981363 (run 51653169374) captured 52 route/viewport observations across 26 Arabic/English URL paths; all returned HTTP 200, no browser errors, and no horizontal overflow. This is a single-pass browser lab sample, not CrUX/field data.
- axe artifact 17796096550 captured 104 initial-state scans across locales, themes and viewports with zero reported violation instances. Manual interactive-state accessibility remains outstanding.
- Production header artifact 17796294252 contains 52 HTML document responses (all private/no-store, Vercel MISS, Age 0), 119 API fetch responses (all no-store), and 81 optimized-image responses (78 HTTP 200 Vercel HIT, 3 HTTP 308 redirects; public max-age=0/must-revalidate).
- Independent Vercel HTTP reads confirmed /public-sitemap.xml returns public max-age=300 with Vercel HIT and Age 49; /assets/search-index.json and a legacy English project HTML page are also Vercel HITs. Current App Router HTML had 0/52 edge cache hits.
- The first automated sitemap probe used APIResponse.allHeaders() and recorded a TypeError. The corrected APIResponse.headers() probe succeeded in run 51656600732 / artifact 17796249416: HTTP 200, public max-age=300, Vercel HIT, Age 122.
- That run recorded 284 header samples: 52/52 HTML private/no-store + MISS, 121/121 API no-store + MISS, 110 optimized images public revalidation (107 HIT; 3 redirects), plus the successful sitemap probe.
- Full browser waterfalls, INP/CrUX, service-worker-on comparison, server/Neon query telemetry, complete static CSS/JS/font header inventory, repeated cold/warm samples, and manual interactive accessibility remain unmeasured.
- middleware.ts rewrites most /en/* paths to unprefixed App Router routes and sets portfolio-locale; root layout then reads that cookie. This is the current shared-shell static-rendering blocker.

## 7. Latest audit workflow evidence

Workflow run 51656600732 produced performance artifact 17796249416, accessibility artifact 17797725348, and bundle inventory artifact 17797570194. The measured origin was the public production alias. The performance sample has 52/52 HTTP 200 route/viewport observations; LCP median 276 ms (max 620 ms), CLS median 0 (max 0.0890). The 104 initial-state axe scans report zero violation instances. The build inventory reports 54 chunks / 1,293,411 bytes across 36 route entries. These remain single-run lab/candidate-build observations, not field Core Web Vitals or manual accessibility certification. Phase 0 remains open.
