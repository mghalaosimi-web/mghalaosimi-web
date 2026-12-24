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
- Cache-Control/Vary/Age/CDN hit headers, full browser waterfalls, INP/CrUX, service-worker-on comparison, server/Neon query telemetry and repeated cold/warm samples remain unmeasured.
