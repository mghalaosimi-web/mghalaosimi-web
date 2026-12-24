# M.GH.AL Public Experience — Execution Progress

**Execution branch:** `feat/public-experience-two-day-plan-2026-12-20`  
**PR:** [#206](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/206) — open, Draft, unmerged  
**Latest code candidate:** `546fcb8e20522632c4456031893afc685b7d5d94`  
**Execution status:** IN_PROGRESS — no release or production deployment.

## Evidence and safety baseline

- Repository identity verified: `mghalaosimi-web/mghalaosimi-web`.
- Target branch exists and is the PR #206 head branch.
- Default branch is `main`; no work was written to `main`.
- PR #206 is open, Draft, mergeable, and unmerged.
- Existing plan and closure documents were read. The closure document explicitly records unresolved evidence gates and does not declare planning closed.
- Package scripts were inspected. `npm run lint` delegates to `mghal-backend`; `npm run build` is a long sequential acceptance chain ending in `next build`.
- Attempted a shallow Git clone of the exact branch for local validation; the execution container could not resolve `github.com` (DNS/network unavailable). Consequently no local checkout, package install, browser runtime, or Playwright execution was possible. Do not treat source inspection as test success.
- Latest commit combined status reports a Vercel check failure whose target URL identifies a build-rate-limit/upgrade notice. This is an external CI/provider constraint, not a verified source-code failure.
- No database, migration, D1, admin/auth, production configuration, asset deletion, PR merge, or production deployment was touched.

## Implemented work

| Task | Priority | State | Files | Change | Verification |
|---|---|---|---|---|---|
| PE-002 — primary-only swipe navigation | P0 | IMPLEMENTED; runtime verification pending | `app/components/SiteHeader.tsx`, `scripts/test-navigation.mjs` | Swipe gestures now use a dedicated six-route primary sequence (Home → About → Skills → Projects → Research → Contact); hidden More destinations cannot unexpectedly enter swipe order. Static navigation test now asserts this invariant. | GitHub Actions quality run #2265 on `8754ea8491633d496115d2d5d9c51f794dde8ecc` passed `npm run test:navigation`, `npm run audit:design`, backend lint, TypeScript and the integrated production build. Browser screenshot review for swipe gesture itself remains pending. |
| PE-041 — visibility-aware navigation acceptance | P1 | VERIFIED | `scripts/capture-about-acceptance.mjs` | Replaced hidden-anchor geometry assertions with visible top-level and opened More menu checks, panel/viewport bounds, clipping and keyboard open/close behavior. | GitHub Actions quality run #2244: About V2 capture step 37 and evidence verification step 38 both PASSED. The test ran in the Arabic and English scenarios and generated the required screenshot set. |
| PE-046 — independent acceptance evidence groups | P1 | IMPLEMENTED; CI verification pending | `.github/workflows/mghal-next-quality.yml` | Independent browser capture groups now continue after one group fails; per-group evidence checks are conditional; artifact uploads run even after capture failures; a final explicit gate fails the workflow if any capture, verification or upload did not succeed. | Workflow source re-fetched and extended with `if: always()` on independent capture stages. The final aggregate gate now includes Chromium installation and the independent admin static bundle as prerequisites, each capture/evidence check, and every artifact upload. Quality run #2277 on `546fcb8e20522632c4456031893afc685b7d5d94` passed the updated workflow, including prerequisites, all independent captures, evidence checks, six uploads and the aggregate gate; fault-injection verification remains pending. |

### Commits created on the requested branch

- `e48aa8d98a2f3857086b5b8d759a506d95468864` — visibility-aware navigation assertion correction.
- `0fecf30255f8135f2ca38022343a288948551838` — dropdown panel bounds and keyboard interaction assertions.
- `db97c5ecd80cf20fd8edbaa6289a56fadefaf288` — measure secondary links against the actual dropdown panel.
- `f3288010aea3dad493210d6dfc0a66a970e661d9` — record PE-041 implementation state in the task register.
- `fc13210b160b5382285def1afbd88f2b79828127` — restrict page-swipe navigation to primary destinations.
- `ca5a4be328ebbf281316d78aa18b3353de3e8d91` — add navigation regression assertions for the primary-only swipe sequence.
- `8a6e507cfa3557978fc7b816c3b09d5a4fa563e3` — isolate independent CI capture groups and retain artifacts after failures.
- `cd62e7017b7d6c0f5ad5590917fcb36a1cad0953` — update PE-002, PE-041 and PE-046 task states.
- `4707bfabb00b0c4bba5d55c1b088275a60e042fb` — expand interim implementation report.
- `7949436dfd44d7ee58e3e04fdb2dcab0e4e756d1` — preserve strict artifact requirements while allowing capture groups to continue.

## Remaining work and blockers

| Task / area | Priority | State | Reason / next evidence |
|---|---|---|---|
| PE-041 browser verification | P1 | VERIFIED on run SHA `ca5a4be` | About V2 capture and evidence verification passed in Arabic/English. The workflow used at that run was still the pre-PE-046 serial workflow. Organization directory/detail capture and its 24-image evidence-count check also PASSED (steps 39–40). The bilingual route matrix capture was still running at the last check. |
| PE-046 CI capture isolation | P1 | IMPLEMENTED; normal-path CI verified | Quality run #2277 passed the updated workflow, including Chromium/admin-bundle prerequisites, all capture/evidence steps, six uploads and aggregate gate. Deliberate failure-injection fixture remains pending. |
| Design-system consolidation PE-004/005 | P0 | NOT_STARTED | Requires computed-style and route regression evidence before CSS ownership changes. |
| Shared shell/navigation implementation PE-001/002 | P0 | IN_PROGRESS | Swipe order is now restricted to six primary routes; responsive layout and keyboard/touch behavior still require browser evidence. |
| Remaining public pages, responsive, accessibility, SEO, performance | P1/P2 | NOT_STARTED | No browser/build/performance evidence available; avoid speculative global changes. |
| Runtime API/media/cache/DB/sitemap evidence | P0/P1 | BLOCKED where access is required | Preserve current data/cache behavior; no production DB or provider access was used. |

## Verification ledger

| Check | Result |
|---|---|
| Repository, branch and PR identity | VERIFIED from GitHub metadata |
| Latest script content persisted | VERIFIED by fetching the committed file |
| PE-041 task register state persisted | VERIFIED by fetching the task register |
| Playwright About acceptance | PASSED in quality run #2244: About capture step 37 and evidence verification step 38 succeeded |
| TypeScript | PASSED in quality run #2244 on `ca5a4be328ebbf281316d78aa18b3353de3e8d91` |
| Backend lint (`npm run lint`) | PASSED in quality run #2244 |
| Other listed static/unit checks through step 30 | PASSED in quality run #2244 |
| Next.js production build and integrated script chain | PASSED in quality run #2265 on `8754ea8491633d496115d2d5d9c51f794dde8ecc` |
| Responsive browser captures | PASSED for captured acceptance sets; manual visual review is sampled, not a full route-by-route human review |
| Accessibility audit | NOT RUN |
| LCP / INP / CLS measurements | NOT RUN |
| SEO route/canonical matrix | NOT RUN |
| Latest commit CI status | GitHub quality run #2265 PASSED on `8754ea8`, including integrated build, all configured browser captures, evidence checks and six artifact uploads. Updated workflow candidate #2276 remains in progress. Vercel still reports build-rate-limit/upgrade notice. |

## Next execution order

1. Obtain a successful CI execution path for PE-041 and inspect generated screenshots.
2. Complete PE-046 without weakening required checks.
3. Continue the P0/P1 task register in dependency order, preserving dynamic data and route behavior.
4. Run the full repository test chain and browser checks on one immutable SHA.
5. Update this ledger only with evidence-backed states; do not use VERIFIED for unexecuted checks.
6. Keep PR #206 Draft/open/unmerged and do not deploy production.


## Execution update — 2026-12-20

- Fixed the primary navigation order assertion in `scripts/test-navigation.mjs`. The prior regex matched a literal backslash before the opening brace and always produced an empty array; the corrected parser first isolates the `const links = [...]` declaration and then reads its route entries.
- Quality run #2265 on `8754ea8491633d496115d2d5d9c51f794dde8ecc`: all source/static checks, backend dependency audit, backend lint, TypeScript and integrated production build passed. Browser captures for admin, certificates and Diaries/home passed; About V2 capture was still running at the last check.
- Updated `.github/workflows/mghal-next-quality.yml`: Chromium installation, independent static admin bundle and each browser capture now use `if: always()`. This allows evidence collection to continue after an earlier quality failure; per-group verification and strict artifact upload failures remain intact. Run #2266 on `c0e1fc67d1f149442af1e857fe3e37cb58731eb7` is exercising this workflow revision.
- Task register now reflects PE-002 (static regression passed; touch acceptance open), PE-004 (token mapping/static audit implemented; computed-style parity open), PE-041 (scoped About acceptance verified), PE-046 (workflow change implemented; CI verification pending), and PE-036 (source matrix Ready; runtime permission checks open).
- Vercel reports a build-rate-limit/upgrade notice on the candidate commits. This external provider status is not a successful preview deployment and does not negate the GitHub Actions source/build evidence.
- No merge, production deployment, database/schema/migration change, D1 recreation, admin/auth/permission modification, secret change, asset deletion, or paid infrastructure was performed.


## Quality run #2265 — completed acceptance evidence

**Result:** PASSED — run `50689996488`, run number `2265`, commit `8754ea8491633d496115d2d5d9c51f794dde8ecc`.

- All pre-capture quality steps passed: dependency audit, credentials/profile/design/PWA checks, API runtime and security headers, structured data, SEO/sitemap/clean URLs, Diaries/admin/certificate/project/navigation/search checks, backend dependency audit, backend lint, TypeScript and the integrated `npm run build` chain (including the Next.js production build).
- Browser capture groups passed: admin 375/1440, certificate archive/detail 375/1440, Diaries/reels/home at 375, About V2 AR/EN capture and 19-file evidence check, Organizations AR/EN × dark/light × 375/1440 and 24-file evidence check.
- Bilingual content matrix passed for 9 routes × 2 locales × 2 themes × 3 viewports (375×812, 768×1024, 1440×1000), including broken-image checks, RTL/LTR document direction, language attributes, horizontal overflow checks, homepage portrait loading and Labs modal keyboard/focus behavior. It generated 108 route screenshots plus 12 Labs modal screenshots.
- All six artifact uploads passed. The final aggregate evidence gate passed.
- This run used the workflow revision before the latest PE-046 prerequisite IDs/gate update. Run #2276 on the newer workflow candidate is still pending.
- Screenshot files were downloaded and sampled visually for the admin dashboard/login, homepage, Diaries and certificate archive/detail. This is a sample visual inspection, not a manual review of every screenshot or every route.


## PE-046 updated workflow verification

- Quality run #2277 (`50690302564`) on `546fcb8e20522632c4456031893afc685b7d5d94` completed **success**.
- The new workflow revision successfully executed Chromium installation, independent admin static bundle, every capture group, About/Organizations evidence checks, all six artifact uploads and the final aggregate gate.
- This proves the normal successful path on the revised workflow. A deliberate failing-capture fixture was not injected, so the failure-isolation behavior is supported by the explicit `if: always()` conditions and aggregate-gate implementation but is not yet fault-injection tested.

## PE-001 — source-backed route inventory

- Added `docs/PUBLIC_ROUTE_INVENTORY.md` with observed App Router route owners, dynamic detail patterns, primary/More navigation groups, SEO locale/canonical mappings and legacy rewrite/redirect behavior.
- Recorded known taxonomy gaps rather than treating helper mappings as proof of live route availability: `/posts` discoverability, English legacy/static route behavior, credentials/certificates compatibility and the dedicated Edunivora route.
- PE-001 is now **IMPLEMENTED — source inventory captured**. Deployed HTTP status, redirect, canonical/hreflang and discoverability checks remain open; this is not a Verified state.

## PE-005, PE-025 and PE-030 — source inventories

- Added `docs/PUBLIC_CSS_CASCADE_INVENTORY.md`: root stylesheet order, linked public CSS, initial ownership map, route-specific styles, existing audits and safe consolidation gates. No stylesheet order or file was changed.
- Added `docs/PUBLIC_API_ROUTE_DATA_INVENTORY.md`: Next catch-all request flow, methods, public endpoint families, admin delegated handler families, data sources, source-level authorization checks and runtime verification gaps.
- PE-005, PE-025 and PE-030 are recorded as implemented at the inventory stage only. Selector dependency graph, live API method/permission matrix, query plans and deployed cache/CORS evidence remain open.
- Quality run #2280 (`50690919921`) completed successfully on the current code candidate `e98b5f0`: all 30 pre-capture steps, integrated production build, capture groups, six evidence uploads and final aggregate gate passed. Subsequent changes in this stream are documentation-only.

## Additional implementation — route regression and API test coverage

- Added `scripts/test-public-route-inventory.mjs` and `npm run test:public-route-inventory`. It checks route-owner files, the exact six primary and seven More navigation destinations, the swipe allow-list, and key canonical mappings.
- Added the route inventory test to the integrated `npm run build` chain and as a separately named GitHub Actions step so failures are diagnosable.
- Expanded `test:api-runtime` to include all nine existing backend Node test files, including admin RBAC, exact-origin CORS, contact API, health, worker proxy, PostgreSQL compatibility and SQL adapter suites. No new test cases or admin behavior changes were introduced in this expansion; existing suites are now included in the standard quality command.
- Latest workflow candidates for the new route/API test scope are queued/running. The earlier candidate run #2311 reported a failure in the aggregate `Run npm run build` step; job logs were unavailable from GitHub at inspection time. The separately named route-inventory step was added afterward to isolate the exact failing assertion on the next run. Do not treat this test change as passed until a run on the latest head completes successfully.

## PE-009 — homepage static/dynamic separation

- Removed the optional `getDailyPosts(50)` database query from the root page's critical render path.
- Added `app/diaries/HomeDiarySections.tsx` as a suspended server component that owns the query and renders the existing StoryRail/DiariesExperience components.
- Arabic and English homepages now render the main page shell independently and wrap the dynamic diary section in React Suspense with a localized loading state.
- Added a focused `scripts/test-home-streaming.mjs` regression and `npm run test:home-streaming`; included in the integrated build and as a separately named CI step.
- PE-009 is **IMPLEMENTED — static/dynamic boundary changed**. CI confirmation and browser TTFB/LCP/CLS comparison remain pending. No cache policy or data freshness behavior was changed.

## Route-inventory test diagnosis and correction

- The separately named CI step exposed a failure in the first version of `test-public-route-inventory.mjs`: the regex for extracting both rendered navigation groups was over-escaped and therefore matched zero groups.
- Corrected the matcher in commit `a134e5b4611e50aca36080e27bc0ae62b5daeab9`; independently evaluated the matcher against the checked-in SiteHeader source and confirmed it extracts exactly the six primary links and seven More links.
- Added assertions for the `middleware.ts` English-prefix rewrite and locale-cookie contract in commit `3e4e3b5c131f7e2e50eab98990851c508b7ead50`.
- The prior failure is intentionally retained in the execution history. The corrected test is pending a successful GitHub Actions run on the latest head.

## PE-009 acceptance test reconciliation

- The first integrated run after the homepage streaming refactor exposed a stale assertion in `scripts/test-structured-data.mjs`: it expected StoryRail to be rendered inline by the root page rather than through the new `HomeDiarySections` boundary.
- Updated the acceptance test to assert the streamed component is present after the credentials summary for both locales. No production behavior was reverted.
- Correction committed as `fd1bcbd84629942b463131230da39335da22030a`. A successful CI run on the latest head is still required.

## PE-039 — dynamic sitemap failure signaling

- Changed `getPublicSitemapEntries` to distinguish an unconfigured database or query failure from a valid empty dataset via an explicit `unavailable` state.
- The dynamic sitemap route now returns HTTP 503 with `Cache-Control: no-store` and `Retry-After: 300` when its data source is unavailable, rather than returning a misleading successful empty XML document.
- Added Node failure-injection tests for an unconfigured pool, a valid empty dataset and a partial query failure; added a route-level contract assertion.
- PE-039 is **IMPLEMENTED — runtime failure-injection tests added; CI pending**. No schema, migration, data or cache policy for published content was changed.

## PE-036 — API security test-suite evidence

- Quality run #2317 (`50834066768`) passed the expanded `npm run test:api-runtime` step after `test:api-runtime` was extended to include all nine existing backend Node test files.
- This confirms the current automated suites for RBAC, exact-origin CORS, contact API, health, worker proxy, PostgreSQL compatibility, SQL adapter, Vercel runtime and diary API all passed on that run.
- PE-036 is advanced from Ready to **IMPLEMENTED — existing automated security/compatibility suites included and passing**. Exhaustive endpoint × method × role × permission tests and deployed header/CORS checks remain open.
- The same run failed the first route-inventory test because its navigation matcher was over-escaped; that matcher has since been corrected. This run does not verify the latest route/homepage/sitemap changes.

## PE-002 — mobile swipe browser acceptance added

- Extended `scripts/capture-about-acceptance.mjs` with mobile Chromium touch-event acceptance in Arabic and English.
- The check dispatches a horizontal swipe on the page content and expects Home → About navigation using the locale-appropriate public URL.
- It also verifies that the same gesture on a nested project detail does not trigger page-level navigation.
- This is emulated mobile browser coverage, not physical-device confirmation. The capture step and latest CI run are pending.

## PE-037 — public media lifecycle acceptance

- Added mghal-backend/node/tests/public-media-lifecycle.node-test.mjs to the backend API runtime suite.
- The test exercises the public media API handler and verifies the documented one-day cache header, nosniff and sandbox CSP headers, public/unlisted visibility filter, active lifecycle filter, and linkage to published project/article/certificate/identity/achievement content.
- A media record excluded by the eligibility query returns the same 404 response as a missing asset.
- PE-037 is IMPLEMENTED — handler-level lifecycle/cache contract tests added; CI pending. CDN purge/invalidation, replacement immutability and browser cache behavior remain unverified.

## PE-004 — computed theme-token acceptance

- Extended the bilingual content Playwright matrix to read the browser-computed brand primitives from the document root on every route.
- The test now asserts the approved dark values (navy #0B1220, blue #315A85, gold #D4AF37) and light values (navy #0F2958, blue #1E3A8A, gold #E5850A) across 9 routes × 2 locales × 2 themes × 3 viewports.
- PE-004 is **IMPLEMENTED — computed token assertions added; latest CI pending**. This validates primitive resolution, not every component's contrast or all legacy selector overrides.

## PE-005 — CSS cascade regression gate

- Added scripts/test-css-cascade-inventory.mjs and npm run test:css-cascade-inventory.
- The test asserts the exact five root App Router CSS import order, the two linked public stylesheet order, existence of each stylesheet, and resolution of local @import dependencies.
- Added the test to the integrated build and as a named GitHub Actions step.
- PE-005 is IMPLEMENTED — root load-order/local-import regression covered; selector-level ownership/conflict graph and any consolidation remain open.


## PE-043 — institutions locale metadata and canonical mapping

- Confirmed `app/institutions/page.tsx` already derives English/Arabic title and description from the resolved locale cookie.
- Added `/institutions` to the shared localized route registry so both locales expose reciprocal canonical and hreflang alternates, including `x-default`.
- Added a regression test for the English title contract and both canonical/alternate mappings.
- Implementation is committed; latest-head CI and deployed response inspection remain pending.

## Sitemap query syntax correction

- A GitHub Actions lint run identified malformed escaping in the two SQL string literals added for dynamic sitemap retrieval.
- Replaced those literals with template strings containing the intended SQL directly, preserving query behavior and parameter-free static sitemap reads.
- The corrective commit is present; CI on the corrected head is queued and has not yet verified the fix.


## PE-003 — public shell ownership contract

- Added `docs/PUBLIC_SHELL_OWNERSHIP_CONTRACT.md` defining the observed ownership of the server root layout, primary/secondary header navigation, delayed site enhancements, and mobile bottom navigation.
- Added `scripts/test-public-shell-contract.mjs` and registered `test:public-shell-contract` in the build chain and Next.js quality workflow.
- Static contract coverage checks locale-aware server markup, skip link, one-time shell composition, six-route swipe boundary, delayed enhancement setup, service worker registration, reading progress cleanup hooks, and mobile navigation target/current-page semantics.
- Browser route smoke, keyboard/screen-reader checks and physical touch-device acceptance remain pending.

## PE-032 / PE-040 — public asset dependency inventory

- Added `scripts/audit-public-asset-references.mjs` and `npm run audit:public-assets`.
- The scanner enumerates public files and emits a machine-readable graph of detected local references, unresolved paths, unreferenced files and external HTTP(S) URLs with source owners.
- Added `docs/PUBLIC_ASSET_DEPENDENCY_INVENTORY.md` with scope limits and a no-delete-without-proof retention policy.
- Registered the scanner in the build chain and CI workflow.
- The scan is source-level only: dynamic paths, database/CMS content and external inbound links still require runtime/external evidence. No public asset was deleted or renamed.


## PE-015 / PE-023 — credential detail canonical consolidation

- Source inspection found that the current `/credentials/:slug` route emitted a canonical under the legacy `/certificates/:slug` path, while the compatibility certificate detail route independently emitted a canonical under the legacy path.
- Updated both metadata generators to use `/credentials/:slug` as the canonical archive path, with locale-aware English URLs under `/en/credentials/:slug`.
- Extended `resolveLocalizedAlternates` to recognize both current and legacy credential detail paths and return the same reciprocal Arabic/English pair plus `x-default`.
- Added regression coverage for current and compatibility credential detail paths.
- CI and deployed URL inspection remain pending; no certificate records or source documents were changed.


## PE-017 — organization and institution entity taxonomy

- Added `docs/PUBLIC_ENTITY_TAXONOMY.md` to distinguish organizations, educational institutions, independent collaborative initiatives, and products/projects.
- Recorded the existing source-backed boundaries: the two M.GH.AL organizations remain in the organization registry; EduNivora remains an independent collaboration; Al-Manar remains an educational institution; products remain products rather than organizations.
- Extended `scripts/test-organizations.mjs` to guard against classifying EduNivora as an M.GH.AL organization and to preserve the independent-initiative and institutional wording.
- CI and content review evidence remain pending.


## PE-011–PE-014 — evidence-led page contracts

Source review confirmed that these page contracts already exist and are enforced by dedicated regression scripts included in the production build chain:

- **PE-011 Skills:** five domains, 34 unique entries, explicit project/practice/learning evidence classification, exact project-stack matching and accessible filters/disclosures.
- **PE-012 Projects:** central 19-record registry, bilingual catalogue parity, cover/gallery metadata and alt/caption requirements, project/organization ownership separation, localized detail routes and sitemap checks.
- **PE-013 Labs:** 17 matching Arabic/English tracks, per-track translated detail data, explicit isolation/safety boundaries, accessible modal/filter behavior and responsive acceptance capture assertions.
- **PE-014 Research:** three bilingual research directions with distinct non-publication statuses; the publication feed queries only published articles and communicates that rule.
- Updated the authoritative task register to reflect implementation status; latest candidate CI and visual/content review remain pending.


## PE-021 / PE-022 — publishing and contact flow source verification

- **Posts:** source inspection confirms the archive and detail queries require `status = 'Published'` and non-null publication timestamps; locale is normalized to `ar|en`, result limits are capped at 50, and bilingual alternates are emitted only when both published locale records exist.
- **Contact:** the bilingual form validates required fields and consent, sends without ambient credentials, uses a honeypot and no-store request, and presents explicit sending/success/error feedback. Backend tests cover successful storage, consent rejection, honeypot suppression, rate limiting and unauthenticated inbox denial.
- Updated task status to implementation complete at source/test level; live database behavior and browser/keyboard submission acceptance remain pending.


## PE-010 / PE-016 — About and credential document delivery

- **About:** verified the professional/personal tracks are mutually exclusive, the journey selection is shareable through `?track=journey`, and the Arabic/English biography, timeline and CV print contracts have dedicated regression assertions.
- **Credential documents:** confirmed originals remain direct open/download links; the credential detail page does not embed an iframe/object/PDF viewer, and image zoom opens only after user interaction.
- Added regression assertions to `test:credentials-center` for the direct original-file link, deferred image zoom and absence of an embedded document viewer.
- Updated the task register. Browser keyboard/focus checks, screenshot review and bundle/network evidence remain pending.


## PE-019 / PE-028 — public media inventory and responsive policy

- Added `scripts/audit-public-media-assets.mjs` and `npm run audit:media-assets`; the script reports every public image/vector/icon/PDF, byte size and dimensions for PNG/JPEG/GIF/SVG/common WebP headers, plus the largest assets.
- Added `docs/PUBLIC_MEDIA_INVENTORY_AND_POLICY.md` documenting Next Image sizing, lazy-loading expectations, source retention, PDF direct-download behavior and derivative review safeguards.
- Added the media inventory command to the production build chain and CI workflow.
- Extended the photo gallery regression test to require locale-specific alt text, responsive `sizes`, and non-priority thumbnails.
- The generated inventory and latest CI are pending; browser transfer sizes, LCP/CLS, external/database media and derivative CDN behavior remain unmeasured.


## PE-042 — English diary/story content integrity

- Source inspection confirmed that dynamic Arabic diary titles and bodies were being copied into the English story model as `titleEn` and `altEn`.
- Added Arabic-script detection to the English story rail and diary feed; entries without reviewed English copy are omitted rather than mislabeled as English.
- English diary views no longer fall back to Arabic demo entries when no reviewed English content is available.
- English detail metadata returns noindex for Arabic-only entries, and the English detail route returns not-found instead of rendering untranslated Arabic. Arabic-only detail metadata no longer advertises a nonexistent English alternate.
- Added regression assertions to `test:diaries`. CI and production crawl remain pending; reviewed English translations can be added later without changing this suppression policy.


## PE-020 / PE-031 — public content freshness and cache policy

- Added `docs/PUBLIC_CONTENT_FRESHNESS_POLICY.md` mapping the diary create/edit/archive/restore lifecycle, Posts publication status/locale behavior, request-time freshness and cache rules.
- Added `scripts/test-public-content-freshness.mjs` and registered `test:public-content-freshness` in the build chain and CI workflow.
- The test asserts dynamic Diaries/Posts routes, parameterized bounded reads, archived diary exclusion, published-only article queries, locale isolation and API `no-store` defaults.
- No schema, migration, TTL or production data was changed.
- Live read-after-write verification, deployed headers, DB query plans and latency measurements remain pending.


## PE-033 — canonical sitemap and route parity

- Added shared localized canonical mappings for `/posts` and the independent `/edunivora` route.
- Added Arabic/English sitemap entries and reciprocal `ar`, `en`, and `x-default` links for Posts, Institutions and EduNivora.
- Removed `/organizations/edunivora` from the sitemap because that legacy path redirects to the independent `/edunivora` profile.
- Synchronized `public/sitemap.xml` and root `sitemap.xml`.
- Added regression assertions in the SEO alternates and sitemap suites. XML parser/deployed crawler checks remain pending.


## PE-027 / PE-029 — client bundle and PDF delivery evidence

- Added `scripts/audit-client-bundle.mjs` and `npm run audit:client-bundle`, which read Next.js build manifests, measure emitted JS chunk bytes, estimate route-associated chunk bytes and write `artifacts/client-bundle-report.json`.
- Added `docs/PUBLIC_CLIENT_BUNDLE_INVENTORY.md` explaining measurement scope and limitations.
- Added a post-build CI step and seven-day artifact upload for the client bundle report.
- PDF asset byte sizes are included in the public media inventory; credential detail keeps original documents as direct links and avoids an embedded viewer in the initial route.
- The candidate build report and real compressed browser network waterfall are pending; emitted chunk bytes must not be described as compressed transfer size.


## PE-026 — deployed public performance baseline

- Added `scripts/capture-performance-baseline.mjs` and `npm run capture:performance-baseline`.
- The Playwright capture covers 18 public route variants (Arabic/English) at 375px and 1440px, with browser cache disabled.
- Captures response status, navigation timings, same-origin resource counts/bytes, JS/CSS/image byte estimates, LCP/CLS observations and horizontal overflow.
- Added `docs/PUBLIC_PERFORMANCE_BASELINE.md`, a CI capture step and seven-day artifact retention.
- This is a single-pass deployed lab baseline, not field Core Web Vitals; the first artifact and repeatability review remain pending.


## PE-038 — read-only Neon diary query-plan evidence

- Inspected the production/default Neon branch on PostgreSQL 17 using catalog reads, row counts and read-only `EXPLAIN ANALYZE` on the exact diary archive/detail SELECT shapes.
- Observed 19 `daily_posts` rows, zero `audit_logs` rows/lifecycle events, and the existing diary indexes.
- Feed plan used `idx_daily_posts_created_at`, returned 19 rows and completed in 0.624 ms; detail plan used `daily_posts_slug_key` and completed in 0.050 ms for an existing slug.
- Both plans' correlated lifecycle subquery sequential-scans the currently empty `audit_logs`; this is a growth risk, not a present latency blocker.
- Recorded evidence and a future index evaluation recommendation in `docs/PUBLIC_DATABASE_QUERY_PLAN_AUDIT.md`. No data, schema, index or migration was changed. Growth-scale and p95/p99 evidence remain pending.


## PE-035 — consolidated acceptance runner

- Added `scripts/run-public-experience-acceptance.mjs` and `npm run accept:public-experience`.
- The runner executes lint, typecheck and the full build/test chain in sequence, continues after individual failures, and records exit status and duration for each gate.
- Writes a JSON summary, Markdown summary and full per-command logs under `artifacts/public-experience-acceptance/`.
- Replaced separate lint/typecheck/build workflow steps with the consolidated runner and configured 14-day artifact upload.
- Added a source-level contract test. The first full candidate run and uploaded evidence remain pending.


## PE-006 / PE-007 — reusable UI primitives and form contracts

- Added `PublicButton` with primary/secondary/quiet/danger variants, three sizes, focus-visible, disabled and loading semantics.
- Added `PublicCard` with surface/raised/outline/muted variants and semantic element selection.
- Added `PublicField` and `PublicTextarea` with generated IDs, associated labels, optional hint/error descriptions and `aria-invalid`.
- Migrated the bilingual ContactForm inputs, textarea and submit button to the shared primitives, and wrapped its secure panel with PublicCard.
- Added `PUBLIC_COMPONENT_VARIANT_CONTRACT.md` and `test:public-ui-primitives` to the build chain.
- Other page-specific cards and the existing photo/story and credential dialogs have not been forcibly unified; broader adoption and manual keyboard/focus verification remain pending.


## PE-008 — public page archetype and template ownership map

- Added `docs/PUBLIC_PAGE_TEMPLATE_MAP.md` mapping the homepage, profile/CV, catalog/discovery, project detail, publication archive/detail, diary/journal, credential, gallery, contact, organization, institution and independent initiative archetypes.
- Recorded shared shell owners and the rule that reusable primitives standardize interaction/surface behavior without forcing all routes into one layout.
- Added `test:public-page-template-map` to verify route owners and shared shell boundaries in the build chain.
- Broad template migration and before/after visual review remain pending; page-specific compositions are intentionally preserved.


## PE-024 — automated WCAG accessibility baseline

- Added `scripts/capture-accessibility-audit.mjs` using Playwright + axe-core.
- CI audits 14 public route variants across Arabic/English, dark/light themes and 375/1440 viewports (56 combinations), applying WCAG 2.0/2.1/2.2 A/AA rule tags.
- The report includes each violation's rule ID, impact, help URL and affected node targets; the JSON artifact is retained for 14 days.
- Added a source-level test for route/theme/viewport coverage and documented manual-review limitations.
- This is an automated baseline of the currently deployed site, not proof of WCAG conformance. Latest scan, violation remediation, keyboard, screen-reader, modal, zoom and reduced-motion checks remain pending.


## PE-044 — first-viewport media payload instrumentation

- Extended the deployed performance capture to include Next.js optimized `/_next/image` resources in total image transfer bytes.
- Added first-viewport image count and transfer-byte measurements for each route/locale/theme/viewport combination.
- The public media inventory separately records original image/PDF byte sizes and dimensions; originals remain unchanged and credential files remain direct links.
- Added contract assertions and updated the baseline specification. First report, image derivative visual review and PDF transfer journey remain pending.


## PE-034 — pre-hydration theme bootstrap

- Added same-origin `public/assets/theme-bootstrap.js`; it safely reads only the saved `mghal:theme` preference and applies `dark|light` to the root theme attribute, falling back to dark if storage is unavailable.
- Registered the script in the root layout with Next.js `beforeInteractive` so the preference is applied before client hydration.
- Extended the performance baseline to record theme state at DOMContentLoaded, first animation frame and subsequent attribute changes.
- Added regression assertions to the performance baseline contract.
- Browser throttling, first-paint screenshot comparison and hydration console checks remain pending; no claim of flash-free behavior until those measurements pass.


- Theme bootstrap follow-up: added `suppressHydrationWarning` to the root HTML element for the intentional pre-hydration `data-mghal-theme` preference update, and extended the theme baseline contract test to guard this behavior. Browser console verification remains pending.


## PE-045 — About reading-flow and content-density review

- Reviewed the About source structure: one shared hero, mutually exclusive professional/personal tracks, six ordered professional sections and five bilingual chronological milestones.
- Confirmed the track selector exposes active state with `aria-pressed`, has a localized accessible label and preserves shareable `?track=journey` state.
- Confirmed long-form content is not hidden behind arbitrary max-height or clamping; the page uses responsive typography, section headings and timeline cards.
- Added `docs/PUBLIC_ABOUT_READING_FLOW_REVIEW.md` and expanded `test:about-cv-responsive` with hierarchy, track state and no-height-cap assertions.
- Current-candidate 375/1440 AR/EN dark/light screenshots and manual reading/keyboard review remain pending.


## PE-045 — About reading flow and content-density improvements

- Preserved the six-section professional/academic track and five-milestone personal journey as mutually exclusive content tracks; no arbitrary page-height cap or truncation was introduced.
- Added a compact, horizontally scrollable in-page navigator for all six professional sections in Arabic and English.
- Added stable section fragment IDs, visible keyboard focus styling and sticky-header scroll offsets.
- Extended the About/CV regression suite to assert all six navigation targets and responsive overflow behavior.
- Updated `docs/PUBLIC_ABOUT_READING_FLOW_REVIEW.md` with the navigation and reading-flow decisions.
- Latest candidate screenshots and manual keyboard/screen-reader review remain pending.


---

## Execution checkpoint — 2026-12-24 (current main and live release)

### Released
- PR #209 merged: `74dc1c770db77cccb75c5634773f6a49bd445ed3`.
- Production deployment: `dpl_GMhgHu8DXmG3XFn7syNr7uC5Xevi`, verified `READY` for target `production`; official alias: https://mghalaosimi-web.vercel.app.
- EduNivora discovery integration is released on production and remains separate from the M.GH.AL organization-branch taxonomy.

### Verification ledger
| Area | Evidence | State |
|---|---|---|
| PR #209 validate | [Run 51212724243](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51212724243) | PASSED |
| PR #209 Projects Center verify | [Run 51212724238](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51212724238) | PASSED |
| Bilingual responsive matrix | 13 routes × 2 locales × 2 themes × 5 viewports; 260 route screenshots + 20 Labs states | 280 artifacts uploaded |
| Candidate axe-core | 104 combinations on candidate `effbe6f` | 0 reported violations |
| Candidate performance | 52 local production-build measurements | LCP P75 244ms; CLS max 0.089; not field data, INP unavailable |
| Live crawl | 50 pages | 50/50 HTTP 200; crawl capped at 50 |
| Live Lighthouse | 17/20 samples | 3 provider timeouts; mobile LCP >2.5s on some sampled routes; INP unavailable |
| PR #210 Projects Center verify | [Run 51496378808](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378808) | PASSED |
| PR #210 quality | [Run 51496378749](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378749) | FAILED: contact error-state assertion at `scripts/capture-content-matrix.mjs:106` |

### Open work, ordered by dependency
1. **P0:** resolve the PR #210 contact-form simulated error assertion and obtain green required workflows on the same head SHA; only then review/merge.
2. **P1:** finish manual keyboard and screen-reader review; automated axe results alone do not certify WCAG 2.2 AA.
3. **P1:** collect stable INP/field or throttled performance evidence; optimize mobile LCP on routes exceeding 2.5s.
4. **P2:** editorially review 10 long and 5 short meta descriptions and 3 long titles from the 50-page live audit.
5. **P2:** re-check Google Search Console discovery/indexing for `/institutions`, `/edunivora`, and English equivalents; no indexing claim is made.
6. **Governance:** inspect broad/legacy open PRs individually; do not batch-merge unrelated posts, auth, admin, database, roadmap, or research work into this public release.

No new production deployment was attempted: the current production release is already READY. No database/migration, secrets, DNS, admin, WAYNAH, or mghal-research work was performed.


## Parallel closure checkpoint — 2026-12-24 20:34 Asia/Aden

This checkpoint records a fresh GitHub read of the current PR heads and workflow evidence. It supersedes any earlier statement that PR #210's quality workflow was still running.

### PR #210 — public route acceptance and accessibility coverage
- PR: https://github.com/mghalaosimi-web/mghalaosimi-web/pull/210
- Head branch: `test/public-route-audit-coverage-2026-12-24`
- Head SHA: `ace82045fac1b570e84695d4177e61e2f5eb7d88`
- Base: `main` at `74dc1c770db77cccb75c5634773f6a49bd445ed3`
- Current metadata: open, not merged, mergeable according to GitHub metadata; mergeability alone does not override the required failed check.
- Quality workflow run [51496378749](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378749): completed FAILURE. The validate job's steps 1–59 passed; the contact/Labs capture step 53 itself completed, but the final aggregate gate step 60 failed because the acceptance evidence group reported failure.
- Exact Playwright assertion in the job log: `AssertionError: Contact form must render its error state.` at `scripts/capture-content-matrix.mjs:106`.
- Projects Center verification run [51496378808](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378808): SUCCESS.
- Source inspection confirms `components/ContactForm.tsx` renders the server/API-provided `error.message` directly into a `role="alert"` paragraph after a non-2xx response. The browser test injects a simulated 503 response and then expects the injected message to appear. The log does not include the rendered alert text, so the exact runtime discrepancy is not yet established. Do not weaken the assertion or change application behavior without capturing the actual alert text and confirming the intended contract.
- The run's asset audit totals were 384 source files, 241 public files, 202 references, 127 resolved, 75 unresolved local references, 114 unreferenced public files and 31 external HTTP references. These are scanner findings, not proof that all unresolved paths are broken or all unreferenced files are deletable. Preserve all assets until each finding is classified.
- Decision: do not merge PR #210 until the contact-error regression is diagnosed, fixed with a meaningful test, and the required workflow passes on one immutable head SHA.

### PR #204 — bilingual article comments
- PR: https://github.com/mghalaosimi-web/mghalaosimi-web/pull/204
- Head branch: `fix/article-comments-localization-2026-12-20`
- Head SHA: `397036f0162aedcaa82e64a94f33e0f7a2210120`
- PR base SHA is `1bb974faba9bea39d315b4da29ec4df303fe8371`; current main is `74dc1c770db77cccb75c5634773f6a49bd445ed3`.
- Compare `main...fix/article-comments-localization-2026-12-20`: status DIVERGED, 7 commits ahead and 21 commits behind; merge base `1bb974faba9bea39d315b4da29ec4df303fe8371`. GitHub currently reports `mergeable=false`.
- The four changed files are `.github/workflows/mghal-next-quality.yml`, `public/assets/social-engagement.js`, `scripts/capture-content-matrix.mjs`, and `scripts/test-posts-publishing.mjs`.
- The last recorded quality and Projects Center runs for the PR head were successful (runs [50670874902](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50670874902) and [50670874843](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50670874843)); these are historical head checks and do not establish compatibility with the current main.
- Decision: do not merge. Reconcile the branch with current main, resolve the actual merge conflicts without dropping either side's changes, then rerun required checks. No conflict resolution is claimed in this checkpoint.

### Documentation branch and release status
- Documentation branch `docs/public-experience-closure-2026-12-24` compares cleanly with main: 0 commits behind main; documentation changes are ahead; merge base is current main `74dc1c770db77cccb75c5634773f6a49bd445ed3`.
- PR #209 remains merged at `74dc1c770db77cccb75c5634773f6a49bd445ed3`; production deployment previously confirmed READY on that SHA.
- PR #206 is confirmed merged. Earlier text in the execution ledger that labels it open/Draft is historical and must not be read as current status.
- Overall decision remains **PARTIALLY RELEASED; FINAL ACCEPTANCE OPEN**. Do not claim the full plan is complete. No merge or production deployment is performed by this documentation checkpoint.

---

Independent verification checkpoint — 2026-12-24 20:36 +03:00

- Production: Vercel `READY`, deployment `dpl_GMhgHu8DXmG3XFn7syNr7uC5Xevi`, main SHA `74dc1c770db77cccb75c5634773f6a49bd445ed3`; no redeploy.
- PR #209: merged.
- PR #210: open. Quality run [51496378749](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378749) failed only at the final aggregate evidence gate; Projects Center run [51496378808](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378808) passed. Static checks, integrated acceptance, browser capture groups and uploads before the aggregate step completed, but one independently collected acceptance result was `failure`. Exact failing group is not identifiable from the fetched job summary. Investigate artifact summary before changing product/test behavior.
- PR #204: open, `fix/article-comments-localization-2026-12-20`, head `397036f0162aedcaa82e64a94f33e0f7a2210120`; compare to main: 7 ahead / 21 behind, diverged, mergeable false. Prior successful workflows are historical only. No merge.
- Docs branch: 8 ahead / 0 behind main, four documentation files only. PR #211 opened Draft; unmerged.
- Fresh public search indexed `/en`, `/institutions`, `/en/about`, `/resume`, and credential detail routes. EduNivora is described as an independent joint initiative. `/institutions` labels Endlover as a joint institution; verify its classification against primary evidence. Search result coverage is not equivalent to a complete crawl.
- Not newly verified: full 111-URL sitemap crawl, Search Console current URL inspection, manual screen-reader/keyboard audit, field INP/CrUX, repeatable throttled mobile performance. Keep all as OPEN/UNVERIFIED.
