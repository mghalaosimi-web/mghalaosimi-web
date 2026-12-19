# Phase 1 — migration and API compatibility review

**Date:** 2026-12-19  
**Candidate:** PR #196 / `feat/admin-master-roadmap-v2-2026-12-19`  
**Production branch:** `br-morning-cherry-b9l25msz`  
**Validation branch:** `br-raspy-band-b9ng2i52`

## Decision

**Do not apply candidate migrations 0014–0026 to Production as a single batch.** The current sequence is not a schema-only deployment. It mixes DDL, public-content seeding, existing-record rewrites, role/permission changes, and the new admin schema. The candidate API also cannot become production-operational until the production schema and API runtime are deployed together and authenticated end-to-end tests pass.

## Confirmed source-level findings

### Migration classes

| Migration | Classification | Production risk / required action |
|---|---|---|
| 0014 `public_catalog_normalization` | DDL | Additive tables/columns/indexes. Validate all constraints and existing column/type compatibility before apply. |
| 0015 `public_catalog_seed` | Mixed DDL + public data | **Do not treat as schema-only.** Adds identity columns and inserts/updates organizations, repositories, institutions, education, profile links, resume sections, credentials and project/profile content. Split DDL from reviewed seed/upsert statements. |
| 0016 `portfolio_project_visibility` | DDL + data update | Adds visibility column/index and updates an allow-listed set of project slugs. Confirm target rows and expected visibility before applying. |
| 0017 `credential_source_and_learning_progress` | DDL | Additive certificate fields and learning-progress table/index. |
| 0018 `credentials_and_learning_progress_seed` | Data update/seed | Rewrites credential metadata and inserts/updates learning progress. Requires source-to-target diff and row-count assertions. |
| 0019 `project_localized_display_copy` | DDL + data update | Adds localized fields and updates project display copy. Review every target slug and current values. |
| 0020 `identity_and_institution_location` | DDL + data update | Adds identity/institution location fields and updates identity/institution data; validate current values and target row counts. |
| 0021 `unified_skill_catalog` | DDL + seed | Adds the unified skill catalog and inserts its initial catalog rows; reconcile duplicates and source records. |
| 0022 `project_division_ownership_reconciliation` | DDL + data update | Adds/reconciles project division and ownership metadata; review each targeted project and ownership attribution. |
| 0023 `admin_domain_management` | Admin DDL | Creates the structured-record, survey, export, localization and media-governance tables. Validate FK targets, indexes, defaults and role/permission dependencies. |
| 0024 `admin_resource_archive_snapshots` | Admin DDL | Creates archive snapshot storage and index. |
| 0025 `admin_role_matrix` | RBAC data seed | Inserts roles and role-permission assignments. Compare against existing role IDs and permissions before execution. |
| 0026 `administrator_least_privilege` | RBAC data update/delete | Removes a narrowly scoped set of administrator permission assignments and updates role metadata. Must be validated against the intended permission matrix and existing assignments. |

The source-level review above is not a claim that these migrations were executed on Production. The only confirmed execution of 0014–0026 is on the existing validation branch.

### API integration boundary

- Candidate `mghal-backend/api-handler.mjs` imports `admin-records.mjs`, `admin-media.mjs`, and `admin-reports.mjs`; current `main` does not contain these imports/handlers.
- Therefore merging candidate code without the matching schema and a coordinated backend release would leave the admin release incomplete.
- Review the Node PostgreSQL adapter and the three handler modules together for query interface compatibility, transaction boundaries, parameter binding, permission checks, and error mapping.
- The Worker proxy is a separate deployment boundary. A READY static admin site or Worker does not prove that its upstream Vercel API supports the candidate routes.

## Required safe execution sequence

1. **Freeze Production DDL/data changes** while migration lineage is reconciled.
2. Build a canonical, ordered migration manifest from the exact deployed Production ledger and repository source. Resolve historical duplicate numbering/checksum conflicts before replay or baseline generation.
3. Split 0015 and other mixed migrations into separately reviewable schema and data units. Do not edit already-applied migration files; create forward-only corrective migrations.
4. For every data migration, produce a preflight report: exact target rows, before/after values, affected row counts, uniqueness/conflict checks, and explicit rollback/recovery plan.
5. Obtain a fresh isolated database derived from current Production. The existing validation branch already contains 0014–0026 and is not a clean baseline. The previous attempt to create another branch hit the Neon branch limit; do not delete an existing branch to work around this.
6. Apply the proposed schema-only sequence to the clean validation copy; run catalog, FK, index, and migration-ledger checks.
7. Apply seed/data units separately on validation; compare row counts and critical identity/project/certificate values against reviewed source data.
8. Run backend unit/integration tests against PostgreSQL, including owner/admin/reviewer/read-only RBAC, media upload/reference/lifecycle, archive/restore, exports, surveys, revisions and localization.
9. Deploy the backend and schema as a coordinated release. Verify API origin, session persistence, CORS/CSRF/origin rules and Worker proxy behavior against the actual production topology.
10. Perform authenticated browser acceptance and rollback/restore drill. Only then request explicit Production migration/release approval.

## Verification limits

- This review is source inspection plus read-only database inventory; it is not a live Production migration test.
- No Production SQL writes, migrations, role changes, PR merge, or Worker redeployment were performed.
- The Vercel Production deployment of current `main` is READY, but it does not include the candidate admin API handlers.
- PR #196 is still Draft and one commit behind current `main`; synchronize and rerun exact-head CI before any merge decision.
- Release status remains **NOT READY FOR PRODUCTION ADMINISTRATION**.
