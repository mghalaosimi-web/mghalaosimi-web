# PostgreSQL candidate migration source and integrity manifest

**Snapshot:** 2026-12-19  
**Repository:** `mghalaosimi-web/mghalaosimi-web`  
**Candidate branch:** `feat/admin-master-roadmap-v2-2026-12-19`

## Scope and status

This document inventories candidate migrations `0014–0026` and their exact Git blob fingerprints. It is an integrity register, **not** a production migration approval or a complete migration runner.

- Production branch `br-morning-cherry-b9l25msz`: 13 ledger rows (`0001–0013`), 31 public base tables, and 0 rows in `public.media`.
- Validation branch `br-raspy-band-b9ng2i52`: 26 ledger rows (`0001–0026`), 49 public base tables.
- Validation roles and permission counts: owner 21, administrator 15, editor 12, analyst 6, reviewer 4, read_only 3.
- Validation `admin_records`, `admin_survey_responses`, and `media_admin_metadata` each contain zero rows.
- No Production SQL writes or migrations were executed.

## Source lineage

- Files `0014–0022` were compared byte-for-byte with the same filenames on `feat/mghal-content-catalog-unification`; all nine matched exactly.
- That source branch is diverged from current `main` (107 commits ahead and 44 behind). Its migration files were copied individually; **do not merge that branch wholesale**.
- Files `0023–0026` are the administration schema and role-matrix migrations in the candidate branch.
- The Git blob SHA-1 values in the JSON manifest fingerprint exact file bytes. They are not the descriptive `checksum` strings stored in the Neon ledger; both are recorded separately.

## Migration inventory

| Migration | Git blob SHA | Validation ledger checksum | SQL scope |
|---|---|---|---|
| 0014 | `c413bc100abd4a97c32a83392d3c53574641a0bc` | `postgres-public-catalog-normalization-v1-2026-12-18` | Organization/institution schema |
| 0015 | `b2c872f7cab7ba796484fcce99d264bb962a53c7` | `postgres-public-catalog-seed-v1-2026-12-18` | Public catalog seed and reconciliation |
| 0016 | `a07691877af19977ee70238670468141d7a978c1` | `postgres-portfolio-project-visibility-v1-2026-12-18` | Project visibility |
| 0017 | `8a6d496751aa39c375b90bf53ed07956e1c099dc` | `postgres-credential-source-learning-progress-v1-2026-12-18` | Credential source and learning-progress schema |
| 0018 | `33a304b5f56a94aae88bd7f5140fece7fc890bc1` | `postgres-credentials-progress-seed-v1-2026-12-18` | Credential and learning-progress seed |
| 0019 | `f499d3596422fd57199dc6a7084a49153e0e5733` | `postgres-project-localized-display-copy-v1-2026-12-18` | Localized project display content |
| 0020 | `3554203f07f94f43c39df0f5d050ca08efee1a01` | `postgres-identity-institution-location-v1-2026-12-18` | Identity/institution location data |
| 0021 | `a5eeb58fb7764dcdb0f8dabbc548eb014b30d8ca` | `postgres-unified-skill-catalog-v1-2026-12-18` | Unified skill catalog |
| 0022 | `8ab0838c62c6038079b085d6e402574064b0e5d4` | `postgres-project-ownership-reconciliation-v1-2026-12-18` | Project division/ownership reconciliation |
| 0023 | `43d07a85a9b92fe0101c0964918248327eee9f59` | `postgres-admin-domain-management-v1-2026-12-19` | Admin records, relations, revisions, surveys, exports, localization and media metadata |
| 0024 | `ab0117bdccc222cd0bea757f1c09833f4a8af50e` | `postgres-admin-resource-archive-v1-2026-12-19` | Reversible archive snapshots |
| 0025 | `30adc1082abcfa3d0737b8d78bf53318fef3af03` | `postgres-admin-role-matrix-v1-2026-12-19` | Administrator, reviewer and read-only roles |
| 0026 | `96e0e4f153bb7f89c75845f5905b7fd2498ec180` | `postgres-administrator-least-privilege-v1-2026-12-19` | Restricts administrator permissions |

## SQL safety review

- Static statement scan found no standalone `DROP` or `TRUNCATE` statements in `0014–0026`.
- The only standalone `DELETE FROM` is in `0026`: it deletes rows from `public.role_permissions` only where the role is `administrator` and the permission code is one of six owner-only controls. It does not delete user-role assignments.
- `ON DELETE` clauses in foreign-key definitions are referential actions, not standalone migration `DELETE FROM` statements.
- `0015_public_catalog_seed.sql` contains two `BEGIN` markers and one `COMMIT`. The isolated validation execution normalized transaction wrapper markers without changing the historical SQL file. Do not silently rewrite it.
- Migrations `0014–0022` include public catalog, credential, identity, institution, skill and project data reconciliation. They are **not** an admin-only schema batch.

The CI guard `scripts/check-postgres-migration-manifest.mjs` recomputes each Git blob SHA-1 and checks statement counts, disallows `DROP`/`TRUNCATE`, and permits the narrowly scoped `0026` permission deletion only.

## Remaining blockers

1. The manifest does not resolve the historical `0001–0013` source mapping: `0001_initial.sql` is a clean-database baseline, and `0006` exists in two directories with different Git blob hashes.
2. A canonical production migration runner and ledger checksum policy are still not established. Ledger checksum values are descriptive identifiers, not demonstrated file hashes.
3. The public-data effects of `0015` and `0018–0022` require row-by-row content review and an explicit owner decision before Production promotion.
4. The admin-only migrations must be tested on a fresh branch from Production without pre-applying `0014–0022` before considering a split release.
5. Production migration approval remains separate and has not been granted by this document.

**Release rule:** no migration in this register is to be applied to Production automatically. No `prisma db push`, baseline replay, D1 recreation, destructive change, or Production data write is authorized.
