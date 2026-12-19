# M.GH.AL — Production Compatibility Matrix
**Date:** 2026-12-19  
**Repository:** `mghalaosimi-web/mghalaosimi-web`  
**Candidate:** PR #196 / `feat/admin-master-roadmap-v2-2026-12-19`  
**Production Neon branch:** `br-morning-cherry-b9l25msz`  
**Validation Neon branch:** `br-raspy-band-b9ng2i52`  
**Candidate head reviewed:** `c1b3208b84710944f6191cb93ca26f30d5325706`

## 1. Decision
The candidate is **code-integratable but not yet safe to promote to Production**. The four GitHub Actions workflows passed on the reviewed head, but the live Production database and API are behind the candidate. This matrix defines the compatibility boundary and release order. It does not authorize automatic schema/data mutation.

## 2. Live compatibility snapshot

| Layer | Production | Candidate / validation | Compatibility |
|---|---|---|---|
| Git | `main` at `1053aca2dff323dbb4d32ef0e4747629813e104f` | PR #196 at `c1b3208b84710944f6191cb93ca26f30d5325706` | Candidate contains the new handlers |
| GitHub Actions | Production baseline | Node API CI, Backend CI, Next.js quality, Projects Center verification: 4/4 PASS on reviewed head | PASS for CI only |
| Neon ledger | 13 migrations, latest 0013 | 26 migrations, latest 0026 | NOT ALIGNED |
| Public tables | 31 | 49 | NOT ALIGNED |
| Candidate-only schema | Missing 18 tables plus added columns on existing tables | Present on validation | NOT ALIGNED |
| API handlers | No `handleAdminRecords`, `handleAdminMedia`, `handleAdminReports` | Present in candidate | NOT ALIGNED |
| Cloudflare Worker | v13 routes API to Vercel Production origin | Static admin UI exists; upstream lacks candidate handlers | NOT ALIGNED |
| Vercel | Current Production deployment is READY on main | Preview is SSO-protected; deployment quota check has rejected new deploy attempts | No candidate live E2E proof |

## 3. Migration compatibility matrix

| Migration | Purpose | Change class | Production action |
|---|---|---|---|
| 0014 | Public organizations, institutions, profile and repository catalog; additive columns | DDL | Preflight column/type/FK compatibility; schema-only portion may be staged |
| 0015 | Identity and public catalog population | Mixed DDL + public data upserts; duplicated BEGIN wrapper | Split forward-only DDL from reviewed seed data; never replay as-is |
| 0016 | Portfolio visibility | DDL + allow-listed project update | Verify exact target slugs and before/after values |
| 0017 | Credential source fields and learning-progress table | DDL | Validate existing certificate columns/indexes before apply |
| 0018 | Credential and learning-progress synchronization | Public data rewrite/upsert | Require row-level source/target diff and count assertions |
| 0019 | Localized project display copy | DDL + public data update | Review each affected project and values |
| 0020 | Identity and institution location | DDL + public data update | Review exact identity/institution values |
| 0021 | Unified skill catalog | DDL + seed | Reconcile duplicates and source rows |
| 0022 | Project division/ownership reconciliation | DDL + public data update | Review project-by-project ownership attribution |
| 0023 | Admin records, relations, revisions, surveys, exports, localization and media metadata | Admin DDL | Candidate admin schema; verify all FK targets and runtime contracts |
| 0024 | Reversible archive snapshots | Admin DDL | Candidate admin schema; verify archive/restore transaction behavior |
| 0025 | Administrator, reviewer and read-only roles | RBAC data seed | Compare role IDs, permission codes and existing assignments |
| 0026 | Least-privilege administrator correction | RBAC DELETE + UPDATE | Validate the six exact permission removals against approved policy |

**Critical:** 0014–0022 are not an admin-only migration batch. Do not apply 0014–0026 as one production operation.

## 4. Schema delta confirmed by Neon
The live schema comparison confirms candidate-only structures including:
- `organizations`, `organization_repositories`, `institutions`, `institution_people`, `institution_repositories`
- `resume_sections`, `profile_links`, `credly_skill_wallet`, `learning_progress`
- `admin_records`, `admin_record_relations`, `admin_record_revisions`, `admin_survey_responses`, `admin_export_jobs`, `admin_localization_entries`
- `admin_resource_archive_snapshots`, `media_admin_metadata`, `media_asset_revisions`

The schema comparison also shows added columns on existing `achievements`, `certificates`, `education`, `identity_profiles`, `projects`, and `skills`. These column deltas must be included in any staged migration review, not treated as table-only changes.

## 5. API and Worker compatibility
- The Worker currently proxies `/api/*` to the Vercel Production origin.
- That Production API does not contain the candidate records, media and reports handlers.
- Deploying the Worker or publishing the candidate UI against the old API would expose a partially functional admin panel.
- Promoting the API before its required database schema exists would cause database errors on admin operations.
- The candidate preview has not had a real authenticated owner session exercised through the Worker. Do not create a public SSO bypass link.

## 6. Required compatibility sequence
1. Resolve the canonical 0001–0013 source mapping and migration runner/checksum policy. The current manifest is a fingerprint register, not a production runner.
2. Create a fresh Production-derived validation copy when Neon branch capacity permits. The existing validation branch already contains 0014–0026 and is not a clean baseline.
3. Separate schema-only DDL from public catalog/credential/identity/project seed operations using new forward-only migrations. Preserve the historical files and their Git hashes.
4. For each data migration, generate a dry-run report of target IDs, current values, proposed values, row counts, uniqueness checks and recovery procedure.
5. Rehearse the exact ordered schema and data sequence on the clean validation copy; verify migration ledger, table/column/index/FK state, public records and RBAC assignments.
6. Configure Preview with a dedicated validation-branch database connection only. Never copy the Production database URL into Preview.
7. After Vercel quota is available, verify candidate API through the existing protected preview and Worker using an authenticated owner session; cover create/edit/publish, revisions, relations, archive/restore, exports, surveys, media lifecycle and all RBAC roles.
8. Complete backup/restore and rollback rehearsal, plus keyboard/screen-reader and WCAG 2.2 AA acceptance.
9. Only after the above gates pass: obtain explicit production-change confirmation, apply the reviewed migration sequence, deploy candidate API, verify health and authenticated operations, then update the Worker if required.

## 7. Release gate status

| Gate | State |
|---|---|
| Four GitHub Actions workflows on reviewed head | PASS |
| Candidate schema exists on validation branch | PASS |
| Production schema compatibility | BLOCKED — 18 missing tables and existing-table column deltas |
| Historical migration lineage / canonical runner | BLOCKED |
| Public data before/after review | BLOCKED |
| Clean Production-derived upgrade rehearsal | BLOCKED |
| Preview DB isolated to validation branch | BLOCKED — not configured |
| Authenticated Worker → candidate API E2E | BLOCKED |
| Backup/restore and rollback drill | NOT EVIDENCED |
| Manual accessibility acceptance | NOT EVIDENCED |
| Vercel candidate deployment | RATE-LIMITED; do not retry until quota reset |
| Production merge/deploy | NOT AUTHORIZED BY THIS MATRIX |

## 8. Non-actions and safety
No Production SQL writes, DDL, data changes, migration, PR merge, Vercel deployment, Worker redeployment, D1 recreation, `prisma db push`, or SSO bypass was performed in preparing this matrix. Existing Production data remains unchanged.

**Conclusion:** the CI result is green, but Production compatibility is not. The safe path is a staged schema/data reconciliation followed by coordinated API → authenticated E2E → Worker promotion.

## Superseding update — Production reconciliation completed

The original snapshot above described the state before the user-directed Production reconciliation. Its 13-migration / 31-table figures are historical and are superseded by `docs/admin/PRODUCTION_DATA_RBAC_RECONCILIATION_2026-12-19.md`.

As of the latest verified state on 2026-12-19:
- Production `br-morning-cherry-b9l25msz` now has **49 public base tables** and **26 migration ledger entries** (0001–0026).
- Candidate schema comparison against the existing validation branch returns an empty diff.
- Public data counts match the validation reference across the 15 reconciled catalog/content tables; 24-table hash comparison confirms all rows match, excluding only natural created_at/updated_at timestamp differences on eight tables.
- RBAC matrix matches the validation reference exactly: owner 21, administrator 15, editor 12, analyst 6, reviewer 4, read_only 3 permissions. Existing owner assignment count remains one.
- The nine new admin/media tables are present and empty.
- The archived branch `br-damp-bonus-b9imwnqu` was deleted after explicit user approval; no new Neon branch was created.

The remaining release gates are exact-head CI completion, authenticated candidate API acceptance against the reconciled schema, and coordinated Vercel Production API / Cloudflare Worker promotion. No merge or Production application deployment is claimed by this database update.
