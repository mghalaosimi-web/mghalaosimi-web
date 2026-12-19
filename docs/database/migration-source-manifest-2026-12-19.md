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


## Production baseline lineage audit — Phase 4

The Production ledger was queried read-only on 2026-12-19. It contains 13 identifiers, from `0001_core_platform` through `0013_credentials_catalog_sync`. The repository tree was inspected at candidate commit `3491c0c7831dabe7189e5bab5c07228e6c522ecb`.

| Production ledger ID | Candidate source artifact | Finding | Mapping confidence |
|---|---|---|---|
| `0001_core_platform` | `mghal-backend/postgres/0001_initial.sql` | PostgreSQL clean-database baseline; must not be replayed on populated Production. | Strong filename/schema lineage; not a replay instruction |
| `0002_admin_permissions` | `mghal-backend/migrations/0002_admin_permissions.sql` | Only matching numbered artifact found in the historical directory. It uses SQLite/D1-style `INSERT OR IGNORE`; no corresponding PostgreSQL migration file was found. | Unresolved PostgreSQL execution source |
| `0003_project_localization` | `mghal-backend/migrations/0003_project_localization.sql` | Only matching numbered artifact found in the historical directory; no matching file under `postgres/`. | Unresolved PostgreSQL execution source |
| `0004_d1_media_storage` | `mghal-backend/migrations/0004_d1_media_storage.sql` | Historical D1-named artifact. The PostgreSQL README explicitly says the name is historical metadata, not an active D1 dependency. | Ledger label mapped; execution provenance still needs evidence |
| `0005_technology_visibility` | `mghal-backend/migrations/0005_technology_visibility.sql` | Only matching numbered artifact found in the historical directory; no matching file under `postgres/`. | Unresolved PostgreSQL execution source |
| `0006_google_follower_identity` | Both `mghal-backend/migrations/0006_google_follower_identity.sql` and `mghal-backend/postgres/0006_google_follower_identity.sql` | Two different Git blobs exist: historical file SHA `a06d21954f3488ca37510d2649010260e4c67052` (1,404 bytes), PostgreSQL file SHA `413af97a13591c9937e48904290ed0e661c07c78` (2,407 bytes). The Production ledger label matches the PostgreSQL artifact's embedded descriptive checksum, but that is not a byte-level checksum proof. | PostgreSQL candidate is more plausible; authoritative executed bytes not proven |
| `0007_rate_limit_retention` | `mghal-backend/postgres/0007_rate_limit_retention.sql` | Unique PostgreSQL source artifact. | Strong filename lineage; deployed-byte hash not recorded |
| `0008_contact_messages` | `mghal-backend/postgres/0008_contact_messages.sql` | Unique PostgreSQL source artifact. | Strong filename lineage; deployed-byte hash not recorded |
| `0009_contact_inbox_permissions` | `mghal-backend/postgres/0009_contact_inbox_permissions.sql` | Unique PostgreSQL source artifact. | Strong filename lineage; deployed-byte hash not recorded |
| `0010_daily_posts` | `mghal-backend/postgres/0010_daily_posts.sql` | Unique PostgreSQL source artifact. | Strong filename lineage; deployed-byte hash not recorded |
| `0011_daily_posts_media_reels` | `mghal-backend/postgres/0011_daily_posts_media_reels.sql` | Unique PostgreSQL source artifact. | Strong filename lineage; deployed-byte hash not recorded |
| `0012_project_stories_follows` | `mghal-backend/postgres/0012_project_stories_follows.sql` | Unique PostgreSQL source artifact. | Strong filename lineage; deployed-byte hash not recorded |
| `0013_credentials_catalog_sync` | `mghal-backend/postgres/0013_credentials_catalog_sync.sql` | Unique PostgreSQL source artifact; its descriptive checksum is recorded in the PostgreSQL README and Production ledger. | Strong filename lineage; deployed-byte hash not recorded |

### Phase 4 conclusions

1. The repository now has a useful candidate mapping for all 13 Production ledger IDs, but it does **not** yet have a proven, byte-exact execution history for all 13.
2. IDs 0002–0005 remain the critical provenance gap: their only matching files are in the historical `migrations/` directory, and the current tree has no corresponding PostgreSQL source files for those IDs. Do not replay those files against PostgreSQL based on filename similarity.
3. ID 0006 is a concrete duplicate-source conflict. Do not delete, rename, or consolidate either artifact until deployment provenance is recovered.
4. IDs 0007–0013 have unique PostgreSQL source files, but the current ledger stores descriptive checksum labels rather than demonstrated cryptographic file hashes.
5. `0001_initial.sql` is a baseline for an empty isolated database, not a migration to run against Production.
6. No complete canonical runner, advisory-lock policy, byte-level ledger checksum policy, clean Production-derived upgrade rehearsal, or verified restore drill has been established by this audit.
7. The existing validation branch is already at 0026 and cannot substitute for a clean upgrade rehearsal. No existing Neon branch was deleted or altered to make room for another branch.

**Decision:** Phase 4 remains open. Preserve every historical artifact; do not replay, rename, rewrite, or consolidate migrations; do not execute Production DDL or data writes. The next safe evidence step is to recover the exact historical deployment/execution records for 0002–0006 and verify the operational runner used for 0007–0013 before designing a canonical forward-only migration process.


## Superseding Production reconciliation update — 2026-12-19

The Production baseline figures and statements above are historical snapshots and are superseded by this section. The user directed a single operational database and explicitly approved deletion of the archived Neon branch; the reconciliation was therefore performed directly on official Production branch `br-morning-cherry-b9l25msz`, with no new Neon branch created.

Current read-back from Neon confirms:
- Production ledger: **26 entries**, identifiers `0001–0026`.
- Production public base tables: **49**.
- Schema comparison against validation branch `br-raspy-band-b9ng2i52`: **empty diff**.
- Production RBAC counts: owner 21, administrator 15, editor 12, analyst 6, reviewer 4, read_only 3.
- Reviewed public content row counts match validation across 15 tables. A 24-table JSON content comparison found 16 exact matches; the other 8 match after excluding natural `created_at` / `updated_at` differences.
- Nine admin/media tables are present and empty.

**Execution provenance caveat:** Production was reconciled using reviewed DDL and SQL statements executed transactionally, then the migration ledger was reconciled with descriptive labels. This is not a byte-for-byte attestation that every original migration file was replayed unchanged. The historical `0001–0013` executed-byte lineage and a canonical checksum-enforcing migration runner remain unresolved. Do not represent the descriptive ledger labels as cryptographic checksums.

The manifest JSON now records Production reconciliation status and explicitly preserves this caveat. This update supersedes earlier statements that Production had 13 migrations / 31 tables or had no writes. No PR merge, Vercel Production deployment, or Worker redeployment has occurred.
