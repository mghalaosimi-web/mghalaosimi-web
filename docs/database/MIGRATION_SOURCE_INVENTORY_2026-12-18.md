# M.GH.AL — Migration Source Inventory

**Snapshot:** 2026-12-18  
**Scope:** Current main plus the unmerged catalog-unification branch.  
**Database ledger:** `public._mghal_migrations`.

## 1. Current main source files

### Historical lineage — `mghal-backend/migrations/`

| File | Meaning/status |
|---|---|
| `0002_admin_permissions.sql` | Historical lineage; not the current PostgreSQL deployment source |
| `0003_project_localization.sql` | Historical lineage |
| `0004_d1_media_storage.sql` | Historical name only; not permission to recreate D1 |
| `0005_technology_visibility.sql` | Historical lineage |
| `0006_google_follower_identity.sql` | Historical SQLite-style artifact; same identifier as PostgreSQL artifact, different contents |

### PostgreSQL artifacts — `mghal-backend/postgres/`

| File | Production ledger state |
|---|---|
| `0001_initial.sql` | Baseline artifact; do not replay on populated Production |
| `0006_google_follower_identity.sql` | Applied |
| `0007_rate_limit_retention.sql` | Applied |
| `0008_contact_messages.sql` | Applied |
| `0009_contact_inbox_permissions.sql` | Applied |
| `0010_daily_posts.sql` | Applied |
| `0011_daily_posts_media_reels.sql` | Applied |
| `0012_project_stories_follows.sql` | Applied |
| `0013_credentials_catalog_sync.sql` | Applied |

The ledger records 13 IDs, from `0001_core_platform` through `0013_credentials_catalog_sync`. The baseline `0001_initial.sql` filename does not match the ledger ID literally; this is one reason a source-to-ledger manifest is required.

## 2. Unmerged catalog branch artifacts

Branch: `feat/mghal-content-catalog-unification`  
Compared with main: 107 commits ahead, zero behind; 55 changed files.

| File | Git blob SHA |
|---|---|
| `0014_public_catalog_normalization.sql` | `c413bc100abd4a97c32a83392d3c53574641a0bc` |
| `0015_public_catalog_seed.sql` | `b2c872f7cab7ba796484fcce99d264bb962a53c7` |
| `0016_portfolio_project_visibility.sql` | `a07691877af19977ee70238670468141d7a978c1` |
| `0017_credential_source_and_learning_progress.sql` | `8a6d496751aa39c375b90bf53ed07956e1c099dc` |
| `0018_credentials_and_learning_progress_seed.sql` | `33a304b5f56a94aae88bd7f5140fece7fc890bc1` |
| `0019_project_localized_display_copy.sql` | `f499d3596422fd57199dc6a7084a49153e0e5733` |
| `0020_identity_and_institution_location.sql` | `3554203f07f94f43c39df0f5d050ca08efee1a01` |
| `0021_unified_skill_catalog.sql` | `a5eeb58fb7764dcdb0f8dabbc548eb014b30d8ca` |
| `0022_project_division_ownership_reconciliation.sql` | `8ab0838c62c6038079b085d6e402574064b0e5d4` |

The Staging ledger contains nine additional IDs 0014–0022. These files and records are not in current main/Production.

## 3. Data model differences confirmed by live counts

- Production has 33 certificate rows with verification URLs, but its certificate schema lacks `source_key`.
- Staging has all 33 certificate rows with `source_key` populated.
- Production has 21 projects (19 published); Staging has 26 (25 published, 19 visible in portfolio).
- Production has 21 skills; Staging has 39 plus a separate 84-row Credly wallet.
- Production has no organizations/institutions catalog tables; Staging has two organizations and two institutions with their repository/person relationships.

See [data catalog reconciliation](DATA_CATALOG_RECONCILIATION_2026-12-18.md) for count-level details.

## 4. Checksums and runner status

The Production ledger contains 13 applied checksum strings and Staging contains 22. The live schema dictionary and migration ledger are documented in:
- [Migration governance baseline](MIGRATION_GOVERNANCE_BASELINE_2026-12-18.md)
- [Live schema dictionary](SCHEMA_DICTIONARY_2026-12-18.md)

A canonical checked-in runner and a single source directory for every applied ID were not established in the current main documentation. Exact SHA-256 file checksums and a signed source-to-ledger mapping are still required. Git blob SHA is recorded above for the nine staging migration files; it is not substituted for the SQL content checksum stored in the Neon ledger.

## 5. Required source-to-ledger reconciliation columns

The final machine-readable manifest must include:
- logical migration ID;
- source file path;
- Git blob SHA;
- SHA-256 of exact file bytes;
- target database engine;
- dependency IDs;
- Production ledger ID/checksum/applied timestamp;
- Staging ledger ID/checksum/applied timestamp;
- destructive-operation review;
- transaction/locking behavior;
- isolated test evidence;
- owner approval and release reference.

## 6. Immediate prohibitions

- Do not replay or modify applied migrations.
- Do not rename the duplicate 0006 files in place.
- Do not replay the baseline against Production.
- Do not apply 0014–0022 to Production without a separate review and explicit approval.
- Do not use `prisma db push`.
- Do not recreate Cloudflare D1.
- Do not change Production credentials or environment settings.

**This inventory is not a migration approval.**