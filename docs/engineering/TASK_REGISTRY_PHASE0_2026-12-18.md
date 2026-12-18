# M.GH.AL — Phase 0 Task Registry

**Authority:** M.GH.AL_MASTER_ENGINEERING_ROADMAP.md (PR #163)  
**Phase:** 0 — Baseline, Repository Reconciliation & Evidence Freeze  
**Snapshot date:** 2026-12-18  
**Status vocabulary:** NOT_STARTED · IN_PROGRESS · BLOCKED · IMPLEMENTED · VERIFIED · PARTIAL · FAILED  
**Rule:** This registry covers Phase 0 only. It does not create a competing roadmap or authorize changes beyond Phase 0.

| Task ID | Canonical Phase 0 task | Status | Evidence / note |
|---|---|---|---|
| MGH-P0-001 | Record current main HEAD and timestamp | VERIFIED | Main HEAD 05c61ffa03c70fd621fda14bfe410cd6f956010e |
| MGH-P0-002 | Record Vercel Production deployment and source commit | VERIFIED | READY deployment dpl_HvtZSV3rwaSTVSWPxQNGXSjhuU9c; source commit 236fca5956be1687869b2891c0270fda3aa8ded9 |
| MGH-P0-003 | Enumerate all branches with pagination | VERIFIED | 177 refs including main; 176 non-main |
| MGH-P0-004 | Compare every non-main branch with main | VERIFIED | Earlier 172 non-main comparison plus four later refs compared individually; no bulk merge/delete |
| MGH-P0-005 | Classify branch-only files and commits | PARTIAL | Branch reconciliation evidence exists; unique-work disposition still needs final review |
| MGH-P0-006 | Enumerate open PRs and head/base branches | VERIFIED | Latest inventory: 29 open PRs |
| MGH-P0-007 | Identify PR dependency chains and overlapping files | PARTIAL | PR register updated; full dependency/overlap reconciliation remains open |
| MGH-P0-008 | Classify merged, closed, stale, superseded, blocked and unique work | PARTIAL | Current disposition register updated; not all historical PRs have final owner disposition |
| MGH-P0-009 | Inspect repository tree and route map | PARTIAL | Route inventory exists; production /institutions and credential detail canonical discrepancies remain |
| MGH-P0-010 | Inspect public and admin pages | PARTIAL | Public smoke and static admin entry inspected; authenticated admin browser acceptance outstanding |
| MGH-P0-011 | Inspect API route handlers and backend modules | PARTIAL | API/runtime source reviewed; full endpoint/permission matrix remains outstanding |
| MGH-P0-012 | Inspect package scripts, workflows, dependencies and runtime versions | VERIFIED | Root/backend scripts, Node 22 workflow and quality job reviewed |
| MGH-P0-013 | Run current typecheck, lint, tests and production build where safe | IN_PROGRESS | Run 50381808394 on Phase 0 candidate; earlier steps pass, build and screenshot matrix remain |
| MGH-P0-014 | Record exact pass/fail outputs | IN_PROGRESS | Run ID, exact SHA and prior failure evidence recorded; complete latest-run outcome pending |
| MGH-P0-015 | Inspect latest Production routes with non-mutating smoke tests | PARTIAL | Key routes and health/readiness checked; /institutions 404 and credential canonical defect remain |
| MGH-P0-016 | Capture 375px/1440px screenshots for key routes/locales/themes | IN_PROGRESS | Workflow includes screenshot matrix; exact run still in progress |
| MGH-P0-017 | Read Neon schema and migration ledger read-only | VERIFIED | Production 13 rows; Staging 22 rows; schema diff captured |
| MGH-P0-018 | Inventory every SQL migration source and checksum | PARTIAL | SHA-256 mapped for current artifacts; 0001–0005 execution lineage and runner remain unknown |
| MGH-P0-019 | Inspect DB connection/deployment environment metadata without secrets | VERIFIED | Environment and readiness metadata reviewed without exposing secret values |
| MGH-P0-020 | Verify admin-owner readiness safely | VERIFIED | Prior read-only readiness indicated owner exists and rotationRequired=false; no credential values read |
| MGH-P0-021 | Inspect credential, project, organization, institution, media and research inventories | PARTIAL | Catalog counts and staged organizations/institutions/projects reviewed; full evidence reconciliation remains |
| MGH-P0-022 | Record SEO, sitemap and Search Console status | PARTIAL | Sitemap, URL inspection and performance evidence captured; conflicting indexing signals remain |
| MGH-P0-023 | Establish accessibility and performance baselines | PARTIAL | Design/accessibility audits run in CI; complete measured performance/accessibility baseline pack remains |
| MGH-P0-024 | Create evidence-backed gap register | IMPLEMENTED | GAP_REGISTER_2026-12-18.md created; gaps remain open, not accepted |

## Phase 0 completion rule

Do not advance until the baseline evidence pack is frozen, all critical branch/production work is protected, unknowns are explicit, and the Phase 0 exit gate is accepted. The comprehensive baseline suite runs once; later work uses targeted regression tests and one final integrated acceptance suite as specified in the canonical roadmap.
