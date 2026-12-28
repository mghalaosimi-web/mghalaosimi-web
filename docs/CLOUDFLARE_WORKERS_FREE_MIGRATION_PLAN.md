# M.GH.AL — Cloudflare Workers Free Preview Migration Plan

**Date:** 2026-12-28  
**Repository:** mghalaosimi-web/mghalaosimi-web  
**Base:** main @ 76f0719f4281e4ebc97dcc442376d1d6dd7b35be  
**Branch:** feat/cloudflare-workers-free-preview-2026-12-28  
**Status:** Architecture assessment and preview plan only. No deployment or production changes.

## 1. Decision

The candidate target is **Cloudflare Workers Free running the existing Next.js application through the OpenNext Cloudflare adapter**, with an isolated preview before any release decision.

Do not use Firebase Hosting Spark as the primary host for the current complete app. It is static hosting; the current application still has request-time routes and server-side data access. Do not use Cloud Run or Firebase App Hosting because the owner requires no billing account, no card, and no paid-plan activation.

Cloudflare's current OpenNext guide documents App Router, Route Handlers, RSC, SSG, SSR, ISR, Middleware and streaming support. For an existing Next.js app, OpenNext is the documented maintenance route. Cloudflare currently recommends vinext for new apps; do not migrate this established repository to vinext without a separate compatibility comparison.

This plan does not claim a successful build or deployment on Workers.

## 2. Current mainline is newer than the earlier public-experience branch

The active public-experience branch previously inspected is not the current mainline. Its HEAD is 86 commits ahead of that branch, while the branch is also 438 commits ahead of main; do not use that stale branch as the migration base.

This work is based on main at 76f0719f4281e4ebc97dcc442376d1d6dd7b35be (2026-12-28). The earlier PR #246 was closed without merge because it targeted the stale branch; this new branch is based directly on current main.

## 3. Current architecture already contains Static-First work

The current mainline has a Static-First strategy and a server-only public data layer:

- docs/PUBLIC_STATIC_FIRST_ARCHITECTURE_STRATEGY.md
- docs/PUBLIC_STATIC_FIRST_PHASE_0_ARCHITECTURE.md
- docs/PUBLIC_STATIC_FIRST_ROUTE_DATA_MATRIX.md
- docs/PUBLIC_DATA_ACCESS_LAYER_DESIGN.md
- lib/public-data/articles.server.ts
- lib/public-data/catalog.server.ts
- lib/public-data/records.server.ts
- lib/public-data/timeline.server.ts
- lib/public-data/cv.server.ts
- lib/public-data/sitemap.server.ts
- lib/public-data/policies.ts

The public data layer wraps selected published content reads in Next.js unstable_cache with bounded five-minute revalidation and explicit tags. This is useful for a Cloudflare SSR/ISR runtime, but it does not make the app a static export, and it does not remove its database dependency.

The current static-first records explicitly state that:
- Phase 0 remains open until full route/data tracing and further verification are complete.
- Phase 2 has partial implementation on main, with production cache/isolation verification still open.
- The authenticated publish invalidation sender/receiver is not operationally proven.
- Most App Router HTML was observed as private/no-store in the recorded production sample.
- The Next.js 15.5.29 candidate build recorded a mix of SSG and request-time dynamic route patterns.

Do not duplicate or replace these existing strategy documents. Cloudflare migration must consume their current contracts and preserve their open gates.

## 4. Current technical constraints

Verified on current main:

| Component | Current state | Migration implication |
|---|---|---|
| Next.js | 15.5.29 | Use an adapter version whose peer dependency explicitly supports this version |
| React | 19.1.2 | Keep versions unchanged during the first adapter proof |
| PostgreSQL driver | pg ^8.23.1 | Worker compatibility must be demonstrated, not assumed |
| API route | app/api/[...path]/route.ts | Currently runs the shared API handler in Node.js; do not silently move its ownership |
| Data access | lib/public-data modules call strict helpers in lib/mghal-api-runtime.mjs | Cached public reads still reach PostgreSQL from the Next.js server runtime |
| Database | Neon PostgreSQL | Remains the only application database; no schema or credential changes |
| Middleware / locale | Cookie-based locale and routing behavior | Must preserve Arabic/English behavior and cache isolation |
| Cloudflare app config | No Wrangler/OpenNext app deployment config exists on current main | A new preview-only configuration is required |
| Admin | Separate mghal-admin Worker | Explicitly out of scope and must remain untouched |
| API Worker | Existing mghal-api Worker | Explicitly out of scope and must remain untouched |

## 5. Preserve API independence

The current Next.js catch-all API route imports handleMghalApiRequest from the Node/PostgreSQL runtime. If the full Next.js app is deployed to a Worker unchanged, that API handler will execute in the new Worker too. This would blur the existing API boundary.

The safe candidate is to keep the existing API service as the upstream owner and route /api/* requests from the Cloudflare public host to the existing Vercel API origin through a fixed HTTPS proxy. The API implementation, authentication, RBAC, CORS/CSRF, validation, writes, and Neon operations remain in the existing API service.

A guarded proxy implementation must:
- Use a fixed configured HTTPS origin; never accept an upstream host from the request.
- Preserve method, path, query string, body, relevant headers, status and cache-control.
- Keep private/admin/auth/write endpoints no-store.
- Preserve the existing exact-origin CORS and CSRF checks; do not weaken them to make the proxy work.
- Avoid redirect loops by ensuring the upstream is the existing Vercel origin, not the Cloudflare public host.
- Have contract tests for all supported methods and representative endpoint families.

The server-side public read model is a separate concern. It currently calls the PostgreSQL helper directly. For the first Cloudflare compatibility preview, do not change this data layer or Neon schema. Test whether the existing pg driver and read model can operate safely in Workers without Hyperdrive. If it cannot, stop and design a separately approved API-backed read model rather than introducing Hyperdrive or another database.

## 6. Neon / pg compatibility gate

Cloudflare documents outbound TCP sockets and direct PostgreSQL connectivity with node-postgres. Hyperdrive is recommended for pooling and latency, but it is not the only documented method. Hyperdrive is excluded by the no-new-resource requirement.

The actual repository still needs a preview proof because:
- Cloudflare lists some Node TLS support as partial.
- pg pool lifecycle and socket reuse differ from a conventional Node server.
- Direct database connection behavior must be measured under Workers isolates and concurrency.
- A public Worker must never expose DATABASE_URL or database credentials to the client bundle, logs, build artifacts, or Git.

**Gate:** no release unless a preview proves TLS verification, read-only queries, connection cleanup/reuse, bounded concurrency, error handling, and no cross-request data leakage. If the proof fails, do not work around it with Hyperdrive; stop and present alternatives.

## 7. Preview-only implementation sequence

### Step A — Reconcile existing Static-First work

- Read the current master register and latest Static-First execution report.
- Confirm which Phase 0/1/2 tasks are closed and which remain open on current main.
- Inventory all server-only data helpers and their consumers.
- Preserve the existing five-minute cache policies and all current visibility predicates.
- Do not claim publish invalidation works until an authenticated sender and receiver are proven end to end.

### Step B — Add isolated adapter configuration

- Add only the OpenNext Cloudflare adapter and Wrangler as development tooling.
- Pin versions compatible with Next.js 15.5.29; do not upgrade Next.js/React as part of the adapter setup.
- Add a dedicated preview build and local Worker preview command.
- Keep the existing Next.js build and Vercel scripts unchanged.
- Keep deployment manual and disabled by default; do not add push-to-production automation.
- No Cloudflare production resource creation or deploy in this step.

### Step C — Runtime and data-path proof

- Build the app through OpenNext.
- Run the generated Worker locally with the Workers runtime.
- Exercise representative SSR, SSG, ISR, middleware, cookie, locale, route-handler, streaming, image, sitemap, and not-found behavior.
- Prove pg/Neon read-only access in preview without Hyperdrive.
- Prove /api proxy behavior against the existing API origin using non-mutating health/public reads first.
- Keep admin, private APIs, and write paths disabled in preview until their security contract has separate tests.

### Step D — Playwright acceptance

- Arabic and English, RTL/LTR, dark/light.
- 320, 375, 768, 1024 and 1440 px.
- All routes and dynamic slug families.
- Cookies, language switching, canonical/alternate links, redirects, robots, sitemap.
- API GET/HEAD/OPTIONS and then controlled non-production mutation tests only.
- Security headers, CORS, CSRF, RBAC, no-store, public cache keys, and cache invalidation.
- LCP, INP, CLS, TTFB, CPU time, request count, transfer size and Worker errors.
- Quota behavior and rollback.

### Step E — Explicit release approval

Only after all evidence passes, present:
- Exact Worker name and preview hostname.
- Confirmed Free-plan request/CPU limits.
- Expected monthly/daily request estimate.
- Neon connectivity result and latency.
- API upstream and security evidence.
- Rollback and DNS plan.

No production deployment, DNS change, Vercel modification, Worker admin/API modification, or billing activation is authorized by this plan.

## 8. Non-negotiable boundaries

- Cloudflare Free only: no paid plan, card, billing account, or new paid resource.
- No Firebase Blaze, Cloud Run, App Hosting, or Google Cloud billing.
- No new D1, Hyperdrive, R2, KV, Durable Objects, or database.
- No change to mghal-admin or mghal-api Workers.
- No Vercel deployment, deletion, promotion, environment change, or config change.
- No Neon schema/data/credentials/migration changes.
- No DNS, custom domain, GSC, canonical URL, or sitemap submission changes.
- No secrets in source, build artifacts, logs, or browser code.
- No merge or production deployment without a separate explicit approval.
- Google Drive is deferred to the final phase and is not part of this migration work.

## 9. Official references

- OpenNext Cloudflare adapter: https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- Cloudflare Next.js guidance: https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- Node.js compatibility: https://developers.cloudflare.com/workers/runtime-apis/nodejs/
- TCP sockets: https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/
- Database connectivity: https://developers.cloudflare.com/workers/databases/connecting-to-databases/
- Firebase Hosting quotas: https://firebase.google.com/docs/hosting/usage-quotas-pricing

## 10. Conclusion

**Candidate runtime:** Cloudflare Workers Free + OpenNext.  
**Static export:** not suitable for the complete current application.  
**Static-First work:** already exists on main and must be continued, not duplicated.  
**API:** remains an independent upstream service; Cloudflare proxy only.  
**Neon:** unchanged; direct pg compatibility is a preview gate.  
**Current production:** unchanged.
