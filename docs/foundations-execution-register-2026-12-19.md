# M.GH.AL Foundations Execution Register

## Evidence snapshot — 2026-12-20

**Authority:** `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md` v2.0.0 on `main`.  
**Scope:** Phases 0–5. This is supporting execution evidence, not a competing roadmap.  
**Current main:** `c0480525b86b5ec5c3d029bd5aef599643553494` — PR #196 merge.  
**Status semantics:** NOT_STARTED / IN_PROGRESS / BLOCKED / IMPLEMENTED / VERIFIED. VERIFIED requires evidence from the exact source or environment being described.

## 1. Live baseline

| Item | Observed state | Evidence / consequence |
|---|---|---|
| GitHub main | `c0480525b86b5ec5c3d029bd5aef599643553494` | PR #196 is merged into main. |
| Main CI | Successful | GitHub Actions run #50543966928 on the exact main SHA; dependency install, audits, scripted tests, lint, TypeScript, build, and acceptance captures completed. |
| Open PR search | 33 PRs returned | Search result is a working inventory, not proof that all branches or every historical PR were fully reviewed. |
| PR #196 | MERGED | Admin workspaces, API handlers, role/permission structures, and migrations 0014–0026 are in main. |
| PR #201 | OPEN / DRAFT | Reconciled with main; head `aa5edf765b6b8280cc3f7181c02192ea3eeb29f6`, 8 commits ahead and 0 behind. Local build, navigation test, TypeScript, and lint passed. Current-head Vercel Preview and browser screenshot matrix remain pending. |
| PR #195 | CLOSED / SUPERSEDED | Its tests targeted obsolete top-toolbar controls absent from current main; branch retained, no code merged. |
| Vercel Production | READY on older source | Latest Production deployment `dpl_9vt89Ctp17VaqnsWmgtCBH3tRi6T`, source SHA `1053aca2dff323dbb4d32ef0e4747629813e104f`. Current main is newer. |
| Cloudflare Admin | Worker v13 active at 100% | Static admin host is separate; root and bootstrap-status endpoint returned HTTP 200. The active Worker script Git blob SHA exactly matches `cloudflare/admin-worker.mjs` in main (`e86b9bf0e60c5ffbb0f27a11c50eefc712c9be5a`). |
| Neon Production | 49 tables, 26 migrations | Live read-only query against branch `br-morning-cherry-b9l25msz`. |
| Neon Validation | 49 tables, 26 migrations | Live read-only query against branch `br-raspy-band-b9ng2i52`; all IDs/checksums match Production. |
| Schema parity | MATCH | Neon schema comparison returned an empty diff. This does not compare application data values. |
| Backup branches | Present | A ready pre-migration backup branch `br-flat-tree-b908elos` exists. No restore drill was performed. |

## 2. Deployment and runtime evidence

- Public Vercel homepage returned HTTP 200.
- Vercel `/api/admin/bootstrap/status` returned HTTP 200 with `ownerExists=true`, `available=false`, and `rotationRequired=false`.
- The same bootstrap-status endpoint through the Cloudflare Worker returned HTTP 200.
- Unauthenticated Worker requests to admin records, media, and report-export endpoints returned HTTP 401 (`UNAUTHENTICATED`).
- A request with an untrusted Origin returned HTTP 403 (`ORIGIN_DENIED`).
- These are unauthenticated smoke checks. They do not prove successful owner login, session lifecycle, role-specific CRUD, media upload, or authenticated exports.

The active Worker source SHA matches the repository file exactly; the asset bundle version remains a separate deployment artifact and was not independently hash-compared.

The active Worker script SHA exactly matches the repository's `cloudflare/admin-worker.mjs` blob SHA (`e86b9bf0e60c5ffbb0f27a11c50eefc712c9be5a`). The static asset bundle is a separate deployment artifact and was not independently hash-compared.

A production deployment was attempted once for the verified main SHA. Vercel rejected it with HTTP 402, `api-deployments-free-per-day`, and a 24-hour retry window. The CLI fallback was inspected but the sandbox was logged out of Vercel. No deployment was created and no account/billing settings were changed.

## 3. Database and migration state

- Production and validation each contain 49 public base tables and 26 migration ledger entries (`0001`–`0026`).
- The `_mghal_migrations` contract is `id`, `checksum`, `applied_at`; no `version` column exists.
- All 26 migration IDs and checksum values match between Production and Validation.
- The schema comparison is empty; both branches are PostgreSQL 17.
- Migration sources and the runner still require a full provenance/manifest review. There are 27 SQL files split across `mghal-backend/postgres` and legacy `mghal-backend/migrations`; PostgreSQL has 0001 and 0006–0026, legacy migrations has 0002–0006, and 0006 is duplicated. No canonical PostgreSQL migration runner/manifest was found. Do not replay or reconstruct historical migrations without an approved provenance plan.
- Migration 0014–0022 include catalog normalization/seeds and public content/identity data changes; 0023–0026 include administration structures, archive snapshots, and role/least-privilege work.
- No migrations, data writes, table drops, branch deletions, or backup deletions were performed during this execution.

See [Production Data Dictionary](database/PRODUCTION_DATA_DICTIONARY_2026-12-20.md) for the read-only 49-table/514-column schema snapshot.

## 4. Phase task register

| Task ID | Phase | Work package | Status | Exit evidence / remaining work |
|---|---:|---|---|---|
| MGHAL-P0-001 | 0 | Freeze main, Production, deployment, DB, and branch baseline | IN_PROGRESS | Main SHA, deployment SHA, schema, ledger, and full 213-ref ancestry inventory captured. A ready backup branch exists; restore drill and RPO/RTO evidence remain pending. |
| MGHAL-P0-002 | 0 | Reconcile Phase 0 evidence PR #164 | IN_PROGRESS | PR #164 is 113 commits ahead / 266 behind main and contains 21 files. Do not merge wholesale; extract only current, unique evidence after checking its source timestamps. |
| MGHAL-P1-001 | 1 | Consolidate product requirements and seven-domain architecture | IN_PROGRESS | Canonical roadmap is in main. PR #170 is a one-file architecture specification, 1 commit ahead / 262 behind; review for unique value before integrating. |
| MGHAL-P1-002 | 1 | Define canonical entity identity, lifecycle, visibility, provenance | IN_PROGRESS | Roadmap and current admin records establish parts of the contract. Complete a field-level ownership/source-of-truth matrix and bilingual completeness rules. |
| MGHAL-P2-001 | 2 | Branch/PR governance | IN_PROGRESS | 33 open PRs remain. All 213 branch refs were enumerated across three pages and their ancestry compared with main: 1 equal, 1 ahead-only, 27 behind-only, and 184 diverged. All open PR heads were compared; non-PR diverged branches still require unique-diff review. |
| MGHAL-P2-002 | 2 | CI and contribution governance | IN_PROGRESS | Main quality workflow passes. The workflow's branch filters do not include the PR #201 audit branch; local exact-source validation was run instead. Review protection rules and CODEOWNERS separately. |
| MGHAL-P3-001 | 3 | Production data dictionary and provenance | IMPLEMENTED — verification pending | A read-only 49-table/514-column dictionary has been generated. Review data ownership/provenance and confirm constraints against application contracts. |
| MGHAL-P3-002 | 3 | Canonical IDs, localization, and relation integrity | IN_PROGRESS | Existing constraints and localized fields are documented; cross-domain cardinality and duplicate reconciliation still need explicit review. |
| MGHAL-P4-001 | 4 | Canonical migration manifest and runner | IN_PROGRESS | Production ledger IDs/checksums match Validation. Review SQL source checksums, transaction/locking semantics, idempotency, and failure behavior. |
| MGHAL-P4-002 | 4 | Production/Validation migration divergence | VERIFIED — schema and ledger only | Both have the same 26 IDs/checksums and schema diff is empty. Application data equality is not asserted. |
| MGHAL-P4-003 | 4 | Backup, restore, rollback | BLOCKED | A ready pre-migration backup branch exists, but no isolated restore drill, RPO/RTO evidence, or rollback rehearsal was performed. |
| MGHAL-P5-001 | 5 | Authentication, sessions, owner recovery | IN_PROGRESS | Owner exists; bootstrap is unavailable and rotation is not required. Login, logout, session expiry/revocation, and recovery remain untested without an authorized owner session. |
| MGHAL-P5-002 | 5 | Role matrix and server-side enforcement | IMPLEMENTED — live verification pending | PR #196 code and CI include role/permission work. Authenticated negative/positive tests across every role remain outstanding. |
| MGHAL-P5-003 | 5 | Admin frontend/API trust boundary | IN_PROGRESS | Worker routing, bootstrap status, 401 authorization behavior, and 403 Origin rejection were observed. Production still serves older SHA 1053; authenticated E2E remains pending. |

## 5. Selected open-PR disposition

| PR | Current disposition | Reason |
|---|---|---|
| #201 | Keep Draft; preview pending | Mainline reconciled and source tests pass; do not merge until current-head Preview and owner review. |
| #197 | This register | Updated against the current main/production snapshot. |
| #191 | Hold; no wholesale merge | 28 commits ahead / 235 behind; touches posts, API runtime, middleware, sitemap, and shared CSS. Extract only after file-level reconciliation. |
| #172 | Hold; no wholesale merge | 43 ahead / 263 behind; overlaps diaries, posts, API runtime, admin JS, and timeline. |
| #169 | Historical/supporting doc; reconcile | 8 ahead / 262 behind; snapshot dated 2026-12-18. |
| #170 | Supporting architecture spec; review | 1 ahead / 262 behind; compare with the canonical roadmap before integration. |
| #164 | Hold; no wholesale merge | 113 ahead / 266 behind; large documentation bundle based on older state. |
| #165 | Hold pending asset/test review | Single screenshot assertion change; verify the exact approved portrait asset before integrating. |
| #87, #134 | Hold; no wholesale merge | Old credential/SEO branches are substantially diverged and overlap current routes/SEO sources. |
| #195 | Closed as superseded | Current admin shell deliberately lacks the controls assumed by the PR tests. |
| #12 | Historical chain; preserve branch | 644 ahead / 990 behind; 102 files. Old platform/credentials chain; do not merge wholesale. |
| #4 | Historical; preserve branch | 4 ahead / 996 behind; static HTML credential-gallery changes superseded by current Next.js routes. |
| #115 | Hold for asset provenance | 57 ahead / 332 behind; profile portrait and SEO changes; verify against the latest approved portrait before extraction. |
| #109 | Hold for focused extraction | 14 ahead / 338 behind; Google-backed follow CTA; unique intent, but old API/runtime base. |
| #111 | Hold; regenerate if still wanted | 1 ahead / 338 behind; 67 changed files include generated static output; do not merge generated artifacts wholesale. |
| #85 | Hold for focused extraction | 11 ahead / 383 behind; community/follow cards and engagement API changes. |
| #83 | Historical UX proposal; preserve | 4 ahead / 383 behind; mobile navigation/theme/back behavior predates current navigation contract. |
| #78 | Hold for focused review | 7 ahead / 389 behind; accessibility and credential asset changes. |
| #72 | Hold for focused review | 11 ahead / 400 behind; mobile navigation and touch-target changes. |
| #70 | Hold for focused review | 40 ahead / 400 behind; Figma audit and project-cover assets; verify against current content ownership. |
| #47 | Supporting plan; reconcile | 9 ahead / 467 behind; Knowledge Hub documentation plus old SEO/middleware changes. |
| #41 | Historical migration; preserve | 147 ahead / 468 behind; legacy static-HTML-to-React migration is superseded by the current Next.js App Router. |
| #31 | Historical recovery docs; preserve | 16 ahead / 616 behind; recovery report based on an old backend branch. |
| #26 | Historical backend transition; preserve | 16 ahead / 665 behind; old Worker/Node backend and workflow changes; review only if a unique test remains relevant. |
| #22 | Historical styling proposal; preserve | 32 ahead / 927 behind; old static HTML/CSS branding. |
| #21 | Historical styling proposal; preserve | 21 ahead / 927 behind; old static HTML/CSS reference styling. |
| #16 | Hold for unique-diff review | 692 ahead / 990 behind; Google identity linking on an old branch chain. |
| #15 | Hold for unique-diff review | 664 ahead / 990 behind; social engagement on an old branch chain. |
| #14 | WIP; preserve, do not merge | 651 ahead / 990 behind; AI provider foundation and legacy Worker integration. |
| #11 | Historical deployment chain; preserve | 485 ahead / 990 behind; old dual-platform/static deployment architecture. |
| #10 | Historical redesign; preserve | 478 ahead / 990 behind; old static public-experience redesign. |
| #9 | Historical redesign; preserve | 361 ahead / 990 behind; old static public-experience redesign. |
| #8 | Historical platform chain; preserve | 323 ahead / 990 behind; old static platform build. |
| #5 | Historical portfolio baseline; preserve | 216 ahead / 990 behind; old static portfolio and Cloudflare D1-era implementation. |

No GitHub branches were deleted. The full branch name/ancestry table is appended in Appendix A. The 27 behind-only branches contain no commits unique to their branch relative to main; the 184 diverged branches remain preserved pending content-level review. No bulk merge or close was performed.

## 6. Remaining blockers and next actions

1. Wait for the Vercel daily deployment limit to reset, then create one deployment from the verified current `main` SHA. Do not retry before reset.
2. Obtain an authenticated owner session through the normal sign-in flow to run positive CRUD, role, media, archive/restore, export, survey, and audit-log E2E tests.
3. Review the 184 diverged non-PR branches by unique diff and dependency; retain the 27 behind-only historical refs without deleting them.
4. Perform a safe Neon backup restore rehearsal in an isolated branch; document RPO/RTO and rollback.
5. Recover and review the complete 0001–0026 migration source provenance, then design a single idempotent PostgreSQL runner with explicit checksum/locking semantics. Do not replay any applied migration.
6. Run the current-head PR #201 browser screenshot matrix once a current Preview can be created; keep the PR Draft until then.

## 7. Execution safety record

This snapshot includes read-only database inspection, GitHub branch/PR inspection, CI evidence review, HTTP GET smoke tests, and local build/test runs. It includes no production database writes, migration application, secret changes, permission changes, infrastructure deletion, or production deployment.


## Appendix A — Complete GitHub branch ancestry inventory

The following TSV contains all 213 remote branch refs, their commit counts ahead/behind current `main`, and the merge-base SHA. It is an ancestry inventory only; it does not authorize merging or deleting divergent branches.

```tsv
branch	ahead	behind	merge_base
audit/frontend-ecosystem-redesign-2026-12-20	9	0	1bf89a92e1f9aea9ffb7269ea11f353eb12c349a
audit/phase1-mghal-arfat-2026-11-08	16	665	0e13a95e4b01538f825ada7db064a9b1d40ce670
audit/seo-indexing-images-2026-12-05	1	354	66a37c3418a9929ff5879a5c4de389a951d229fd
backup/pre-credential-audit-2026-11-07	0	859	4652cb95547fc6c528bf8e063e052bdc9c9bcdf6
backup/pre-static-credential-project-audit-2026-11-07	31	927	eb67a14c07bb547b4e4636c03a580148d5b9dbda
chore/main-phase1-cleanup-2026-11-12	1	926	fdfea351455227f44e7f92e82166bfa7bdc5e1fe
chore/phase1-cleanup-operational-2026-11-12	0	508	994fa3eddd6d243b9416736d1aeb606a085e25ce
chore/phase1-credential-release-reconciliation-2026-11-13	19	475	649aadb3da0e1bf8ad63260297b76e21fc826ed5
chore/unify-public-identity-2026-11-06	1	971	d7378bffeb55ca957829995fb4fee8355181d792
content/profile-photo-library-2026-11	9	927	eb67a14c07bb547b4e4636c03a580148d5b9dbda
design/arfat-inspired-ui-2026-11-07	0	952	3b046095bd46bd2db3b42c0a512528978ec0daf4
design/complete-reference-parity-2026-11-07	22	930	83201dafc5627f17aef09238025a0c5ba68b68f6
design/extra-reference-styling-2026-11-07	21	927	eb67a14c07bb547b4e4636c03a580148d5b9dbda
design/reference-details-followup-2026-11-07	0	928	cf0611ea878851f75f35f852919d0b691cb12c5c
docs/add-organization-links-2026-12-10	1	336	dae211bf28c65d8cee96e1f556abb49528ec1e59
docs/cloudflare-admin-version8-2026-12-19	1	228	a68281f3fb2476ebaed905c51a47ef127a582d55
docs/continuation-audit-2026-12-03	15	386	60da3d39fd6dd8e771a96eb3c6f448ea7c8977fe
docs/final-roadmap-evidence-2026-12-19	4	225	cffb52bf21396349bd4e4e42ace46212ed642eb3
docs/final-state-reconciliation-2026-12-03	11	383	a3dcb74efff66e9157b356d3aebf14955a23428d
docs/foundation-execution-register-2026-12-19	0	1	9212f72844c46f15396eb3871a2cc4bc7d188c22
docs/mghal-single-source-of-truth-2026-12-18	7	269	23854200ebc3eb8ae3a48abe0a213a1d1ac50af4
docs/phase0-baseline-architecture-2026-12-18	113	269	23854200ebc3eb8ae3a48abe0a213a1d1ac50af4
docs/phase1-final-reconciliation-2026-11-21	1	405	27e8d259d6b3fbe679b02b42a87de3aba89440b8
docs/phase1-unified-product-architecture-2026-12-18	1	265	9abb2a3b4db2e787d2354a624acff6fd317fd7d5
docs/phase2-engineering-foundation-2026-12-18	4	269	23854200ebc3eb8ae3a48abe0a213a1d1ac50af4
docs/refresh-credentials-inventory-after-phase2	1	281	543f76d77487bdfb4491e498098dcac8472fc559
docs/unified-execution-ledger-2026-12-18	8	265	9abb2a3b4db2e787d2354a624acff6fd317fd7d5
feat/about-cv-mobile-polish	32	348	3f6f44f0cf8f25329b3d95c6ea6db4478198e098
feat/about-mghal-ecosystem-identity	5	322	b46d610d68904392ebe590cc03cf4368bba08cc1
feat/about-page-v2	25	347	39e84759b6cca5e778eb04e5ccfac48aa35edc4c
feat/admin-central-control-center-2026-12-19	40	263	48ce24dc76797766b5b8c94c93fa913c5e3b54d9
feat/admin-central-control-center-2026-12-19-reconciled	12	241	d913b79da3d9b70f3173e2b63fbcf5cb2f09a2a3
feat/admin-experience-overhaul-2026-12-19	0	230	07cea0971a6939d3feee0eba7b1e81efdd4157bb
feat/admin-independent-static-host-2026-12-18	19	269	23854200ebc3eb8ae3a48abe0a213a1d1ac50af4
feat/admin-master-roadmap-v2-2026-12-19	0	4	749ab61e44144c4cb35ee0b1ad18904d395b6a6b
feat/admin-only-cloudflare-release-2026-12-19	20	225	cffb52bf21396349bd4e4e42ace46212ed642eb3
feat/admin-search-console-connect-cta-2026-12-19	3	229	6623a821fc1fd9812925206e00671d5edee34eb9
feat/admin-ui-usability-2026-12-18	1	267	05c61ffa03c70fd621fda14bfe410cd6f956010e
feat/admin-visual-system-refinement-2026-12-19	3	228	a68281f3fb2476ebaed905c51a47ef127a582d55
feat/admin-visual-system-refinement-mainline-2026-12-19	5	226	ce116348f8a82c6b3fec19986e351a85b709aa49
feat/complete-credential-detail-profiles	6	356	5b1d4346998af2d3c29ee0c41fcea2d5f5231351
feat/complete-project-catalog-19-repos-2026-11-14	13	471	f483a75ed11dd356328ba37a6fde93b30ed9adad
feat/content-expansion-audit-v1	1	346	1c7ea479ca2dd21fefe5b3d3a7065601e0b99923
feat/credentials-badge-skills-final-2026-12-17	99	282	c3924b596bd336ca78f6744d1a1c2559262bf794
feat/credentials-center-design-transfer	0	360	dc538a3f216b8138dbd546567cd5fafb0ab41057
feat/credentials-complete-catalog-2026	87	282	c3924b596bd336ca78f6744d1a1c2559262bf794
feat/credentials-release-final-2026-12-17	99	282	c3924b596bd336ca78f6744d1a1c2559262bf794
feat/credentials-release-hardening-2026-12-17	89	282	c3924b596bd336ca78f6744d1a1c2559262bf794
feat/credentials-release-hardening-final-2026-12-17	98	282	c3924b596bd336ca78f6744d1a1c2559262bf794
feat/education-page-v2	8	311	eb1907a75cb2dc28c383aab60871553ca5459579
feat/global-organization-links	9	309	b246ccbd5bbec1c637034324d8eebf29f4e73f8d
feat/google-backed-follow-header-cta	14	338	8d6689e4c105873b97316e3ac5ed3105e2353fb8
feat/homepage-identity-seo-refresh-2026-12-10	22	336	dae211bf28c65d8cee96e1f556abb49528ec1e59
feat/homepage-profile-and-visual-polish	3	321	01d0b23f70a3da21aeb6726a259d5a3b563582c2
feat/institutions-edunivora-final-2026-12-19	3	238	d4795b9fb179bf9c4dbaffe3fe56fb21b647e06a
feat/institutions-edunivora-first-2026-12-19	3	238	d4795b9fb179bf9c4dbaffe3fe56fb21b647e06a
feat/journal-archive-restore-2026-12-19	5	242	6f7fe41e9f79568c3b76e0b888f6f728d300f31e
feat/journal-audit-revision-history-2026-12-19	6	244	ff1eea7a763b3941ca58d4bf11a4599e8b4689fd
feat/journal-management-lifecycle-2026-12-19	0	244	ff1eea7a763b3941ca58d4bf11a4599e8b4689fd
feat/labs-section-v2-2026-12-12	21	324	fd6de1ed1406f7f6e8edb161dea297dfacf0a8fa
feat/master-credentials-refresh-2026-12-17	7	283	618a70c50877f91012ec9c8895ff84e749754dd9
feat/mghal-ai-platform-free-tier-2026-11-06	651	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
feat/mghal-complete-platform-2026-11-01	323	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
feat/mghal-content-catalog-unification	107	269	23854200ebc3eb8ae3a48abe0a213a1d1ac50af4
feat/mghal-credentials-projects-expansion-2026-11-05	644	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
feat/mghal-google-identity-linking-2026-11-07	692	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
feat/mghal-knowledge-hub-2026-11-15	9	467	d5f0d4f8b90f6b0d500f3f3ff89e43f7eaffbcad
feat/mghal-phase2-experience-2026-11-08	27	665	0e13a95e4b01538f825ada7db064a9b1d40ce670
feat/mghal-social-engagement-2026-11-07	664	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
feat/mghal-ui-ux-parallel-2026-11-22	11	400	8c9763a2aaac1122bd81adff77ca9353758c94a6
feat/mghal-visual-redesign-2026-11-03	361	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
feat/mghal-visual-redesign-completion-2026-11-04	478	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
feat/node-postgres-backend-2026-11-08	0	514	db46ad892234a810d98b47f148a49bf5508f3dc2
feat/organizations-section	32	346	1c7ea479ca2dd21fefe5b3d3a7065601e0b99923
feat/organizations-section-integration	20	345	004f9416d1a86a0ccaa458994a3ad90ec048e10d
feat/phase-1-mobile-shell-theme-back	6	385	3db774cff2c6ae01d6eb4ac09be91a9855e556a4
feat/phase-1-mobile-shell-theme-back-v2	4	383	a3dcb74efff66e9157b356d3aebf14955a23428d
feat/phase-2-compact-community	11	383	a3dcb74efff66e9157b356d3aebf14955a23428d
feat/phase-3-credential-stories	25	383	a3dcb74efff66e9157b356d3aebf14955a23428d
feat/phase-3-credentials-main	27	379	f85f1620d40445839d8cae25b885319a0b1a2ae2
feat/phase-4-photo-gallery-stories	0	361	1878d6c3a387d16fb3269b6b8047828d1e881688
feat/phase-5-daily-diaries	83	361	1878d6c3a387d16fb3269b6b8047828d1e881688
feat/phase-5-project-stories-follow	96	361	1878d6c3a387d16fb3269b6b8047828d1e881688
feat/phase-5-project-stories-release	12	359	a9a0b804414001c0a63aafcc5e6d8e0f1f18c74a
feat/phase2-ux-design-system-2026-11-08	42	665	0e13a95e4b01538f825ada7db064a9b1d40ce670
feat/phase7-cv-record-alignment-2026-12-19	4	226	ce116348f8a82c6b3fec19986e351a85b709aa49
feat/phase7-identity-cv-central-2026-12-19	91	226	ce116348f8a82c6b3fec19986e351a85b709aa49
feat/platform-phases-1-3-2026-11-01	226	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
feat/posts-publishing-archive-2026-12-18	32	266	903f31ae6f9af62a70cfbcd3c3514b614a283c03
feat/posts-publishing-final-2026-12-19	18	238	d4795b9fb179bf9c4dbaffe3fe56fb21b647e06a
feat/posts-publishing-final2-2026-12-19	21	238	d4795b9fb179bf9c4dbaffe3fe56fb21b647e06a
feat/posts-publishing-final3-2026-12-19	22	238	d4795b9fb179bf9c4dbaffe3fe56fb21b647e06a
feat/posts-publishing-final4-2026-12-19	25	238	d4795b9fb179bf9c4dbaffe3fe56fb21b647e06a
feat/posts-publishing-final5-2026-12-19	26	238	d4795b9fb179bf9c4dbaffe3fe56fb21b647e06a
feat/posts-publishing-final6-2026-12-19	28	238	d4795b9fb179bf9c4dbaffe3fe56fb21b647e06a
feat/posts-publishing-final7-2026-12-19	28	238	d4795b9fb179bf9c4dbaffe3fe56fb21b647e06a
feat/posts-publishing-mainline-2026-12-19	17	238	d4795b9fb179bf9c4dbaffe3fe56fb21b647e06a
feat/posts-publishing-mainline-reconciled-2026-12-19	18	227	b9f9111ed43b8d84677dd60ab5fd53a1da520311
feat/professional-credentials-center	37	358	93de2e7f8cd3ced43ff008876a4a2f152b16d064
feat/profile-media-and-credentials	4	996	e0395b5db83603beef5ae0abe1cbaf0484843e71
feat/profile-photo-seo-2026-11-09	0	609	39d9b5981a1ffdf52d3f256d39eb170da256d92f
feat/project-live-deployment-links	3	271	47816d0e99b7fb1ba8c0af33ad337f7c5468a414
feat/projects-center-v2	61	350	8bf1af55cbf82ba7c16d6caa33e0bed71af307a0
feat/projects-ecosystem-catalog-v2	56	321	01d0b23f70a3da21aeb6726a259d5a3b563582c2
feat/projects-unified-cards-and-github-accounts	0	314	f45ecb9d83f0384334c36f39decce62720da2006
feat/public-pages-figma-alignment-2026-11-22	40	400	8c9763a2aaac1122bd81adff77ca9353758c94a6
feat/reference-credential-detail-pages	1	357	283e1dfdb0ccb63e773f8712ded5fd78372c5406
feat/render-project-page-tracking-2026-11-01	239	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
feat/research-section-v2-2026-12-12	4	323	28933d8c757144d01892e4e259869a6c8c9ad6b9
feat/site-experience-expansion-v1	131	346	1c7ea479ca2dd21fefe5b3d3a7065601e0b99923
feat/skills-section-v2-2026-12-12	11	326	abda61749d55acc605df7235821298579361181f
feat/ui-polish-home-follow-stories-diaries	1	351	79a9667ea10ebac039de08750b3c1c015f3d5b1b
feat/unified-timeline-feed-2026-12-18	43	266	903f31ae6f9af62a70cfbcd3c3514b614a283c03
feat/verified-project-portfolio-2026-10-31	223	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
feature/digital-identity-hub-v2	1	1015	06583fabf1eca676cd63d7f51af0e951d06ebe9f
feature/digital-identity-hub-v2-completion	35	1014	4fce125166f5fcd3d1405f13dd1570886872eea1
feature/edunivora-cofounder-institution-2026-12	1	280	d6fc2014990699a21d2908fa895702137e726ec4
feature/institutions-almanar-light-2026-12	4	279	669a6e05371c3bb6691e5fac201021bd93cc0593
feature/mghal-arfat-full-integration	0	798	8b1192127027f18d10d1a814189a2452cf8e6458
feature/mghal-audit-implementation-2026-12-17	21	296	ba0f95d310a336a9896acd953e1e934c7a9aded4
feature/portfolio-expansion	24	1016	87fa93154574997f68882114f3d82f3777ac5f4f
feature/projects-catalog	256	508	994fa3eddd6d243b9416736d1aeb606a085e25ce
fix/about-page-real-profile-photo-2026-11-14	3	473	0013d7ee9f8c4d342c3c54b3686e00e26afa142f
fix/align-localized-social-preview-test-2026-12-12	6	327	a922a3e1c32a8a0fdab684204fd38a265bc0deb0
fix/contact-experience-neon-inbox-2026-11-21	18	404	77f6c8cc25cbcaff13b937d88c9249d5ef93a6b2
fix/contact-inbox-admin-ux-2026-11-21	0	403	09014f6d3e24cf5404e642ad1d96478f6d643b67
fix/contact-inbox-hardening-2026-11-21	8	402	6d32a8f16fc24b25d30cdb86d1e4911ca3357d48
fix/contact-inbox-owner-permissions-2026-11-21	5	402	6d32a8f16fc24b25d30cdb86d1e4911ca3357d48
fix/contact-inbox-permissions-ux-2026-11-21	3	403	09014f6d3e24cf5404e642ad1d96478f6d643b67
fix/contact-inbox-polish-2026-11-21	10	401	398a9453d2536f749be89c04a97fe56da57d95c9
fix/contact-layout-stability-2026-11-20	18	462	f2a46e0d939b1888af0003ed4c4c4215f3f83456
fix/contact-responsive-mainline-2026-11-20	0	421	cae0fccdc002b72cabc908fe94359460bd99816e
fix/credential-detail-accessibility-and-issuer-assets	3	355	5d8a39cfc90114ca1689eef8782e2a7bb0b84423
fix/credentials-owner-audit-2026-11-07	11	936	3222d04d86a0693e4a81cd5b8ee17938ae336dda
fix/diaries-no-demo-public-content-2026-12-18	12	266	903f31ae6f9af62a70cfbcd3c3514b614a283c03
fix/education-canonical-build-and-sitemap-date	5	310	3cb9bcc29b53982d265a4653447413dd5f4d3cf4
fix/edunivora-independent-route-2026-12	4	276	eba0a23dcc92bb75ca74ba0334bfb5aa3668f611
fix/english-navigation-locale-preservation-2026-12-17	10	289	64803ea4055c3c989e240d75eabe2c05fa016d4b
fix/english-project-routes-hreflang-2026-11-15	8	467	d5f0d4f8b90f6b0d500f3f3ff89e43f7eaffbcad
fix/hide-private-project-pages-2026-11-14	8	470	9c94fa9d99d4fc5f34f385fdd09624fd4a2f6524
fix/homepage-content-order-and-credentials-nav	5	338	8d6689e4c105873b97316e3ac5ed3105e2353fb8
fix/homepage-institutions-section-12	3	278	7495f30e3210f4ce7299cb6b78ec318b739e627d
fix/homepage-official-portrait-png	9	333	76ce73da680e3773a9688bd76ec78f8bd34a6444
fix/i18n-legacy-static-en-2026-11-15	3	466	bfa6ac75dce55fd9452841c5cb00360919874732
fix/institution-education-identity	4	312	8ff4fbfe1f71c10a20f50af01e8d77f3379d0469
fix/institutions-direct-profile-and-edunivora-404	6	274	236fca5956be1687869b2891c0270fda3aa8ded9
fix/institutions-single-directory-with-edunivora	10	273	ed98c2f07d2f79ed985fdeba15a2868867087a82
fix/institutions-test-newline	1	272	94e96b68569e939457a259851706aab695982eb7
fix/legacy-nav-clean-urls-2026-11-20	0	423	229e6501d6795cea564aa7291bdeb7f7cc5dc0f8
fix/legacy-navigation-current-routes	10	310	3cb9bcc29b53982d265a4653447413dd5f4d3cf4
fix/live-production-verification-expectations-2026-12-17	2	290	945f9475b9deb8363a9e7a27b1d6499a920c1400
fix/mghal-dual-deploy-hardening-2026-11-05	485	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
fix/mghal-hydration-engagement-2026-11-09	11	617	648d236c689c72d8f11c0c8059da4b85d4bac75f
fix/mghal-official-light-brand-system-2026-11-07	32	927	eb67a14c07bb547b4e4636c03a580148d5b9dbda
fix/mghal-seo-discovery-rebased-2026-11-25	0	394	912400d2648b0ca70f8ffdd1409eab7f6c267485
fix/mghal-seo-indexing-audit-2026-11-22	15	400	8c9763a2aaac1122bd81adff77ca9353758c94a6
fix/nav-institutions-link-2026-12	4	277	120150cc3bf1d5b6ca549e06923c09c5c0e63276
fix/official-profile-photo-uploaded-png	5	332	7e7ebbfa287d92de18bc4b4ace3490ba6dd8150a
fix/official-profile-portrait-all-surfaces	57	332	7e7ebbfa287d92de18bc4b4ace3490ba6dd8150a
fix/organizations-acceptance-locale	21	345	004f9416d1a86a0ccaa458994a3ad90ec048e10d
fix/organizations-sitemap-lastmod	6	306	bc5a0e1a628c4a805c952b9a3c5f5919de6b1813
fix/owner-bootstrap-proxy-2026-11-06	644	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
fix/phase0-portrait-matrix-assertion-2026-12-18	1	269	23854200ebc3eb8ae3a48abe0a213a1d1ac50af4
fix/phase1-accessibility-rebased-main-2026-11-26	0	390	90d2b0c5ac262ad4e3e869356e1401903a58028f
fix/phase1-alnasr-and-credential-proof-2026-11-14	8	474	3b6d89f0356442599b11302e37b57a252422d3c7
fix/phase1-live-smoke-sitemap-2026-11-20	0	418	a04477359e66c304187ee8001be9440734e9b607
fix/phase1-postdeploy-accessibility-assets-2026-11-26	7	389	99144d9ad3c56fc205df69df79af323dbc93519a
fix/phase1-rate-limit-expiry-2026-11-21	2	422	78413e935f4e7615ded3180d69524dd704e40eae
fix/phase1-rate-limit-ssl-2026-11-20	0	415	741fc1e0c5a85eaf36a89140e69dfc81040eb89e
fix/phase1-seo-canonical-credentials-2026-11-14	13	472	0e44b884c7035716f1d10390bacbbc7df732a698
fix/phase1-uiux-seo-safe-2026-11-23	16	400	8c9763a2aaac1122bd81adff77ca9353758c94a6
fix/photos-server-rendered-indexability-2026-12	12	297	84050e26ecc9ca573a8e2c01662ac210307cd98a
fix/privacy-catalog-and-project-routes-2026-11-14	147	468	56e21827370cfb0bf498d27f3e936faaee0aacb2
fix/production-seo-live-verification	9	332	7e7ebbfa287d92de18bc4b4ace3490ba6dd8150a
fix/production-seo-routes-sitemap-2026-11-15	14	468	56e21827370cfb0bf498d27f3e936faaee0aacb2
fix/project-modal-focus-and-static-links-2026-11-26	3	393	1ef734c081f4065510e537628c07bed89f60c7d7
fix/project-story-labels-arabic	1	358	93de2e7f8cd3ced43ff008876a4a2f152b16d064
fix/projects-center-bilingual-navigation-2026-12-12	11	325	95e34dec31236379f43f00c1ae2733761acea0b8
fix/projects-organizations-ownership-separation	11	313	846755b221b0453efc27991f9605d1f38a76e771
fix/pwa-cache-stale-favicon-2026-12	1	299	6fda1edb5e934b01a4d0123837f2607bf97782fb
fix/schema-profile-image-consistency-2026-12	2	298	db278252e2dd704a52d7c59a7c4f523cb767ac3a
fix/schema-profile-image-consistency-after-main-2026-12	2	296	ba0f95d310a336a9896acd953e1e934c7a9aded4
fix/search-index-profile-consolidation-2026-12-03	11	385	3db774cff2c6ae01d6eb4ac09be91a9855e556a4
fix/seo-build-gate-2026-11-15	139	469	12fd4213584ef6ab2563dc0b22cfca3af2585111
fix/seo-build-gate-2026-11-15-v2	154	468	56e21827370cfb0bf498d27f3e936faaee0aacb2
fix/seo-canonical-clean-routes-2026-11-20	0	443	c72bde8d13650d8b1d70ebcb06202d9bcf386cd4
fix/seo-canonical-sitemap-alias	16	308	6cc8dda1dcbfc6ccdf0d335764d508e36113557b
fix/seo-clean-urls-hub-links-2026-11-20	22	462	f2a46e0d939b1888af0003ed4c4c4215f3f83456
fix/seo-clean-urls-indexing-2026-11-17	66	464	12914a8bff32913335fc7bf83e92d6ea733a3638
fix/seo-consolidate-profile-route-2026-12-03	14	388	b08744478ee05f6f829d3533bc19f8913c9f20ea
fix/seo-final-mainline-2026-11-17	8	465	1fefb8486884ea8c235f5794bddfb9bec3f671ae
fix/seo-image-sitemap-2026-11-16	156	468	56e21827370cfb0bf498d27f3e936faaee0aacb2
fix/seo-jsonld-clean-routes-2026-11-20	0	426	d227222d51c717798ad8c943d1fef09c4094f2e7
fix/seo-legacy-route-canonicals-2026-12	3	297	84050e26ecc9ca573a8e2c01662ac210307cd98a
fix/seo-page-title-template-2026-11-16	160	468	56e21827370cfb0bf498d27f3e936faaee0aacb2
fix/seo-sitemap-lastmod-2026-11-20	16	462	f2a46e0d939b1888af0003ed4c4c4215f3f83456
fix/site-quality-audit-2026-10-31	216	990	14a1892214e3e6a62ea56fd9c32c3a5f20e00faf
fix/sitemap-lastmod-after-phase1-2026-11-25	0	392	3a6dab0172227adfac8ac3b0d71c5c5c62861fbe
fix/sitemap-organizations-lastmod-2026-12	29	306	bc5a0e1a628c4a805c952b9a3c5f5919de6b1813
fix/skills-trimmed-search-state	15	308	6cc8dda1dcbfc6ccdf0d335764d508e36113557b
fix/social-admin-mobile-ux-2026-11-07	0	762	53571e379acc53aa79080246366f4382dfe23d76
fix/vercel-native-neon-api	0	531	ac21c3d0113d595ccb1dbec3dc381a8454b6d9f0
main	0	0	1bf89a92e1f9aea9ffb7269ea11f353eb12c349a
perf/enable-local-image-optimization-2026-11-20	0	421	c58959ead2d121ef0b0444e2a924170f52b655b9
recovery/phase1-history-architecture-2026-11-10	16	616	7de53f6becabee1dfaab4fa328d3cb9131ecebcf
recovery/photos-indexability-rebased-2026-12-17	6	291	ca66bd74b48b89696c87be43c9dff846bed99ca0
seo/indexing-readiness-audit-2026-12-05	6	356	5b1d4346998af2d3c29ee0c41fcea2d5f5231351
seo/indexing-readiness-audit-2026-12-05-prod-base	6	356	5b1d4346998af2d3c29ee0c41fcea2d5f5231351
seo/unified-personal-identity-2026-11-28	7	389	99144d9ad3c56fc205df69df79af323dbc93519a
test/admin-browser-theme-search-history-2026-12-19	3	225	cffb52bf21396349bd4e4e42ace46212ed642eb3
test/admin-worker-proxy-acceptance-2026-12-19	19	225	cffb52bf21396349bd4e4e42ace46212ed642eb3
vercel/install-and-configure-vercel-w-g2dsx0	1	338	8d6689e4c105873b97316e3ac5ed3105e2353fb8
vercel/install-vercel-speed-insights-ym01ha	1	338	8d6689e4c105873b97316e3ac5ed3105e2353fb8
```
