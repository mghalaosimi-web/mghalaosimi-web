# Public Static-First Phase Status

> **HISTORICAL SNAPSHOT (2026-12-24):** Retained for baseline audit evidence. PR #215 (Phase 0 audit), PR #216 (invalidation contract), PR #219 (`lib/public-data/articles.server.ts`), and PR #221 (Labs CLS fix) have since merged into `main` (`ffef37e7`), and PR #214 is no longer open. Current authoritative Static-First status is tracked in [`docs/engineering/AUTONOMOUS_COMPLETION_MASTER_REGISTER.md`](engineering/AUTONOMOUS_COMPLETION_MASTER_REGISTER.md).

Snapshot: 2026-12-24 UTC  
Repository: `mghalaosimi-web/mghalaosimi-web`  
Current audit branch: `audit/static-first-phase-0-2026-12-24`  
Current branch HEAD at snapshot: `ca11356a3b5412ad13c27313ed81ecb77fe73b4b`  
Production alias: https://mghalaosimi-web.vercel.app  
Production deployment inspected: `dpl_CHr8MSn91zB11qAGEeFDAshppTxh`  
Production application SHA: `aa7798a8453602d7efbfd8345ecd84e9e160fc97`

| Phase | Status | Evidence / exit blocker |
|---|---|---|
| 0 — Architecture audit | IN PROGRESS; not exit-approved | Route/data matrix, architecture map, Playwright production route sample (26 localized routes × 2 viewports; 52/52 HTTP 200), axe initial-state sample (104 scans, zero reported violations), and partial cache-header sample exist. Remaining: full transitive tracing, complete resource waterfalls/headers, repeated cold/warm cache tests, interactive/manual accessibility, service-worker comparison, query timing evidence. |
| 1 — Static shell | NOT STARTED / gated | Root layout reads `portfolio-locale` using `cookies()`; middleware rewrites most `/en/*` paths and sets locale cookie. No final architecture change should be merged until Phase 0 establishes safe locale/rendering boundaries. |
| 2 — Shared public data cache | PARTIALLY IMPLEMENTED ON MAIN; production verification pending | PR #219 added bounded five-minute article/diary read models; PR #220 added a seven-resource CDN GET allow-list. Production cache HIT/MISS, privacy isolation and lifecycle behavior remain unverified. |
| 3 — Publish invalidation | CONTRACT ONLY / operational integration blocked | PR #216 merged the event contract and deterministic fixtures only. No authenticated sender/receiver or end-to-end invalidation is proven. Admin Worker and its secrets remain out of scope. |
| 4 — API/data performance | EVIDENCE GATHERING | Production API observations are no-store. No authorized Neon query telemetry or schema/index changes were performed. Optimization claims are not established. |
| 5 — Verification and rollout | NOT STARTED | No Static-First release deployed. PR #216 contract/test-only merge automatically promoted deployment dpl_J6pEMmi6qutnrkfPPLDSGrC6ZmJR; post-deploy smoke passed for /, /en, /public-sitemap.xml and /api/public/articles. Full matrix on the new SHA remains pending. |

## Current production evidence

- 52/52 observed App Router HTML documents returned `private, no-cache, no-store, max-age=0, must-revalidate` and Vercel MISS.
- 119/119 observed API fetch responses were `no-store`.
- 81 optimized-image responses: 78 HTTP 200 Vercel HIT and 3 HTTP 308 redirects; observed policy was public revalidation.
- Independent read-only HTTP fetches: `/public-sitemap.xml` 200, `public, max-age=300`, Vercel HIT; `/assets/search-index.json` and a legacy project HTML asset also HIT.
- These samples do not prove every resource class or stable cold/warm cache performance.

See `PUBLIC_STATIC_FIRST_PERFORMANCE_BASELINE_2026-12-24.md`, `PUBLIC_STATIC_FIRST_ROUTE_DATA_MATRIX.md`, and `PUBLIC_STATIC_FIRST_PHASE_0_ARCHITECTURE.md` for methodology and limitations.

## Additional current evidence (workflow run 51656600732)

- Performance artifact 17796249416: 52/52 HTTP 200, no recorded navigation errors/horizontal overflow; LCP median 276 ms / max 620 ms; CLS median 0 / max 0.0890; median same-origin transfer 275,184.5 bytes, median JS 160,139 bytes, median CSS 83,739 bytes.
- Accessibility artifact 17797725348: 104 initial-state scans, zero reported violation instances.
- Bundle artifact 17797570194: 54 chunks / 1,293,411 bytes across 36 route entries. This is build inventory, not per-route transferred bytes.
- These artifacts were generated from preview merge commit baa308fbbddc49029c8987dc80afdaa7919de408 (PR #215 head ca11356a3b5412ad13c27313ed81ecb77fe73b4b + main aa7798a8453602d7efbfd8345ecd84e9e160fc97), while browser origin was the public production alias.

## SEO and PWA evidence

Production endpoint probes: robots.txt 200; sitemap.xml 200 with 113 locs and 240 hreflang links (80 ar/en/x-default each); public-sitemap.xml 200 with 19 locs; manifest.json 200 and referenced by homepage; sw.js 200, cache mghal-pwa-v7, network-first navigation. Homepage canonical and ar/en/x-default alternates were verified; sampled English routes reported lang=en / dir=ltr. Full route metadata and service-worker-controlled behavior remain open.

## Build rendering evidence

The Next.js 15.5.29 acceptance build (workflow run 51658180922 / artifact 17798395289) reports 30 App Router route patterns: 5 SSG patterns (certificate, credential, English project, organization and project details) and 25 dynamic patterns. This is a candidate build of the current source, not evidence of a new production release. The full route table and caveats are in PUBLIC_STATIC_FIRST_ROUTE_DATA_MATRIX.md.

## Responsive acceptance evidence

Quality workflow run 51656600732 completed successfully and recorded 280 public route screenshots plus 20 Labs modal screenshots across 14 routes × 2 locales × 2 themes × 5 viewports. Screenshot artifact 17797771901 (299,411,931 bytes). Separate public acceptance artifacts: About V2 17798076154, Organizations 17798555283, Certificates 17798351223 and Diaries 17796909170. These do not close manual screen-reader/keyboard/zoom and full transitive route/data tracing.

## Homepage-linked asset header evidence

Read-only fetches of the homepage's 7 stylesheets and 12 directly linked JavaScript chunks returned 19/19 HTTP 200. Five hashed Next CSS files and twelve hashed JS chunks use public one-year immutable caching; 18 were Vercel HIT and one polyfills chunk was MISS. Two project CSS files use public revalidation and both were HIT. No font-file URLs were found in these seven CSS bodies. This does not cover lazy route chunks, all fonts, media or third-party assets.

## Current production deployment after PR #216 merge

Vercel automatically created and promoted a production deployment when PR #216 merged:
- Deployment ID: `dpl_J6pEMmi6qutnrkfPPLDSGrC6ZmJR`
- State: READY; target: production
- Public alias: `https://mghalaosimi-web.vercel.app`
- Deployment SHA: `af1e7fb2ab047c577ebb9ab181ba2a28639cfb2b`
- Commit contents: PR #216 contract/test foundation and documentation; no public application runtime code, cache implementation, or rendering behavior changed in that merge.
- Read-only post-deploy smoke: `/` 200 with `lang=ar/dir=rtl`; `/en` 200 with `lang=en/dir=ltr`; `/public-sitemap.xml` 200 with public max-age=300 (Vercel reported STALE on this sample); `/api/public/articles` 200 with `Cache-Control: no-store`.

This is an automatic documentation/contract-only main deployment, **not** the Static-First release. The full production route/performance/accessibility matrix has not yet been repeated against this new deployment SHA. The earlier full baseline was captured against deployment `dpl_CHr8MSn91zB11qAGEeFDAshppTxh` / SHA `aa7798a8453602d7efbfd8345ecd84e9e160fc97`; application source was unchanged by PR #216, but the post-deploy full rerun remains outstanding.

## Current-deployment expanded header evidence

Workflow run 51660240303 / artifact 17798494323 captured 1,377 same-origin response headers across 52 production route/viewport visits after PR #216's automatic production deployment: 52 HTML (all private/no-store + MISS), 114 API (all no-store + MISS), 328 CSS (all HIT), 780 JS (all HIT), 102 images (99 HIT, 3 redirects), and one sitemap probe (public max-age=300, HIT). No font/media resources were requested. All 52 routes returned HTTP 200 without browser errors or horizontal overflow. LCP median 368 ms / max 1,012 ms; CLS median 0 / max 0.089; transfer median 275,185 bytes. This is a one-run lab sample, not field CWV.

## Current PR state

- #214 — open, draft; public data cache design.
- #215 — open, draft; Phase 0 audit. Latest known head: `ca11356a3b5412ad13c27313ed81ecb77fe73b4b`.
- #216 — MERGED (2026-12-24), merge commit af1e7fb2ab047c577ebb9ab181ba2a28639cfb2b; contract and deterministic envelope fixtures only. Operational sender/receiver invalidation remains blocked.

At snapshot, GitHub Actions quality checks were still running for several closely spaced audit commits. Do not interpret an in-progress run as a pass. No PR is approved for merge by this status document.


## Execution reconciliation — 2026-12-25

The original 2026-12-24 snapshot above is retained as historical evidence. Current repository and release state:

- Current main: `1370aa132fee04ae4dd49ae3b8ab23e1eb9c9d7c`.
- Latest production deployment in Vercel history: `dpl_2yo8hosUnHarbeFpBFPpcndJFaRq`, READY at `e266e94f876e0dcf488870099f719eff496bba2f`. No production deployment was found for current main SHA `1370aa1`; main and production are not yet aligned.
- PR #219 merged bounded shared article/diary read models with 300-second revalidation; PR #220 merged an exact seven-resource public catalog GET CDN allow-list with `s-maxage=300`. Phase 2 is therefore **PARTIALLY IMPLEMENTED ON MAIN**, not design-only. Production cache behavior, isolation and lifecycle verification remain pending.
- PR #216 remains a contract/fixture foundation only: no authenticated operational publisher sender/receiver, replay store or end-to-end invalidation is established. Phase 3 remains **CONTRACT ONLY**.
- PR #223 merged local organization logo assets. Its exact-head quality run succeeded; main post-merge validation remains in progress.
- Phase 0 remains **IN PROGRESS / NOT EXIT-APPROVED**. Phase 1 remains gated; Phase 4 is evidence gathering; Phase 5 has not started.
- Main post-merge workflow runs `51681127469` and `51682145821` were still in progress at the latest inspection. Do not infer a pass from pending runs.
