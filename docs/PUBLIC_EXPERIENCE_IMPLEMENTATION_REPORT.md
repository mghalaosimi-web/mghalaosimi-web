# M.GH.AL Public Experience — Implementation Report

**Report type:** Interim implementation report; execution remains open.  
**Repository:** `mghalaosimi-web/mghalaosimi-web`  
**Branch:** `feat/public-experience-two-day-plan-2026-12-20`  
**PR:** [#206](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/206)  
**Latest source baseline when this report was prepared:** `2798e2ce3ebec8df9a5fae1daf0f70eeae1ac340`  
**PR state:** Open / Draft / Unmerged  
**Release state:** Not approved; no production deployment.

## 1. Executive summary

Execution has started on the requested branch. One concrete P1 defect in the About acceptance harness was corrected: the Playwright test previously measured all 13 navigation anchors as if they were visible, although seven are inside a collapsed `<details>` disclosure. The updated test checks the six direct links and More trigger while closed, then opens the menu and checks all seven secondary links, text clipping, dropdown panel bounds, and keyboard open/close behavior.

This is an implementation change, not a completed verification. The browser test, full test chain, build, responsive screenshots, accessibility review, and performance measurement have not run in this session. The project is therefore not release-ready and no completion percentage for the whole experience is claimed.

## 2. Implemented tasks

| Task | Priority | Result |
|---|---|---|
| PE-002 — primary-only swipe navigation | P0 | Implemented in `SiteHeader`; swipe sequence now follows only the six visible primary routes, with regression assertions added |
| PE-041 — visibility-aware navigation acceptance | P1 | VERIFIED: About V2 Playwright capture and evidence verification both passed in quality run #2244 (steps 37–38) |
| PE-046 — CI capture isolation | P1 | Implemented in quality workflow; CI verification pending |
| Execution progress ledger | — | Created and updated at `docs/PUBLIC_EXPERIENCE_EXECUTION_PROGRESS.md` |
| Task register state | — | PE-002, PE-041 and PE-046 updated to implementation-pending-verification states |

## 3. Files changed

- `app/components/SiteHeader.tsx` — swipe gestures restricted to the six primary routes; secondary More destinations no longer enter the swipe sequence.
- `scripts/test-navigation.mjs` — regression assertions for the primary-only swipe sequence.
- `scripts/capture-about-acceptance.mjs` — corrected visible-element geometry checks and added disclosure interaction assertions.
- `.github/workflows/mghal-next-quality.yml` — independent visual capture groups continue after individual failures; conditional evidence checks, artifact uploads and a final aggregate failure gate preserve the required failing result.
- `docs/PUBLIC_EXPERIENCE_TASK_REGISTER.md` — PE-002, PE-041 and PE-046 implementation states recorded.
- `docs/PUBLIC_EXPERIENCE_EXECUTION_PROGRESS.md` — execution evidence and outstanding work ledger.

No application CSS or shared component code was changed in this pass.

## 4. Architecture, design system, UX, pages

- Architecture: no runtime architecture changes.
- Design system: no token or CSS ownership changes; computed-style/browser evidence is still required.
- Shared components: no component implementation changes; existing SiteHeader disclosure behavior was tested at source level only.
- Navigation UX: swipe navigation now follows the six primary destinations only; all seven secondary links remain under More. The acceptance test reflects the actual disclosure interaction rather than treating collapsed links as visible.
- Public pages: no page content or route behavior changed.
- Localization: the new navigation assertions run in the existing Arabic and English test contexts, but neither browser scenario has been executed after the change.
- Responsive: no responsive pass is claimed.

## 5. Performance, accessibility and SEO

- Performance: no LCP, INP, CLS, TTFB, bundle, waterfall, or transfer measurements were captured.
- Accessibility: keyboard assertions were added to the test, but keyboard execution and WCAG 2.2 AA review remain pending.
- SEO: no metadata, canonical, sitemap, robots, structured-data, or redirect changes were made.
- Content integrity: no public biography, project, credential, affiliation, or achievement claims were added or changed.

## 6. Test and CI results

| Check | Result |
|---|---|
| Repository/branch/PR metadata | Verified from GitHub repository metadata |
| Updated Playwright source persisted | Verified by re-fetching the branch file |
| PE-041 task-register update persisted | Verified by re-fetching the branch file |
| Playwright About V2 acceptance | PASSED in quality run #2244; capture step 37 and evidence verification step 38 succeeded |
| Organizations responsive/theme/locale capture | PASSED in quality run #2244; capture step 39 and 24-image verification step 40 succeeded |
| Navigation static regression script | PASSED in quality run #2265 on `8754ea8491633d496115d2d5d9c51f794dde8ecc` after fixing the declaration-order parser |
| Design audit, credentials/profile/PWA checks, API runtime/security headers/structured data, SEO/sitemap/clean URLs, diaries/admin/certificates/projects/search checks | PASSED in quality run #2244 through step 26 |
| Backend lint | PASSED in quality run #2244 |
| TypeScript | PASSED in quality run #2244 |
| Full integrated `npm run build` chain and Next.js build | PASSED in quality run #2265 on `8754ea8491633d496115d2d5d9c51f794dde8ecc` |
| Backend lint (`npm run lint`) | PASSED in quality run #2265 |
| Configured static/API/SEO/content acceptance checks | PASSED in quality run #2265, including API runtime and security-header tests |
| Full `npm run build` chain | PASSED in quality run #2265 |
| Browser screenshots | Captured successfully for all configured groups; six artifact uploads passed in quality run #2265 |
| Automated accessibility-related assertions | Included in the integrated build chain and keyboard/focus acceptance checks; full manual WCAG 2.2 AA audit remains open |
| SEO static/canonical/sitemap checks | PASSED in quality run #2265; live deployed URL inspection remains open |
| Performance measurement | Not run |

A shallow clone of the exact branch was attempted for local validation but failed because the container could not resolve `github.com` (DNS/network unavailable), so dependencies and local Playwright/build checks could not be run. GitHub Actions quality run #2244 on commit `ca5a4be328ebbf281316d78aa18b3353de3e8d91` passed all listed static checks, backend lint, TypeScript, and the full integrated build through step 33; the admin static bundle and 375/1440 admin screenshots also passed. The admin static bundle and 375/1440 admin captures passed; certificate and diaries/home captures passed; About V2 capture and evidence verification passed; Organizations directory/detail capture and its 24-image evidence-count check passed for AR/EN × dark/light × 375/1440. The bilingual route matrix was still running at the last check; artifact uploads remained pending. The Projects Center run #724 was cancelled after its SEO/sitemap checks and before full build. A later commit modified the quality workflow to isolate captures; that workflow revision requires a subsequent Actions run on the latest SHA. The previous Vercel combined status indicated a build-rate-limit/upgrade notice; it is an external provider/build-capacity constraint, not evidence of source success or failure.

## 7. Commits

- `e48aa8d98a2f3857086b5b8d759a506d95468864` — initial visibility-aware navigation assertions.
- `0fecf30255f8135f2ca38022343a288948551838` — dropdown bounds and keyboard checks.
- `db97c5ecd80cf20fd8edbaa6289a56fadefaf288` — measure menu items against dropdown panel bounds.
- `f3288010aea3dad493210d6dfc0a66a970e661d9` — record PE-041 implementation status.
- `426bd9766f5234a202ad9eea71b4b6a4a547a03a` — add execution progress ledger.
- `fc13210b160b5382285def1afbd88f2b79828127` — restrict swipe navigation to the six primary destinations.
- `ca5a4be328ebbf281316d78aa18b3353de3e8d91` — add primary-only swipe regression assertions.
- `8a6e507cfa3557978fc7b816c3b09d5a4fa563e3` — isolate CI capture groups and preserve partial evidence artifacts.
- `cd62e7017b7d6c0f5ad5590917fcb36a1cad0953` — update PE-002/041/046 task register.
- `79933642ea49235c91c65ddefdc9b79d302d0c23` — update execution progress ledger.
- `babcec0fa1bd1e4218e54ff25279bc2747dd09c5` — record passing static checks, lint, typecheck, build and admin captures from quality run #2244.
- `c5bf58a97a2b331584504e2ecf4cd8f14e406eca` — mark PE-041 verified after About browser acceptance passed.
- `2798e2ce3ebec8df9a5fae1daf0f70eeae1ac340` — update execution progress with verified About acceptance.

## 8. Quantitative progress

The task register contains 46 tasks. Three tasks (PE-002, PE-041 and PE-046) have implementation changes recorded; PE-041 is now runtime-verified through the About V2 browser capture/evidence checks. The unweighted task-count ratio is **3/46 = 6.52% implemented**; one task has passed its scoped verification and two remain pending full verification. This is not a weighted project completion score. This is a raw count only, not a weighted project completion score; the tasks have different effort and risk.

| Domain | Evidence-backed status |
|---|---|
| Design system | 0% newly implemented in this pass |
| Shared components | 0% newly implemented in this pass |
| Navigation and UX | PE-041 About AR/EN browser acceptance verified; PE-002 static regression passed but touch-swipe acceptance remains pending |
| Organizations page visuals | Directory/detail captures passed in Arabic/English, dark/light and 375/1440; semantic content review remains open |
| Homepage | 0% newly implemented in this pass |
| Internal pages | 0% newly implemented in this pass |
| Performance | Not measured |
| Responsive | Not tested |
| Accessibility | Test assertions added; not executed |
| Arabic and English | Scenarios authored; not executed |
| SEO | 0% newly implemented in this pass |
| Tests | Navigation regression, design audit, API/security/SEO/content checks, lint, typecheck and build passed on `ca5a4be`; About and Organizations browser evidence checks also passed; bilingual matrix and artifact uploads pending |
| Regression handling | Pending runtime evidence |
| Documentation | Execution ledger and interim report created |
| Release readiness | Not established |

## 9. Outstanding work and blockers

1. Run the updated About acceptance script on the latest immutable commit and inspect screenshots.
2. Resolve the Vercel build-rate-limit blocker or use an already authorized non-paid CI execution path.
3. Implement PE-046 CI capture isolation and prove that independent evidence groups still run after one group fails.
4. Continue P0/P1 tasks in dependency order, including route safety, design-token ownership, shared navigation, accessibility, SEO, and runtime API boundaries.
5. Preserve Diaries/Posts dynamic freshness, current Neon database, API contracts, and public asset originals until evidence supports a safe change.
6. Complete route/locale/canonical, media cache lifecycle, legacy asset reference, sitemap failure, and authorized read-only query-plan evidence.
7. Run full typecheck, lint, tests, build, browser, responsive, accessibility, SEO, and performance checks on one fixed SHA.

## 10. Safety and release decision

- No database or schema changes.
- No migrations or `prisma db push`.
- No Cloudflare D1 recreation.
- No `mghal-admin`, authentication, or permission changes.
- No secret exposure or environment-variable mutation.
- No asset deletion or portrait replacement.
- No paid service or infrastructure created.
- No PR merge, branch force update, or production deployment.

**Final status: IN PROGRESS — NOT RELEASE READY.**  
PR #206 remains Draft, open and unmerged. This report does not declare the overall project complete.


## 11. Execution update — completed quality run #2265

Quality run \`50689996488\` (run #2265) completed with **success** on commit \`8754ea8491633d496115d2d5d9c51f794dde8ecc\`.

### Newly confirmed results

- The corrected navigation route-order regression passed.
- The full integrated \`npm run build\` chain passed, including backend lint, TypeScript, the project acceptance scripts and Next.js production build.
- Admin, certificate archive/detail, Diaries/reels/home, About V2, Organizations and bilingual route-matrix browser captures all passed their respective assertions.
- About V2 produced the expected 19-image evidence set; Organizations produced the expected 24-image evidence set.
- The bilingual matrix passed 9 routes × 2 locales × 2 themes × 3 viewports (375×812, 768×1024, 1440×1000), including direction/language, overflow, broken-image, homepage portrait and Labs modal/focus assertions. It generated 108 route screenshots plus 12 Labs modal screenshots.
- All six artifact uploads and the workflow's aggregate evidence gate passed.
- The screenshot artifacts were sampled visually for the admin dashboard/login, homepage, Diaries and certificate archive/detail. This is not a complete human review of every image or every route.

### Current implementation state

| Task | Current state | Remaining gate |
|---|---|---|
| PE-002 | Static navigation regression passed; primary swipe sequence restricted to six routes | Real touch-swipe verification on supported mobile browsers and full responsive interaction review |
| PE-004 | Canonical brand primitives, semantic aliases and ecosystem compatibility aliases implemented; design audit passed | Computed-style/theme parity and full route regression |
| PE-041 | About V2 AR/EN visibility-aware capture and evidence checks verified; broader matrix also passed | Manual visual/accessibility review beyond the captured assertions |
| PE-046 | Independent capture stages use \`if: always()\`; final gate checks browser prerequisites, captures, evidence checks and artifact uploads | Latest workflow revision on candidate \`546fcb8\` still running; deliberate failure-injection fixture not yet executed |
| PE-036 | Source-level API route/method/auth/data-source matrix Ready | Runtime positive/negative authorization and deployed header verification |

### Release and external-provider status

- GitHub quality run #2265 passed, but it used the workflow revision before the latest PE-046 prerequisite IDs and aggregate-gate additions.
- Candidate workflow run #2276 on commit \`546fcb8e20522632c4456031893afc685b7d5d94\` remains in progress at the bilingual capture matrix at the latest check.
- Vercel reports a build-rate-limit/upgrade notice. No successful preview deployment or production deployment is claimed.
- PR #206 remains Draft/open/unmerged. No database/schema/migration, D1, admin/auth/permission, secret, production configuration, or asset deletion changes were made.

**Overall status remains IN PROGRESS — NOT RELEASE READY.** The 46-task plan is not complete; only the task states above are advanced by this evidence.


## PE-046 normal-path verification — run #2277

The revised quality workflow on commit `546fcb8e20522632c4456031893afc685b7d5d94` completed successfully in run `50690302564` (run #2277). The new prerequisite IDs, independent capture groups, conditional evidence checks, six artifact uploads and final aggregate gate all reported success. This verifies the successful path. A deliberately failing capture fixture was not injected, so the workflow's continue-after-failure behavior remains without fault-injection evidence.

## 12. Source inventories added after quality run #2277

- `docs/PUBLIC_ROUTE_INVENTORY.md` records the observed route owners, dynamic route patterns, primary/More navigation groups, locale mappings and legacy rewrite/redirect behavior. PE-001 is implemented at source-inventory level; deployed route parity remains open.
- `docs/PUBLIC_CSS_CASCADE_INVENTORY.md` records the exact root CSS import/link order and an initial ownership map. PE-005 is implemented at inventory level; no CSS consolidation or reorder was performed.
- `docs/PUBLIC_API_ROUTE_DATA_INVENTORY.md` maps the catch-all request flow, public/admin endpoint families, methods, source-level auth/permission gates and data tables. PE-025/PE-030 are implemented at source-inventory level; runtime permission/method/CORS/cache tests remain open.
- Quality run #2280 (`50690919921`) completed successfully after the prior report update. All 30 pre-capture steps, integrated build, browser capture groups, six artifact uploads and final aggregate gate passed. The run's code candidate was `e98b5f04699e12010a1b6d4d9aa7d2d3cd47ebfe`; subsequent commits in this stream update documentation only.
- The source inventories do not certify deployment behavior and do not authorize schema, migration, admin, authentication, permission, cache-policy or asset-removal changes.

## 13. PE-009 homepage data streaming change

The Arabic and English homepage no longer await the optional diary query in the root page component. The query now runs in `app/diaries/HomeDiarySections.tsx`, rendered behind a localized React Suspense fallback in both home experiences. Existing diary/story components and their empty-data behavior are preserved. A static regression test was added to the integrated build and to a named CI step.

**State:** Implemented; pending CI on the latest candidate and deployed/browser performance evidence (TTFB, LCP, CLS). No cache TTL, publication filtering, or API behavior was changed.

## 14. Acceptance-test updates following PE-009

- The route-inventory test's over-escaped navigation-group matcher was corrected; the test now also checks the English locale middleware rewrite and cookie contract.
- The homepage structured-data acceptance test was updated to validate the new streamed `HomeDiarySections` boundary rather than expecting StoryRail to be inline in the root page source.
- A prior CI run exposed the stale structured-data assertion; it was corrected in `fd1bcbd84629942b463131230da39335da22030a`. Latest-head CI is pending, so neither the route test nor the homepage streaming refactor is marked verified yet.

## 15. PE-039 dynamic sitemap reliability

The dynamic sitemap now distinguishes valid empty results from an unavailable database/query dependency. The data helper returns an explicit unavailable state when no pool exists or either query fails. The route responds with retryable HTTP 503, `Cache-Control: no-store`, and `Retry-After: 300` instead of returning an empty sitemap as a successful response. Unit tests inject an absent pool and a partial query failure; the static sitemap acceptance suite asserts the route response contract.

**State:** Implemented; CI verification pending. No schema, migrations, production data, published-content filters, or cache TTLs were changed.

## 16. PE-002 emulated mobile swipe acceptance

The About acceptance capture now additionally creates 375×812 mobile Chromium contexts with touch enabled for Arabic and English. It dispatches a horizontal touch sequence on page content, checks Home → About navigation through the locale-specific URL, then confirms a nested project detail route does not participate in page-level swipe navigation.

**State:** Test implementation added; latest CI run pending. This is emulated Chromium touch coverage and does not replace physical-device/browser confirmation.

## 17. PE-037 public media lifecycle test coverage

Added a backend Node test that exercises the public media route through the API handler with a controlled database adapter. It asserts the one-day cache header, nosniff, sandbox CSP, public/unlisted visibility, active lifecycle and linkage to published content. An ineligible/missing media record returns the same 404 result.

**State:** Handler-level tests implemented; latest CI pending. CDN invalidation, replacement immutability and actual browser/CDN cache behavior remain open. No cache policy or media record was changed.

## 18. PE-004 computed theme token acceptance

The bilingual route matrix now asserts computed brand primitives for every captured route, locale, theme and viewport. It expects the approved dark navy/blue/gold values and the approved light navy/blue/gold values. This closes the gap between source-level token scans and actual browser-resolved root token values.

**State:** Implemented; latest CI pending. Full component contrast, selector collision and manual visual parity review remain open.

## 19. PE-005 CSS cascade regression

A read-only CSS cascade contract test now enforces the five root App Router stylesheet imports in their documented order, the two linked public stylesheet order, stylesheet existence and local @import resolution. It runs in the integrated build and as a separately named CI step.

**State:** Implemented; CI pending. This is not a selector-level duplicate/conflict graph and does not authorize stylesheet consolidation.


## Latest implementation ledger — 2026-12-21

The authoritative task register now records 44 IMPLEMENTED, 1 VERIFIED and 1 BLOCKED (46 total; no Planned tasks). These are implementation labels, not a statement that all verification gates have passed.

Additional source changes included in the latest candidate:
- Public shell ownership contract and automated source regression.
- Public asset dependency graph scanner and asset-retention policy; no assets were deleted.
- Shared localized canonical/hreflang behavior for credential detail routes and legacy certificate detail paths.
- Public entity taxonomy separating organizations, educational institutions, independent collaborations and projects.
- About professional-track section navigator across six sections, with responsive horizontal scrolling, visible keyboard focus and sticky-header anchor offset.
- Regression assertions for the About section navigation and existing responsive CV/track behavior.

Latest candidate SHA: `52de3446e7e65bbe9a02b5cb0b2e65962772eaab`.

Latest-head quality workflow is queued. Do not claim a successful build, test suite, deployed crawl, full accessibility conformance, physical-device acceptance, or release readiness until the corresponding evidence is attached and reviewed. PR #206 remains Draft, open, unmerged and undeployed. The single blocked task still requires authoritative source evidence before classifying Endlover more specifically.


---

## Final execution checkpoint — 2026-12-24

### Deployed and confirmed
- PR #209: [merged](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/209).
- Merge commit: `74dc1c770db77cccb75c5634773f6a49bd445ed3`.
- Production deployment: [Vercel deployment](https://vercel.com/mghalaosimi-webs-projects/mghalaosimi-web/GMhgHu8DXmG3XFn7syNr7uC5Xevi) — ID `dpl_GMhgHu8DXmG3XFn7syNr7uC5Xevi`, state `READY`, target `production`, source `main` at the merge SHA.
- Production alias: https://mghalaosimi-web.vercel.app.
- EduNivora is listed independently in institutional discovery and is not counted as an M.GH.AL organization branch.

### Tested (scope and caveats retained)
- PR #209 quality run [51212724243](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51212724243) and verification run [51212724238](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51212724238) passed.
- Playwright evidence: 280 screenshots across 13 routes, Arabic/English, dark/light, five viewport widths, plus Labs modal states.
- On candidate `effbe6f48d38261587e13204a10bd1ecebd9e9f6`, axe-core reported zero violations across 104 combinations; 52 local performance measurements yielded LCP P75 244ms and CLS max 0.089. These are lab data, not field data; INP/CrUX was not available.
- Live OpenSEO crawl: 50/50 fetched pages returned HTTP 200, limited to 50 of the 111 submitted URLs.
- Live Lighthouse: 17/20 completed; three timed out. Some sampled mobile LCP values exceeded 2.5s; INP was not returned.

### Not merged / blocked
- PR #210 remains open and unmerged. [Quality run 51496378749](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378749) failed in the content acceptance capture at `scripts/capture-content-matrix.mjs:106`, where the contact-form simulated error-state text assertion did not match. [Projects Center run 51496378808](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378808) passed. This is a real required-check failure; the PR is not safe to merge until corrected and revalidated.
- Manual screen-reader/keyboard review, field INP, stable throttled performance runs, and the full 111-URL live crawl remain unverified.
- SEO editorial follow-ups: 10 meta descriptions over 160 characters, 5 under 70, 3 titles over 60; no unverified copy was added.
- Search Console had processed the sitemap without warnings/errors, but the checked institutional URLs were not yet known to Google at the inspection time.

### Change governance
This checkpoint is documentation-only and is recorded on branch `docs/public-experience-closure-2026-12-24`. It does not alter application code or trigger a production release. No database, migrations, secrets, DNS, admin, WAYNAH, or mghal-research changes were made. The remaining work is explicitly left open rather than represented as complete.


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

Independent audit checkpoint — 2026-12-24 20:36 +03:00

## Current state

- Production remains `READY` at `74dc1c7` via deployment `dpl_GMhgHu8DXmG3XFn7syNr7uC5Xevi`; this checkpoint did not deploy.
- PR #209 merged successfully.
- PR #210 remains open. Quality workflow [51496378749](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378749) failed at the aggregate acceptance gate; Projects Center workflow [51496378808](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378808) passed. The quality job shows the integrated acceptance, route captures, responsive captures and artifact uploads completing before the final aggregate gate; one collected evidence group was marked failure. The summary returned by the connector does not identify which group. Do not attribute this latest failure to the previously observed contact error assertion without inspecting the artifact's detailed summary.
- PR #204 remains open and divergent from current main (7 ahead / 21 behind; merge base `1bb974f...`; GitHub reports non-mergeable). Previous passing checks apply to its older head only. Do not merge.
- Documentation branch is 8 commits ahead, 0 behind main and contains only four docs. PR #211 is open Draft and unmerged.

## Additional live discovery observations

A fresh web search on 2026-12-24 surfaced production-indexed `/en`, `/institutions`, `/en/about`, `/resume`, and credential detail pages. The English homepage presents EduNivora as an independent joint education/technology initiative. The indexed `/institutions` page describes Endlover as a joint institution. This is a content-governance review item: verify the primary evidence and intended taxonomy before changing the label. Search snippets do not prove every live route is healthy or fully indexed.

## Remaining acceptance blockers

1. Identify the exact failed PR #210 acceptance subgroup from the run artifact and resolve it; rerun all required checks on one immutable SHA.
2. Reconcile PR #204 against current main, resolve conflicts safely, and rerun its complete CI matrix before considering merge.
3. Complete manual keyboard and screen-reader review.
4. Obtain repeatable throttled/field performance evidence including INP; optimize routes with mobile LCP over target.
5. Run the full sitemap crawl and inspect current Search Console URL indexing state.
6. Verify Endlover's classification against primary evidence.

No database, migration, secret, DNS, admin or production deployment change was made.
