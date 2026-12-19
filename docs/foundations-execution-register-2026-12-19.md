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
| Open PR search | 34 PRs returned | Search result is a working inventory, not proof that all branches or every historical PR were fully reviewed. |
| PR #196 | MERGED | Admin workspaces, API handlers, role/permission structures, and migrations 0014–0026 are in main. |
| PR #201 | OPEN / DRAFT | Reconciled with main; head `aa5edf765b6b8280cc3f7181c02192ea3eeb29f6`, 8 commits ahead and 0 behind. Local build, navigation test, TypeScript, and lint passed. Current-head Vercel Preview and browser screenshot matrix remain pending. |
| PR #195 | CLOSED / SUPERSEDED | Its tests targeted obsolete top-toolbar controls absent from current main; branch retained, no code merged. |
| Vercel Production | READY on older source | Latest Production deployment `dpl_9vt89Ctp17VaqnsWmgtCBH3tRi6T`, source SHA `1053aca2dff323dbb4d32ef0e4747629813e104f`. Current main is newer. |
| Cloudflare Admin | Worker v13 active at 100% | Static admin host is separate; root and bootstrap-status endpoint returned HTTP 200. |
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

A production deployment was attempted once for the verified main SHA. Vercel rejected it with HTTP 402, `api-deployments-free-per-day`, and a 24-hour retry window. The CLI fallback was inspected but the sandbox was logged out of Vercel. No deployment was created and no account/billing settings were changed.

## 3. Database and migration state

- Production and validation each contain 49 public base tables and 26 migration ledger entries (`0001`–`0026`).
- The `_mghal_migrations` contract is `id`, `checksum`, `applied_at`; no `version` column exists.
- All 26 migration IDs and checksum values match between Production and Validation.
- The schema comparison is empty; both branches are PostgreSQL 17.
- Migration sources and the runner still require a full provenance/manifest review. Matching ledger values and schemas do not establish a tested restore or rollback.
- Migration 0014–0022 include catalog normalization/seeds and public content/identity data changes; 0023–0026 include administration structures, archive snapshots, and role/least-privilege work.
- No migrations, data writes, table drops, branch deletions, or backup deletions were performed during this execution.

See [Production Data Dictionary](database/PRODUCTION_DATA_DICTIONARY_2026-12-20.md) for the read-only 49-table/514-column schema snapshot.

## 4. Phase task register

| Task ID | Phase | Work package | Status | Exit evidence / remaining work |
|---|---:|---|---|---|
| MGHAL-P0-001 | 0 | Freeze main, Production, deployment, and DB baseline | IN_PROGRESS | Main SHA, deployment SHA, schema, and ledger captured. Complete a paginated GitHub branch inventory and attach backup/restore reference evidence. |
| MGHAL-P0-002 | 0 | Reconcile Phase 0 evidence PR #164 | IN_PROGRESS | PR #164 is 113 commits ahead / 266 behind main and contains 21 files. Do not merge wholesale; extract only current, unique evidence after checking its source timestamps. |
| MGHAL-P1-001 | 1 | Consolidate product requirements and seven-domain architecture | IN_PROGRESS | Canonical roadmap is in main. PR #170 is a one-file architecture specification, 1 commit ahead / 262 behind; review for unique value before integrating. |
| MGHAL-P1-002 | 1 | Define canonical entity identity, lifecycle, visibility, provenance | IN_PROGRESS | Roadmap and current admin records establish parts of the contract. Complete a field-level ownership/source-of-truth matrix and bilingual completeness rules. |
| MGHAL-P2-001 | 2 | Branch/PR governance | IN_PROGRESS | 34 open PRs returned. Selected high-impact PRs are classified below; complete all-page branch/PR inventory before declaring this task closed. |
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

Other open PRs remain preserved; no branches were deleted and no bulk merge/close was performed.

## 6. Remaining blockers and next actions

1. Wait for the Vercel daily deployment limit to reset, then create one deployment from the verified current `main` SHA. Do not retry before reset.
2. Obtain an authenticated owner session through the normal sign-in flow to run positive CRUD, role, media, archive/restore, export, survey, and audit-log E2E tests.
3. Complete the paginated GitHub branch inventory and classify every remaining branch/PR by unique diff and dependency.
4. Perform a safe Neon backup restore rehearsal in an isolated branch; document RPO/RTO and rollback.
5. Review migration runner/provenance and the 26 SQL source files without replaying any applied migration.
6. Run the current-head PR #201 browser screenshot matrix once a current Preview can be created; keep the PR Draft until then.

## 7. Execution safety record

This snapshot includes read-only database inspection, GitHub branch/PR inspection, CI evidence review, HTTP GET smoke tests, and local build/test runs. It includes no production database writes, migration application, secret changes, permission changes, infrastructure deletion, or production deployment.
