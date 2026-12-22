# M.GH.AL Public Experience — Performance and Data Delivery Plan

**Status:** Planning only; no performance measurement or cache-policy change performed.  
**Date:** 2026-12-21

## 1. Observed baseline

- Next.js App Router; server route pages and client islands coexist.
- Root layout imports multiple global CSS files and mounts shared client experience components.
- Home imports static project/credential/wallet data plus diary fetching and multiple sections.
- Diaries and Posts use `force-dynamic` and fetch up to 50 entries through `lib/mghal-api-runtime.mjs`.
- Catch-all API route is Node runtime and force-dynamic.
- `SiteExperience` dynamically injects visitor tracking and social engagement scripts after load in production and registers `/sw.js`.
- No real bundle, request, database-query, cache-hit, image-size or Web Vitals measurements were captured.

## 2. Measurement before optimization

Capture a reproducible baseline for Home, Projects, Credentials, Diaries, Posts and representative detail routes:
- build output and route rendering classification;
- JS/CSS transfer and parsed sizes per route;
- request count, waterfall, cache headers and duplicate requests;
- LCP, INP, CLS, TTFB and long tasks on mobile/desktop;
- image dimensions, encoded size and format;
- PDF original/preview size and viewer JS;
- API endpoint latency, response bytes and query count;
- Neon query plans/index usage and connection behavior only through authorized read-only access;
- Vercel function duration/usage and cache metrics where accessible.
Record device, network profile, browser, commit, test URL and timestamp. Never publish synthetic measurements as observed facts.

## 3. Rendering strategy

1. Server Components by default; retain client islands only for real interactivity.
2. Static Generation for content that is build-time stable and does not depend on request cookies, personalization or rapidly changing data.
3. Cached server rendering/ISR only after endpoint freshness, publication workflow and invalidation events are documented.
4. Keep user/private/admin responses out of shared public caches.
5. Dynamic routes remain dynamic until their data dependency is understood; do not remove `force-dynamic` merely to improve a score.
6. Avoid making static pages wait for unrelated dynamic sections. Consider isolating recent posts/diary widgets behind bounded cached or deferred data only after UX and freshness review.

## 4. Cache and revalidation decision procedure

For each data source, document: public/private, owner, change frequency, freshness SLA, publish/update event, invalidation mechanism, locale variation, user variation, cache key, TTL/revalidate window, stale behavior, and fallback.

| Data | Current evidence | Candidate policy | Gate |
|---|---|---|---|
| Project catalog | local `data/projects` import on Home | build-time/static if no runtime dependency | verify data source and generation scripts |
| Credential catalog | local `lib/credentials-data.ts` | build-time/static for public verified records | verify update path and sensitive fields |
| Credly wallet | local module import | static snapshot or bounded refresh | verify sync cadence and API/license terms |
| Research content | page constants + PublishedResearch component | static for editorial constants; inspect dynamic subcomponent | trace imports |
| Diaries | `force-dynamic`, `getDailyPosts(50)` | retain dynamic pending publication invalidation contract | inspect API handler, privacy, publish updates |
| Posts | `force-dynamic`, `getPublishedArticles(locale,50)` | retain dynamic pending freshness and locale cache key | inspect API handler and publication workflow |
| Photos | gallery component | static manifest + image CDN/browser cache candidate | trace source and file metadata |
| API responses | catch-all dynamic dispatch | endpoint-specific, never blanket cache | inspect response headers and auth |

No TTL or revalidation interval is prescribed until the gate is met.

## 5. API and database

- Build endpoint inventory: route, method, handler, auth requirement, public/private classification, source table/module, query count, selected fields, payload size, cache headers, error behavior.
- Detect duplicate fetches across layout/page/components and repeated requests during client navigation.
- Inspect N+1 patterns in handlers and detail pages; batch where relation cardinality warrants it.
- Select only required fields; paginate large collections and cap list payloads.
- Verify indexes and query plans read-only before proposing index/migration work.
- Avoid serial waterfall where independent public data can be fetched concurrently.
- Keep server secrets and database credentials server-only.
- Any schema/index/migration change is outside this project scope and requires a separate approved task.

## 6. Images, PDFs and fonts

- Inventory every referenced asset, dimensions, actual byte size, format, duplicate variants and original-to-derivative mapping.
- Keep originals intact. Generate WebP/AVIF derivatives where supported and beneficial; retain PNG/JPEG where transparency, fidelity, compatibility or source workflow requires.
- Provide explicit width/height or aspect ratio to prevent CLS; use responsive sizes; prioritize only true LCP imagery and lazy-load below-fold assets.
- Do not lazy-load the main hero portrait if it is the measured LCP element.
- Avoid `unoptimized` for remote images unless there is a documented compatibility/security reason.
- For PDF: preserve original file; generate page-one preview separately where useful; defer viewer JS until user opens; provide download and fallback link.
- Inspect local font files, subsets and weights; prefer self-hosted subset fonts and avoid duplicate font loading. No new font package until current font inventory is complete.

## 7. JavaScript and CSS

- Produce route-level bundle analysis before adding/removing libraries.
- Review client component boundaries and shared client shell weight.
- Measure delayed tracking/social scripts; remove or defer only after privacy/analytics requirements are confirmed.
- Audit service-worker cache strategy and versioning; stale HTML/API responses must not be served as static content.
- CSS consolidation is dependency-led: preserve global order and legacy selectors until usage scan and visual diff prove safe.
- Remove duplicate CSS only after confirming no route, legacy HTML, runtime injection or public external document relies on it.

## 8. Performance acceptance targets (future test gates)

Targets are acceptance objectives, not current measurements:
- Core Web Vitals at 75th percentile: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 where sufficient real-user data exists.
- Mobile page should remain readable and navigable on constrained network; avoid blocking optional resources.
- No unbounded list payloads, repeated fetches or obvious N+1 patterns in inspected public endpoints.
- No layout shift from images/fonts/navigation.
- Record before/after results using identical test conditions; do not claim target met without evidence.

## 9. Required artifacts during implementation

Endpoint inventory, cache decision table, image/PDF inventory, route bundle report, before/after Web Vitals report, query-plan evidence (if authorized), and service-worker behavior report. Link each artifact to the task IDs in the task register.
