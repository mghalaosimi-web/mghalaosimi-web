# M.GH.AL — Neon PostgreSQL production database

## Authoritative production target

- Provider: Neon PostgreSQL 17
- Project: `mghal-portfolio-db`
- Project ID: `billowing-snow-49569906`
- Branch: `main`
- Branch ID: `br-morning-cherry-b9l25msz`
- Database: `mghal_portfolio`
- Region: Frankfurt (`aws-eu-central-1`)

Vercel Production uses an encrypted `DATABASE_URL`. Its live `/api/ready` endpoint returned HTTP 200 with `status: ready` and `database: connected` on 2026-12-03. The connection string was not read or disclosed. Never store connection strings, role passwords, OAuth secrets, or bootstrap tokens in Git.

## Historical checkpoint — 2026-12-03

- PostgreSQL application tables in the `public` schema: 29.
- Migration ledger: `public._mghal_migrations`.
- Applied ledger rows: 9, from `0001_core_platform` through `0009_contact_inbox_permissions`.
- The exact applied identifiers and timestamps are recorded in `docs/database/migration-status.md`.
- No production rows, schema, constraints, indexes, or migration ledger entries were changed during this audit.

The historical 2026-11-11 checkpoint in earlier project notes reported 28 tables. The current read-only query returns 29; use the current count and do not carry forward the older count as current.

## Current Production checkpoint — 2026-12-17

- Public base tables: 31.
- Applied migration ledger rows: 13 (`0001_core_platform` through `0013_credentials_catalog_sync`).
- `public.certificates`: 33 rows; 33 unique slugs and 33 unique credential IDs.
- `public.skills`: 21 general portfolio skill rows, unchanged and distinct from the 84-item Credly Skills Wallet in version-controlled source.
- `0013_credentials_catalog_sync` was applied to Production at `2026-12-17T02:45:16.465Z` after successful isolated-branch validation and explicit user authorization.
- The migration adds two Cisco badges, the Shiraa hackathon completion record and workshops WS06–WS09, plus a partial unique index for non-null credential IDs. No existing rows were deleted.
- Pre-migration backup branch: `credentials-sync-pre-migration-backup-2026-12-17` (`br-flat-tree-b908elos`); validation branch: `credentials-sync-validation-2026-12-17` (`br-shiny-rain-b92otew0`).

## Migration source layout and operational caution

The repository has two overlapping SQL directories:

- `mghal-backend/migrations/`: historical identifiers 0002–0006, including the legacy-named `0004_d1_media_storage.sql`.
- `mghal-backend/postgres/`: clean-database baseline `0001_initial.sql`, plus PostgreSQL files 0006–0013.
- The 0006 PostgreSQL migration filename is present in both directories.
- The production ledger records nine IDs, but the repository does not yet present one clearly authoritative, complete source sequence and canonical migration runner.

Do not infer that `0001_initial.sql` should be applied to Production. It is a baseline for a clean isolated database. Do not treat the historical `0004_d1_media_storage` ledger label as an active D1 dependency. Cloudflare D1 must not be recreated or used as a production database.

The 0006–0009 PostgreSQL SQL files describe additive changes, but their presence does not authorize replay. In particular, 0006 can reconcile already-existing objects and write ledger metadata; 0007 adds a rate-limit expiry index; 0008 adds contact inbox structures; and 0009 adds owner-scoped contact permissions. The current Production ledger already records all four as applied.

A repository-wide search did not establish a canonical checked-in migration runner or a single source directory owning all nine ledger IDs. Confirm the operational runner and checksum policy before changing migration layout. Do not consolidate, rename, replay, or rewrite migration artifacts without a reviewed plan and explicit approval.

## Backup branch

A Neon branch named `phase1-pre-migration-backup-2026-11-21` (`br-summer-bonus-b9t0zzby`) currently reports `ready`, parented from Production main at 2026-11-21T19:04:47Z. This confirms branch availability, not a completed restore test. No restore was attempted.

## Migration policy

- Inspect the exact live schema and migration ledger before proposing any migration.
- Test reviewed additive SQL on a temporary Neon branch.
- Verify constraints, indexes, data preservation, and ledger state after the isolated test.
- Obtain explicit approval before any Production migration, even if the SQL appears idempotent.
- Never drop or truncate tables.
- Never replay the baseline schema against the populated Production database.
- Never provision a second Production database or a Cloudflare D1 fallback.

## Rate-limit retention

The API stores minute-scoped rate-limit counters under the `rl:` prefix in `site_settings`. Runtime cleanup retains a 10-minute safety window and sweeps at most 1,000 expired keys per instance every five minutes. The partial index in migration 0007 supports bounded cleanup. The ledger currently records migration 0007 as applied.

## Serverless connection management

The Vercel runtime uses a Neon pooled endpoint with `pg.Pool` cached per warm function instance, maximum two connections per instance, bounded connection and idle timeouts, and TLS certificate verification. Preview deployments must use a dedicated isolated Neon branch and must never inherit Production `DATABASE_URL`.

## Credentials catalog sync — migration 0013

`mghal-backend/postgres/0013_credentials_catalog_sync.sql` reconciles the seven missing credential rows (Cisco `cisco-15` and `cisco-16`; EMC `emc-06` through `emc-10`) without deleting or truncating existing rows. It adds a partial unique index over non-null `certificates.credential_id`, upserts by unique slug, and records checksum `postgres-credentials-catalog-sync-v1-2026-12-17` in `_mghal_migrations`. It was run and re-run on an isolated Neon branch before Production. Production was updated on 2026-12-17 under the user's explicit authorization and verified at 33 certificates, 21 general skills, and 13 migration ledger rows. The 84-item Credly Skills Wallet remains a separate source dataset; it is not mixed into the site's general `skills` table.

## Data safety

The existing administrator, followers, engagement data, content, certificates, projects, and identity records must be preserved. Production smoke tests should use non-mutating health checks or isolated test data; do not create disposable records in the live Production database.


## Daily diaries — migration 0010

`mghal-backend/postgres/0010_daily_posts.sql` adds only the new `public.daily_posts` table and two indexes. It records migration ID `0010_daily_posts` with checksum `postgres-daily-posts-v1-2026-12-03` in `_mghal_migrations`. The table and indexes use `IF NOT EXISTS`; the ledger insert uses `ON CONFLICT (id) DO NOTHING`, so rerunning the migration preserves the existing ledger entry.

The migration is staged in source control and is not considered applied to Production until it has been tested on an isolated Neon branch, the resulting table/index/ledger state has been verified, and Production migration approval has been explicitly confirmed. Do not replay `0001_initial.sql`.


## Unified administration domain schema — isolated validation checkpoint (2026-12-19)

This checkpoint is isolated and is not Production state. The counts below were re-queried directly on 2026-12-19; this section supersedes the earlier 23-row / 48-table checkpoint recorded during initial validation.

- Validation branch: `admin-master-roadmap-validation-2026-12-19` (`br-raspy-band-b9ng2i52`).
- Parent: Production `main` (`br-morning-cherry-b9l25msz`), parent LSN `0/5912000`, snapshot timestamp `2026-12-18T23:35:00Z`.
- Validation migration ledger: 26 rows, IDs `0001` through `0013` inherited from Production plus `0014` through `0026` applied only on this validation branch.
- Validation schema: 49 public base tables.
- New administration tables from `0023`: `admin_records`, `admin_record_relations`, `admin_record_revisions`, `admin_survey_responses`, `admin_export_jobs`, `admin_localization_entries`, `media_admin_metadata`, and `media_asset_revisions`.
- Validation counts for `admin_records` and `admin_record_revisions`: both zero. No synthetic record or revision rows were inserted.
- Six application roles are present: owner, administrator, editor, reviewer, analyst, and read_only. The administrator role currently has 15 permissions; analyst has 6, editor 12, reviewer 4, read_only 3, and owner 21. Owner-only controls remain separate from operational administrator access.
- The validation migration ledger records `0023_admin_domain_management`, `0024_admin_resource_archive_snapshots`, `0025_admin_role_matrix`, and `0026_administrator_least_privilege` with their reviewed checksums.

Migration `0015_public_catalog_seed.sql` contains a duplicate transaction-start marker. The isolated validation runner removed transaction wrapper markers and submitted the migration statements as one transaction; the checked-in historical SQL file was preserved byte-for-byte. Do not rewrite an applied migration to remove this marker.

The `0014`–`0022` files were recovered from the diverged catalog feature branch and copied individually, not merged wholesale. Their SQL was checked for `DROP`, `TRUNCATE` and `DELETE` statements; none were present. They do contain deliberate `INSERT`/`UPSERT` and `UPDATE` data reconciliation statements, so review their public-content effects before any future Production promotion.

Production was re-queried read-only on 2026-12-19 and remains at 13 migration ledger rows (`0001`–`0013`). No Production SQL write or migration was executed. The isolated validation branch is ahead of Production by migrations `0014`–`0026`; do not promote them as a blind batch. Reconcile the historical source lineage, seed effects, and canonical runner/checksum policy first.

No Vercel, Render, or Cloudflare deployment was attempted as part of this database validation.
