# M.GH.AL Public Experience — Planning Closure Record

> **HISTORICAL SNAPSHOT — SUPERSEDED (2026-12-21 / 2026-12-24):** Retained for audit history. PR #206 and PR #209 have since merged into `main`, and PR #210/#204 are no longer open. Current authoritative task status is tracked in [`docs/engineering/AUTONOMOUS_COMPLETION_MASTER_REGISTER.md`](engineering/AUTONOMOUS_COMPLETION_MASTER_REGISTER.md).

**Review date:** 2026-12-21  
**Branch:** `feat/public-experience-two-day-plan-2026-12-20`  
**Current branch HEAD:** see PR #206 for the live value.  
**Application source snapshot:** `33634570ee75131b74a1e639a2de3edb356d9f36`; **follow-up CI snapshot:** `05cb6ca99dab1fdb4fcf775bc59a73dc0b357078`. Later commits in this planning follow-up changed documentation only.  
**PR:** [#206](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/206) — open, Draft, unmerged  
**Decision:** **BLOCKED — PLANNING NOT CLOSED**

## 1. Scope covered

The planning work reviewed and consolidated the public website's:
- App Router structure and route entrypoints;
- shared shell, server/client boundaries and major data paths;
- CSS/token ownership and design-system governance;
- route families, navigation and user journeys;
- performance metrics, scenarios and optimization evidence requirements;
- WCAG 2.2 AA requirements and responsive/locale/theme coverage;
- content integrity, metadata, canonical/locale behavior and SEO;
- existing scripts, CI workflows and acceptance evidence;
- risks, dependencies, task priorities and release gates.

This was a planning/documentation task. No claim is made that all application behavior, database behavior, deployment settings or live performance has been exhaustively verified.

## 2. Documents reviewed

### User-designated documents
- `docs/PUBLIC_EXPERIENCE_TWO_DAY_EXECUTION_PLAN.md`
- `docs/PUBLIC_EXPERIENCE_BASELINE_AUDIT.md`
- `docs/PUBLIC_DESIGN_SYSTEM_OWNERSHIP.md`
- `docs/PUBLIC_EXPERIENCE_ARCHITECTURE_INVENTORY.md`
- `docs/PUBLIC_EXPERIENCE_ROUTE_ACCEPTANCE_MATRIX.md`
- `docs/PUBLIC_EXPERIENCE_PERFORMANCE_MEASUREMENT_PLAN.md`
- `docs/PUBLIC_EXPERIENCE_UX_VISUAL_AUDIT.md`
- `docs/PUBLIC_EXPERIENCE_ACCESSIBILITY_AUDIT.md`
- `docs/PUBLIC_EXPERIENCE_CONTENT_SEO_INTEGRITY.md`
- `docs/PUBLIC_EXPERIENCE_RISK_REGISTER.md`
- `docs/PUBLIC_EXPERIENCE_TEST_RELEASE_GATES.md` — checked on the requested branch; file does not exist (404). Existing `PUBLIC_EXPERIENCE_PHASE_GATES.md` and `PUBLIC_EXPERIENCE_TEST_STRATEGY.md` cover related material; no duplicate file was created.

### Additional planning/audit documents
- `PUBLIC_EXPERIENCE_MASTER_ROADMAP.md`
- `PUBLIC_EXPERIENCE_ARCHITECTURE_AUDIT.md`
- `PUBLIC_EXPERIENCE_PAGE_AUDIT.md`
- `PUBLIC_EXPERIENCE_DESIGN_SPEC.md`
- `PUBLIC_EXPERIENCE_PERFORMANCE_PLAN.md`
- `PUBLIC_EXPERIENCE_PHASE_GATES.md`
- `PUBLIC_EXPERIENCE_DECISION_LOG.md`
- `PUBLIC_EXPERIENCE_VERIFICATION_ADDENDUM.md`
- `PUBLIC_EXPERIENCE_TEST_STRATEGY.md`
- `PUBLIC_EXPERIENCE_TASK_REGISTER.md`
- Audit evidence: comprehensive audit, defect register, UX/visual findings, performance results, scorecard and improvement backlog.

### Source/configuration reviewed for current evidence
- `app/layout.tsx`, `app/components/SiteHeader.tsx`, `app/ecosystem-redesign.css`
- `public/assets/design-tokens.css`, `app/mghal-portfolio.css`
- `scripts/capture-about-acceptance.mjs`
- `package.json`
- Existing CI workflow run/job/step/log evidence for the reviewed HEAD.

## 3. Repository and CI state

- PR #206 is open, Draft and unmerged; branch is the requested branch; base is `main`.
- Reviewed HEAD: `33634570ee75131b74a1e639a2de3edb356d9f36`.
- Latest quality workflow [50685660233](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660233) failed at About V2 step 37 after steps 1–36 passed. Failure: the test checks all 13 nav anchors, including seven inside a closed More disclosure, as though they were visible. Source confirms the test-harness defect; actual visible clipping is not established. Subsequent organization/route-matrix evidence and artifact uploads were skipped.
- Projects Center v2 verification [50685660111](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660111) passed.
- The overall quality workflow is not green. No final comprehensive test campaign was run for this planning task.
- PR already contains earlier app/test-script changes. This planning task's intended delta is documentation only; it does not authorize modifying those application changes.

## 4. Decisions settled for implementation planning

1. Public website scope remains separate from `mghal-admin`.
2. Existing Neon PostgreSQL, API contracts and data sources are preserved; no schema/migration/new database.
3. Canonical token ownership: public design-token primitives → Next semantic aliases → legacy compatibility aliases.
4. Approved brand palette: dark `#0B1220` + gold `#D4AF37`; light `#FFFFFF`, navy `#0F2958`, blue `#1E3A8A`, orange `#E5850A`; no green decorative accent.
5. Use existing local/system font stack first; do not add font dependency before file/coverage/transfer/license audit.
6. Use page-family templates rather than a universal template.
7. Server Components by default; Client Components only for real interaction.
8. Keep current route and locale behavior until canonical/redirect matrix is verified.
9. Keep Diaries/Posts dynamic and media cache policy unchanged until freshness, authorization, lifecycle and invalidation are proven.
10. Keep original media unchanged; optimized derivatives are separate files.
11. WCAG 2.2 AA is the acceptance target, not a compliance claim.
12. No public facts, affiliations, statuses, awards, numbers or translations without evidence/review.
13. CI failures remain failures; a successful sibling workflow does not override them.
14. No merge, production deploy or release without a separate explicit owner approval.

## 5. Work completed and classified

| Area | Planning result | Classification |
|---|---|---|
| Architecture | App Router, shell, API/runtime, main data paths and style ownership documented; full transitive component and API branch map incomplete | Specified / evidence gap |
| Pages/routes | 25 App Router page entrypoints inventoried; route families and core acceptance documented; legacy static routes and all locale/canonical behavior not exhaustively traced | Partially specified |
| Design system | Token ownership and palette settled; target scale specified; computed styles and visual parity not measured | Specified / implementation required |
| UX/navigation | Six direct + seven More destinations documented; test flaw identified; mobile journeys still need runtime evidence | Specified / implementation required |
| Performance | metrics, thresholds, scenarios and median protocol specified; no LCP/INP/CLS/FCP/TTFB/bundle/waterfall results | Execution measurement required |
| Accessibility | WCAG 2.2 AA checklist and manual/automated plan specified; no complete compliance audit | Execution required |
| SEO/content | integrity and metadata contract specified; diary localization and English Institutions metadata issues identified | Implementation + runtime verification required |
| Tests/CI | test layers and commands documented; current quality workflow failed; downstream captures skipped | CI implementation and later final testing required |
| Risks | 20 risks documented; evidence gates and mitigations defined | Specified; residual risks open |
| Tasks | 46 task IDs and priority/dependency/acceptance register; PE-018 blocked on source evidence | Specified; all implementation tasks remain planned |
| Unified docs | master plan and closure record created; missing requested test-release filename confirmed absent, existing gates reused | Completed for documentation |

## 6. Open blockers — exact reasons and next actions

### B-01 — API route × method × permission × data-source matrix
**Missing:** a complete branch-by-branch mapping for all public/admin handlers, methods, authentication exceptions, permission checks, cache policy and backing data sources.  
**Why unresolved:** source addendum inventories route families and selected auth rules but explicitly says the full matrix is not exhaustive.  
**Action:** complete PE-036 from current handler source and map tests to every security boundary. Keep admin app itself out of scope; do not change auth.

### B-02 — Public media cache lifecycle
**Missing:** proof of URL/media identifier immutability, replacement behavior, unpublish/archive lifecycle, CDN cache behavior and invalidation.  
**Why unresolved:** source shows a one-day public cache header, but no runtime/CDN test proves purge or immutability.  
**Action:** PE-037; verify read-only and through existing provider behavior. Do not change TTL or content lifecycle during planning.

### B-03 — Legacy public asset reference graph
**Missing:** a machine-readable inbound-reference graph covering all 47 legacy HTML files, CSS/JS, public URLs, generated output and external consumers.  
**Why unresolved:** a simple filename inventory does not prove whether resources are referenced by deployed pages or inbound links.  
**Action:** PE-040 and PE-032; preserve unresolved assets.

### B-04 — Endlover primary-source classification
**Missing:** authoritative source evidence for the correct entity category and relationship.  
**Why unresolved:** source inspection does not establish legal/institutional status or ownership.  
**Action:** PE-018; until evidence exists, use a neutral “Organization” label and omit unsupported relationship/status claims. Do not block unrelated page planning on an invented classification.

### B-05 — Route, locale and SEO canonical matrix
**Missing:** complete route × locale × redirect × canonical × hreflang verification, including persisted English locale metadata and `/certificates` compatibility behavior.  
**Why unresolved:** route source and sampled production extraction reveal mixed cookie and explicit `/en/*` paths; one English Institutions title mismatch is observed but requires persisted-locale verification.  
**Action:** PE-001/023/033/043; inspect response metadata and direct route behavior before changing redirects or canonical URLs.

### B-06 — Browser acceptance and CI evidence resilience
**Missing:** visibility-aware retest and independent evidence/artifact retention after a capture group fails.  
**Why unresolved:** latest quality run failed at step 37; later organization and bilingual captures were skipped.  
**Action:** PE-041 repairs test assertions without weakening coverage; PE-046 isolates capture groups and preserves artifacts while keeping overall workflow failed if any required group fails. Then rerun on one fixed SHA.

### B-07 — Performance baseline
**Missing:** repeated Lighthouse/DevTools/field measurements, transfer waterfall, bundle sizes, resource count and provider metrics.  
**Why unresolved:** CI build/capture durations and source asset byte sizes are not browser performance metrics.  
**Action:** PE-026–029 and PE-044; at least three repetitions per scenario, median and spread, lab/field separation. No percentage score before evidence.

### B-08 — Read-only database query-plan evidence
**Missing:** representative diary query plan, indexes, row counts and timings.  
**Why unresolved:** no Neon query was executed; no database access or authorized production-like dataset was used.  
**Action:** PE-038 if authorized read-only access is available. No schema/index/migration change is part of this task.

### B-09 — Sitemap failure semantics
**Missing:** proof of behavior when one or both dynamic sitemap queries fail and whether the result is distinguishable from a valid empty sitemap.  
**Why unresolved:** source shows catch/fallback behavior but no DB-failure integration test was run.  
**Action:** PE-039; test partial/full failure and generated XML.

### B-10 — Owner approval
**Missing:** explicit approval of this final consolidated planning baseline and its remaining accepted risks.  
**Why unresolved:** the request authorizes the planning work but does not convert engineering evidence gaps into owner-accepted residual risk automatically.  
**Action:** owner reviews this closure record and either accepts residual items with documented limits or keeps Gate 1 blocked until they are resolved.

## 7. Formal exit checklist

- [x] Requested planning documents reviewed; missing `PUBLIC_EXPERIENCE_TEST_RELEASE_GATES.md` confirmed absent and existing phase/test documents reused.
- [x] Current branch, HEAD, PR state and CI runs verified.
- [x] High-level architecture and 25 App Router page entrypoints inventoried.
- [ ] Full transitive component dependency map and every public/legacy route acceptance verified.
- [x] Design token ownership and palette contract specified.
- [x] Target navigation model and main journeys specified.
- [x] Performance plan, target metrics and measurement protocol specified.
- [x] WCAG 2.2 AA requirements specified.
- [x] Content/SEO preservation contract specified.
- [x] Test layers, commands and release evidence specified.
- [x] Source-level API route/method/auth/permission/data-source matrix documented; runtime tests remain pending.
- [ ] Public-media cache lifecycle proven.
- [ ] Public asset reference graph complete.
- [x] Neutral “Organization” fallback selected; unsupported institutional/ownership claims excluded. (Specific classification remains PE-018 Blocked.)
- [x] Source-level route/locale/redirect map documented.
- [ ] Runtime canonical/metadata matrix verified across persisted Arabic/English locale states.
- [x] 46 tasks registered with priorities, dependencies and acceptance criteria.
- [x] Risks and implementation phase order documented.
- [x] Final master plan and this closure record created.
- [ ] Current quality CI fully green after PE-041/046 retest.
- [ ] Project owner approval of final baseline and residual risk.

## 8. Ready-to-execute handoff

The next engineer must not repeat the general audit. Start with:
1. Refresh branch HEAD and route/workflow evidence.
2. Complete PE-001 route/canonical inventory and PE-025/030/036 API/data boundary map.
3. Complete PE-037 cache lifecycle, PE-039 sitemap failure and PE-040 asset graph; do not mutate production.
4. Resolve PE-018 from primary evidence or retain neutral Organization classification.
5. Repair PE-041 and PE-046 as CI/test-infrastructure implementation tasks; preserve test coverage and artifact evidence.
6. Then start Phase 1 design-system consolidation in PE-004/005 after PE-003/route dependencies; proceed strictly by task dependencies.
7. Update task states only when commits and matching evidence exist. Run the final campaign on one immutable SHA after implementation, not during this planning closure.
8. Do not merge/deploy or change DB/admin/auth without explicit separate approval.

## 9. Non-executed work and reason

No application redesign, CSS migration, route behavior change, API modification, database query/migration, cache policy change, auth/permission change, admin deployment, asset deletion, paid service, production deployment or PR merge was performed. These actions are outside the planning-only authority.

**Final status: BLOCKED — PLANNING NOT CLOSED**

The plan is consolidated and the next work is actionable, but the formal closure conditions above are not all satisfied. No “CLOSED — PLANNING COMPLETE” declaration is issued.

### Current-HEAD CI result — `5580214b26e3f83b9a154708775f860ccddb13a6`

- PR #206 remains open, Draft and unmerged.
- Quality workflow [50687258804](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258804), run #2229: **FAILED** at About V2 step 37 with the same Arabic hidden More-menu anchor assertion at `scripts/capture-about-acceptance.mjs:78`. Steps 1–36 passed; subsequent About verification, Organizations, bilingual route matrix and artifact uploads were skipped.
- Projects Center v2 verification [50687258806](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258806), run #709: **PASSED**.
- This is the current-HEAD result; no workflow is pending. Overall quality CI is not green, and PE-041/PE-046 remain open.


---

## Post-release execution status — 2026-12-24

The earlier closure decision is historical and remains accurate for its original candidate/PR #206. The public experience has since advanced through a separate, explicitly authorized execution path.

- **Production baseline:** PR #209 merged as `74dc1c770db77cccb75c5634773f6a49bd445ed3`; Vercel deployment `dpl_GMhgHu8DXmG3XFn7syNr7uC5Xevi` is verified `READY` on the production alias.
- **EduNivora:** visible as an independent joint initiative, not an M.GH.AL branch.
- **Current outstanding candidate:** PR #210, head `ace82045fac1b570e84695d4177e61e2f5eb7d88`, is open/unmerged. Projects Center verification passed; quality workflow [51496378749](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378749) failed at the contact-form error-state assertion in `scripts/capture-content-matrix.mjs:106`. This blocks merge.
- **Automated accessibility/performance candidate evidence:** the earlier `effbe6f` candidate has 104 axe combinations with zero reported violations and 52 local production-build performance measurements (LCP P75 244ms; CLS max 0.089). These are not field Core Web Vitals and do not establish INP.
- **Live audit:** 50/50 pages fetched successfully under a 50-page crawl cap; Lighthouse 17/20 completed and showed mobile LCP above target on some sampled routes. Full sitemap coverage and INP remain unverified.

**Updated closure decision: PARTIALLY RELEASED; FINAL ACCEPTANCE OPEN.** The public production baseline is live and the EduNivora integration is released. The broader public-experience plan is not declared fully closed while PR #210 has a failing required workflow and manual accessibility/performance evidence remains incomplete. No further production deploy is warranted for this documentation update.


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

Independent audit addendum — 2026-12-24 20:36 +03:00

The latest audit reconfirmed production `READY` on main SHA `74dc1c770db77cccb75c5634773f6a49bd445ed3`; no deployment was needed. PR #209 is merged. PR #210 is open and blocked by failed quality workflow [51496378749](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378749), despite successful Projects Center run [51496378808](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378808). The job's final aggregate gate failed after all configured artifact uploads; the connector summary does not reveal which independent acceptance group failed. Do not state that the prior contact error assertion is the cause of this later run without examining its artifact details.

PR #204 is open and divergent from current main: 7 ahead / 21 behind, merge base `1bb974f...`, `mergeable=false`. Its old successful checks do not establish compatibility with current main. Recommendation: do not merge; reconcile on a refreshed branch and rerun the required matrix.

The documentation branch is 8 commits ahead and 0 behind main, changing only the four governance documents. Documentation PR #211 is open Draft and remains unmerged. The plan is not fully closed.

Fresh public search results (2026-12-24) surfaced `/en` and `/institutions`; the English homepage describes EduNivora as an independent joint initiative. The indexed `/institutions` page currently labels Endlover as a joint institution. This classification needs primary-source verification before any editorial decision. Search results are not a full route crawl. Manual keyboard/screen-reader review, field INP, full sitemap crawl and fresh Search Console URL inspection remain unavailable/unverified.
