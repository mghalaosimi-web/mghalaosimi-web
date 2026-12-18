# M.GH.AL — Engineering Execution Ledger

**Governing roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md)  
**Document ID:** MGHAL-EXECUTION-LEDGER-001  
**Updated:** 2026-12-18

This ledger tracks evidence and implementation state. It does not replace or redefine the canonical roadmap.

## Program status

| Phase | Status | Evidence / next gate |
|---|---|---|
| Phase 0 — Baseline, repository reconciliation & evidence freeze | IN PROGRESS | [Phase 0 baseline report](PHASE0_BASELINE_REPORT_2026-12-18.md); docs PR #164 and test-remediation PR #165 are open; remaining gates listed there |
| Phase 1 — Product requirements & architecture specification | NOT STARTED (PREPARATORY DRAFTS ONLY) | As-is/target architecture, infrastructure, security boundary and content governance drafts are prepared in PR #164; formal Phase 1 starts only after Phase 0 acceptance |
| Phase 2 — Repository governance & engineering foundation | NOT STARTED | Depends on Phase 0/1 decisions |
| Phase 3 — Data model, dictionary & content provenance | IN PROGRESS (FOUNDATION EVIDENCE) | [Schema dictionary](../database/SCHEMA_DICTIONARY_2026-12-18.md) captured for Production and Staging; sensitivity, provenance and canonical relationship review remain |
| Phase 4 — Database migration governance & recovery | BLOCKED BY EVIDENCE GAPS | Duplicate 0006 source confirmed; canonical manifest and restore drill not yet established |
| Phase 5 — Authentication, owner recovery & RBAC | NOT STARTED | Safe authenticated owner acceptance remains |
| Phase 6 — CMS core & content lifecycle | NOT STARTED | Current static admin shell and API require end-to-end acceptance |
| Phase 7 — Core identity & CV modules | NOT STARTED | Reconcile code-backed, database-backed and approved identity records |
| Phase 8 — Projects, repositories & ownership | NOT STARTED | Reconcile 19-project catalogue and unmerged catalog branch |
| Phase 9 — Organizations, institutions & ecosystem graph | NOT STARTED | Reconcile existing records and branch-only changes |
| Phase 10 — Credentials, education & skills | NOT STARTED | Reconcile main vs staging records and external evidence |
| Phase 11 — Research, publications & knowledge workspace | NOT STARTED | Separate planned, active, submitted and published work |
| Phase 12 — Labs, media, diaries & stories | NOT STARTED | Verify media lifecycle and editorial management |
| Phase 13 — External integrations | NOT STARTED | Inventory connected accounts and authorized scopes |
| Phase 14 — Search, SEO & discoverability | NOT STARTED | Current production and Search Console evidence required |
| Phase 15 — Accessibility, responsive UX & design system | NOT STARTED | Current-main browser baseline required |
| Phase 16 — Security, performance & reliability | NOT STARTED | Threat model, current metrics and restore proof required |
| Phase 17 — Full integration & regression | NOT STARTED | Depends on modules being individually accepted |
| Phase 18 — Production readiness & controlled release | NOT STARTED | Explicit owner approval required |
| Phase 19 — Continuous engineering & product evolution | CONTINUOUS | Begins after release and remains ongoing |

## Initial evidence records

| Evidence ID | Area | Observation | Status |
|---|---|---|---|
| E-001 | GitHub | Main HEAD is `23854200ebc3eb8ae3a48abe0a213a1d1ac50af4` | VERIFIED |
| E-002 | Roadmap | PR #163 contains only the canonical roadmap file and remains open | VERIFIED |
| E-003 | Branches | 172 non-main branches compared: 146 diverged, 24 behind, 2 ahead | VERIFIED; disposition ongoing |
| E-004 | Pull requests | 25 open PRs inspected; old and overlapping work remains | VERIFIED; detailed patch matrix ongoing |
| E-005 | Runtime | Next.js 15.5.29, React 19.1.2, TypeScript 5.8.3, pg 8.23.1 | VERIFIED |
| E-006 | ORM | No Prisma schema/dependency in current main | VERIFIED |
| E-007 | Neon Production | 31 public tables and 13 migration ledger rows | VERIFIED READ-ONLY |
| E-008 | Neon Staging | 40 public tables and 22 migration ledger rows | VERIFIED READ-ONLY |
| E-009 | Migrations | Duplicate 0006 filename with different contents across two directories | VERIFIED |
| E-010 | CI | Main HEAD workflow run 50125680935 failed at content screenshot matrix | VERIFIED |
| E-011 | Vercel | Latest READY production deployment in captured list serves commit 236fca; latest attempt for ed98 is ERROR | VERIFIED METADATA |
| E-012 | Recovery | Backup branches exist, but restore drill not evidenced | UNVERIFIED |
| E-013 | Schema | Live schema dictionary generated: Production 31 tables/239 columns/100 constraints/73 indexes; Staging 40 tables/416 columns/139 constraints/92 indexes | VERIFIED READ-ONLY |
| E-014 | API/CMS | Source-level route inventory captured; current main exposes 8 generic admin resources and 7 public resources; new staging catalog tables are not yet in those allow-lists | VERIFIED SOURCE; END-TO-END UNVERIFIED |
| E-015 | Production smoke | Health and readiness return healthy/connected; owner bootstrap status says owner exists and rotation not required | VERIFIED READ-ONLY |
| E-016 | Public routes | Main public routes extracted successfully; `/institutions` returns 404 on the canonical live alias despite the route existing in main | VERIFIED LIVE MISMATCH |
| E-017 | Render | 23 services inventoried; 16 M.GH.AL services remain active, including main-branch `mghal-official` static deployment | VERIFIED READ-ONLY; RETIREMENT NOT AUTHORIZED |
| E-018 | Render secrets scope | Active Node/Postgres preview exposes names of DB/bootstrap env keys; no values read and target DB scope remains unknown | BLOCKED ON OWNER/ENVIRONMENT SCOPE REVIEW |
| E-019 | Vercel secrets metadata | Encrypted Production/Preview DATABASE_URL records flagged readable-secret; no values decrypted | VERIFIED METADATA; SECURITY REVIEW REQUIRED |
| E-020 | Google OAuth | Production public config endpoint reports enabled=false; only preview-scoped client secret is present | VERIFIED READ-ONLY; PRODUCTION OAUTH NOT ENABLED |
| E-021 | Content catalog | Read-only counts show 21 vs 26 projects, 21 vs 39 skills, 33 certificates in both but source_key only in Staging, and new catalog tables only in Staging | VERIFIED COUNT-LEVEL; ROW RECONCILIATION OPEN |
| E-022 | Credential identity | Staging `source_key` maps all 33 IDs from `credentials-data.ts`; Production lacks this column | VERIFIED STAGING MAPPING; PRODUCTION MIGRATION NOT APPROVED |
| E-023 | Project catalogue | 19 code slugs vs 19 Staging-visible rows, but `fixtrack` is code-only and `abdulmalik-erp` is Staging-only visible | VERIFIED SET DIFFERENCE; OWNER/CONTENT REVIEW REQUIRED |
| E-024 | Open PR patches | Complete patch sets retrieved for all 25 baseline open PRs; file footprints and overlap groups recorded | VERIFIED FILE FOOTPRINT; SEMANTIC REVIEW OPEN |
| E-025 | CI remediation | One-file portrait assertion fix in PR #165, marked Ready for Review; no CI run yet for the exact PR head | IMPLEMENTED; TEST PENDING |
| E-026 | New branches | Documentation branch (56 ahead) and test-fix branch (1 ahead) created after baseline; both compared to main and remain unmerged | VERIFIED BRANCH STATE |

## Task status vocabulary

Use only the canonical roadmap statuses:
- NOT STARTED
- IN PROGRESS
- BLOCKED
- IMPLEMENTED
- TESTED
- READY FOR REVIEW
- MERGED
- DEPLOYED
- VERIFIED

A status must be supported by the relevant code, database, test, PR, deployment or operational evidence. A merge or successful build alone is not proof of live behavior.

## Safety boundary

No merge to `main`, production deployment, production database migration, destructive database action, branch deletion, secret change or account permission change is authorized by this ledger.

## 2026-12-18 — continuation checkpoint

- Re-queried GitHub branches: 175 refs total, 174 non-main. Original 172-branch baseline comparison retained; both new Phase 0 branches compared separately against main.
- Re-queried open PRs: 29. Current disposition table recorded in PR_DISPOSITION_REGISTER_2026-12-18.md.
- Re-read Production and Staging migration ledgers using SELECT only: 13 and 22 rows respectively; no database writes.
- Added cross-engine 0006 collision evidence and high-impact PR semantic review; no historical SQL altered.
- No PR merge, production deploy, secret access/change, infrastructure deletion, or branch deletion occurred.


## CI acceptance gate — 2026-12-18

- Inspected the exact Next.js quality workflow from the PR #165 branch.
- Confirmed pull_request target filter includes main; no workflow_dispatch is defined for this workflow.
- The exact PR #165 head has no GitHub Actions run; Vercel reports build-rate-limit.
- The 9-route bilingual content matrix is configured for 3 viewports and 2 themes/locales, plus Labs modal interaction checks; no successful run/artifact was produced in this session.
- No CI workflow was altered or manually bypassed.


## Live CI refresh — 2026-12-18 22:52 +03

- PR #164 exact head: `6a7fde21e26e10dc1fc5250a677f33848e3da296`.
- GitHub Actions run 50375731627 (run 1852) is now present. At the latest job snapshot, dependency/security audits, project/API/SEO tests, lint, typecheck and Next.js build had completed successfully; browser capture steps were still running. Overall workflow status remains IN PROGRESS, not PASS.
- PR #165 exact head `63d855dd47470d8a26f559a970739dbffdc10451` still has no Actions run returned for its pull_request event.
- Vercel deployment checks on both PR heads report the provider build-rate-limit error; this is not a GitHub Actions test result.
- This live observation supersedes the earlier no-run observation for PR #164. No merge, deploy, database write, secret change or infrastructure mutation was performed.


## Test lifecycle decision — 2026-12-18

The canonical roadmap PR #163 now records the approved execution policy in commit `e0b21eb8dbfbb079060fb737f9b8846618d5282a`:

- Run the comprehensive Phase 0 baseline once against its exact frozen candidate; preserve the logs and artifacts.
- Do not repeat the entire baseline suite at the start of each later phase.
- For each change, run focused tests for changed behavior, directly affected contracts, dependent modules and identified risks.
- Run shared critical-journey smoke tests only where the change can affect those journeys.
- Keep security, dependency, accessibility, SEO, performance, migration and recovery checks proportionate to the changed risk; recurring operational checks remain scheduled.
- Run one integrated acceptance suite against the final release candidate before release approval.
- Reopen a baseline gate only when new evidence invalidates the frozen baseline or reveals a systemic safety/reliability concern.

This is a test-selection policy, not a waiver of quality checks. The in-flight Phase 0 run remains the current baseline attempt and must finish before its outcome is frozen.


## Phase 0 evidence refresh — 2026-12-18

- Current main head observed: 05c61ffa03c70fd621fda14bfe410cd6f956010e. PR #166 merged at 2026-12-18 20:07:34Z (merge commit a4d2f473c10d1e1c9cd21a44b5e5e4efd01f71b1); the subsequent main commit records the independent admin Worker and CORS state.
- Current branch inventory: 177 refs including main (176 non-main); 29 open PRs. Four branches created after the earlier 172-branch comparison were separately compared with current main. The Phase 2 documentation branch remains isolated.
- Production migration ledger re-read: 13 rows. Staging migration ledger re-read: 22 rows. First 13 rows match exactly; Staging has nine additional rows 0014–0022. No database writes were issued.
- Recomputed source-file SHA-256 digests for the PostgreSQL migration artifacts and legacy files. PostgreSQL sources 0006–0013 were identified by matching the source-embedded checksum labels to the live ledger. Staging migrations 0014–0022 match source labels on branch feat/mghal-content-catalog-unification (head 1da6a7025169141ba2481f000845a1060bbe07c4); that branch is 107 ahead / 2 behind main and changes 55 files.
- The 0001–0005 ledger lineage is not fully attributable to PostgreSQL source artifacts. The old 0004 D1 file uses BLOB; the PostgreSQL baseline and live databases contain media.blob_data BYTEA. The D1 account database list is empty. No D1 resource was created.
- No canonical migration runner was found in root/backend package scripts, the quality workflow, or the active API handler/runtime. The actual historical runner/operator sequence remains unproven. No restore drill evidence was found; the immutable migration manifest remains incomplete.
- CI run 50376435533 on exact PR #164 head 2d2d893d90773ac3172a43ab405cbc064861ff34 failed at the deferred duplicate portrait assertion. PR #165 exact head 63d855dd47470d8a26f559a970739dbffdc10451 still has no GitHub Actions run; Vercel reports build-rate-limit only.
- Main run 50378595655 on 05c61ffa03c70fd621fda14bfe410cd6f956010e failed during repository checkout due GitHub connection errors/HTTP 503; application tests did not start.
- Vercel production deployment dpl_HvtZSV3rwaSTVSWPxQNGXSjhuU9c is READY on source commit 236fca5956be1687869b2891c0270fda3aa8ded9. Read-only /api/health and /api/ready both returned HTTP 200 with database connected.
- Cloudflare API confirms mghal-admin Worker exists with ASSETS binding and workers.dev enabled; previews disabled; D1 database list empty. Browser acceptance remains outstanding.
- Search Console sitemap: 95 web and 20 image URLs submitted, zero warnings/errors, but provider reports zero indexed while direct URL inspection marks six key public routes indexed. Finalized Web performance 2026-11-20 to 2026-12-15: 107 impressions, 17 clicks, CTR 15.89%, average position 7.94.
- Current live /institutions is 404 while its page source exists on main and Google says URL unknown. Credential detail pages under /credentials/[slug] still declare /certificates/[slug] canonical, contrary to the intended /credentials route contract.
- Phase 0 remains OPEN. No PR was merged by this audit update; no production deployment, database write, secret read/change, infrastructure deletion, or branch deletion was performed.


## Additional Phase 0 checks — 2026-12-18

- Read-only schema diff: Staging br-plain-thunder-b9zubygw versus Production br-morning-cherry-b9l25msz. Staging contains nine additional catalog tables (Credly wallet, institutions, institution people/repositories, learning progress, organizations/repositories, profile links, resume sections), extensive localized credential/achievement/education/profile/skill/project columns, new foreign keys, indexes and runtime grants. This is structural drift in addition to ledger rows 0014–0022.
- Staging was created from Production at parent timestamp 2026-12-18T16:16:50Z. Both branches are currently ready; Production remains default/primary. No schema change was made.
- Neon snapshot inventory: one manual snapshot, pre-social-migrations-2026-12-05, created 2026-12-04T22:38:24Z from Production. No automatic snapshot schedule was returned for Production or Staging. No restore drill/restore acceptance evidence exists; no restore was attempted.
- Structured PostgreSQL endpoint log search for _mghal_migrations over the last seven days returned no matches on either branch. This is a telemetry limitation, not proof that migrations were never executed.
- Static admin origin fetch returned the Arabic entry page with noindex,nofollow,noarchive. /api, /api/health and /login returned 404; source rejects /api and serves only ASSETS. Authenticated login, browser CORS, RBAC and CRUD remain unverified. No owner token or secret was read.
- PR #164 exact head 9b3ccaeca8653b71fba09debcc9f87086cb3141a run 50379952727 failed again at the duplicate portrait assertion: official 337×337 asset loaded, deferred duplicate with empty src did not. PR #165's test-only fix remains unverified (no Actions run on exact head 63d855dd47470d8a26f559a970739dbffdc10451) and is not present in PR #164.
- Phase 0 remains OPEN. No DB writes, restore, production deployment, PR merge, branch deletion, secret read/change, or infrastructure deletion occurred.


- Test-harness correction applied on the Phase 0 evidence branch: commit 4ad36be58e7e17a4d322321c816d678003891336 changes only the homepage portrait assertion to require at least one loaded approved official image, tolerating an unloaded deferred duplicate. No application code changed.
- Exact-head GitHub Actions lookup for 4ad36be58e7e17a4d322321c816d678003891336 returned no workflow run. PR #164 remains draft/open. Test correction is not CI-verified; Phase 0 remains open.
