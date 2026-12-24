# Public Static-First Execution Report

Snapshot: 2026-12-24 UTC  
Status: **INCOMPLETE — Phase 0 evidence gathering only; implementation phases are not closed.**

## 1. Initial/current repository state

Repository: `mghalaosimi-web/mghalaosimi-web`.  
Default branch main observed at `aa7798a8453602d7efbfd8345ecd84e9e160fc97`.  
Audit branch `audit/static-first-phase-0-2026-12-24` observed at `ca11356a3b5412ad13c27313ed81ecb77fe73b4b`.

PRs at snapshot:
- [#214 — Public Data Cache Design](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/214): open, draft.
- [#215 — Static-First Phase 0 Audit](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/215): open, draft.
- [#216 — Publish Invalidation Contract](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/216): open, draft.

No PR was merged. No Static-First release was deployed. PR #216's contract/test-only merge triggered an automatic production deployment; see section 10.

## 2. Actual work completed

- Inspected production deployment identity and public alias read-only.
- Captured production route responses: 26 localized route paths × 2 viewports; 52/52 HTTP 200, no recorded browser errors, no horizontal overflow.
- Inspected production axe artifact: 104 initial-state scans over route, locale, theme and viewport combinations; zero reported violation instances. This does not replace manual WCAG review.
- Captured partial production cache headers: 52 HTML document responses, 121 API fetch responses and 110 optimized image responses in the newer capture.
- Corrected the Playwright sitemap probe to use the APIResponse `headers()` API and added a source-contract assertion.
- Updated the route matrix, architecture evidence and performance baseline with production observations and explicit limitations.

## 3. Production observations

- App Router HTML sample: 52/52 private/no-store and Vercel MISS.
- API sample: 119/119 no-store.
- Optimized images: 78/81 Vercel HIT; 3 responses were redirects.
- Direct read-only request to `/public-sitemap.xml`: HTTP 200, `public, max-age=300`, Vercel HIT.
- These observations do not demonstrate Static-First HTML caching or a complete resource inventory.

## 4. Outstanding Phase 0 gates

- Full transitive route/component/data tracing.
- Full CSS/JS/font/static-media response headers and waterfall.
- Repeated cold/warm cache measurements.
- Service-worker enabled/disabled comparison.
- Representative interaction INP; CrUX availability determination.
- Manual keyboard, focus, screen-reader, zoom/reflow, form, menu/dialog and error-state accessibility.
- Safe existing Neon/server query timing evidence.
- Final security and shared-cache data classification evidence.

## 5. Build rendering classification

The Next.js 15.5.29 production build in workflow run 51658180922 / artifact 17798395289 completed and reported 30 App Router patterns: 5 SSG patterns (certificate detail, credential detail, English project detail, organization detail, project detail) and 25 dynamic patterns. This is a build-candidate observation, not a production deployment; most top-level public routes remain dynamic.

## 6. Additional measured artifacts

Audit workflow run 51656600732 produced performance artifact 17796249416, axe artifact 17797725348, and client bundle inventory artifact 17797570194. The preview merge source was baa308fbbddc49029c8987dc80afdaa7919de408 (PR #215 head ca11356a3b5412ad13c27313ed81ecb77fe73b4b merged into main aa7798a8453602d7efbfd8345ecd84e9e160fc97); the browser origin was the public production alias. The 52 performance observations all returned HTTP 200; LCP median 276 ms / max 620 ms, CLS median 0 / max 0.0890, median same-origin transfer 275,184.5 bytes, JS 160,139 bytes, CSS 83,739 bytes. The 104 initial-state axe scans reported zero violation instances. Bundle inventory: 54 chunks / 1,293,411 bytes / 36 route entries. These are one-run measurements; they do not establish field CWV, INP, manual accessibility or repeated cache performance.

## 7. Responsive acceptance evidence

Quality workflow run 51656600732 completed the targeted bilingual responsive matrix: 280 route screenshots and 20 Labs modal screenshots across 14 routes × 2 locales × 2 themes × 5 viewports (320, 375, 768, 1024 and 1440 widths). Artifact 17797771901. Additional public UI evidence: About V2 artifact 17798076154; Organizations artifact 17798555283; Certificates artifact 17798351223; Diaries artifact 17796909170. The run's job log reports these capture groups passed. This is visual/responsive evidence, not a complete manual WCAG review.

## 8. Existing Neon query-plan evidence

The prior read-only Neon PostgreSQL 17 audit (2026-12-21) measured diary list 0.624 ms for 19 rows and diary detail 0.050 ms for one row. The correlated lifecycle lookup ran 19 times on the list; audit_logs contained zero rows. This is a growth risk, but the source audit does not justify a schema/index change from the small snapshot. No DB schema, index or data changes were performed.

## 9. SEO and PWA evidence

Read-only production probes confirmed robots.txt HTTP 200 (disallow /admin and /api; both sitemap URLs), sitemap.xml HTTP 200 (113 loc URLs, 240 hreflang links: 80 each ar/en/x-default), public-sitemap.xml HTTP 200 (19 loc URLs), manifest.json HTTP 200 and linked from homepage, and sw.js HTTP 200 with mghal-pwa-v7, network-first navigation and stale-while-revalidate static assets. Homepage canonical/hreflang and Arabic lang/dir were verified; sampled English pages were LTR. This does not close complete route metadata or service-worker-on/off verification.

## 10. Homepage-linked asset header evidence

Read-only production fetches of 7 homepage-linked CSS files and 12 JS chunks returned 19/19 HTTP 200; hashed Next CSS/JS used public one-year immutable caching (18 HIT, 1 MISS), while two project CSS files used public revalidation and were HIT. No font URLs were discovered in the sampled CSS. This does not close route-specific lazy assets, full font/media or third-party inventory.

## 11. Current-deployment expanded response-header evidence

Workflow run 51660240303 / artifact 17798494323 (runner merge SHA 706918a93263071f7cd9262f9c4959d75fe0438c; target public production alias after PR #216 deployment) captured 1,377 same-origin response-header samples: 52 HTML private/no-store + MISS, 114 API no-store + MISS, 328 CSS all HIT, 780 JS all HIT, 102 images (99 HIT, 3 redirects), and one sitemap probe public max-age=300 + HIT. No fonts/media were requested. All 52 route/viewport observations returned HTTP 200 without browser errors or horizontal overflow. LCP median 368 ms (max 1,012), CLS median 0 (max 0.089), transfer median 275,185 bytes. These are single-run lab measurements, not field CWV.

## 12. Phase status

Phase 0 remains open. Phases 1–5 have not been accepted as complete. PR #216 is merged as a contract/test foundation; PR #214 is ready for review as design-only; PR #215 remains draft because Phase 0 exit gates are open; PR #218 is open for validator hardening. No shared public data cache or end-to-end invalidation was established. No API/DB optimization claim is made.

## 13. Safety and release

No admin Worker changes, production secret changes, Neon schema/migration/data changes, DNS changes, account permission changes, or new paid resources. PR #216 merge triggered an automatic contract/docs-only production deployment; no Static-First application release, alias rollback, or manual promotion was executed.

## 14. CI

Audit-branch quality runs were in progress at the snapshot, including run IDs `51656363662`, `51656377228`, `51656491926`, `51656513831`, and `51656600732`. A separate Projects Center verification run `51656600784` completed successfully; this is not a substitute for the Static-First quality workflow. Pending runs are not reported as passing.


## 15. Reconciliation update — 2026-12-25

The original report is a historical 2026-12-24 snapshot. The following later changes must be included in any current status decision:

- PR #219 merged the bounded five-minute shared public article/diary read models in `lib/public-data/articles.server.ts`; the source enforces published article predicates and filters archived diary entries. This is not evidence of live cache HITs or completed invalidation.
- PR #220 merged a seven-resource public catalog GET cache allow-list with `s-maxage=300`; no blanket API cache was introduced.
- PR #223 merged local organization logos after exact-head CI succeeded.
- PR #217, #218 and #221 also merged SEO/canonical sitemap correction, publish-event locale/UTC validation and Labs hydration correction.
- Current main SHA is `1370aa132fee04ae4dd49ae3b8ab23e1eb9c9d7c`. Vercel's latest production deployment record is READY at `e266e94f876e0dcf488870099f719eff496bba2f`; no production deployment was found for current main SHA. The merged changes are not confirmed live.
- Main post-merge workflow runs `51681127469` and `51682145821` remained in progress. Phase 0 is still not exit-approved; Phase 1 is gated; Phase 2 is partially implemented on main; Phase 3 remains contract-only; Phase 4 is evidence gathering; Phase 5 is not started.
- No manual deploy, production promotion, admin Worker, DNS, secret, or database/schema/data change was made.
