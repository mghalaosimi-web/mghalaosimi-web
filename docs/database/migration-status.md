# Migration Status

- Audit date: 2026-12-03
- Provider: Neon PostgreSQL 17
- Project: `billowing-snow-49569906`
- Production branch: `main` / `br-morning-cherry-b9l25msz`
- Database: `mghal_portfolio`
- Ledger: `public._mghal_migrations`
- Inspection: read-only SQL; no writes or migrations executed.

## Production ledger

| Migration ID | Applied at UTC |
|---|---|
| 0001_core_platform | 2026-10-31 21:46:33 |
| 0002_admin_permissions | 2026-11-01 20:39:26 |
| 0003_project_localization | 2026-11-01 21:07:58 |
| 0004_d1_media_storage | 2026-11-04 22:43:33 |
| 0005_technology_visibility | 2026-11-04 22:43:33 |
| 0006_google_follower_identity | 2026-11-21 19:05:09 |
| 0007_rate_limit_retention | 2026-11-21 19:05:09 |
| 0008_contact_messages | 2026-11-21 20:12:42 |
| 0009_contact_inbox_permissions | 2026-11-21 20:22:38 |

Nine rows returned; query was not truncated. The live public schema currently exposes 29 application tables.

## Migration source layout

The repository still has two SQL directories with overlapping numbering:

- `mghal-backend/migrations/`: 0002–0006 plus README; this includes historical migration identifier `0004_d1_media_storage.sql`.
- `mghal-backend/postgres/`: 0001_initial.sql and PostgreSQL-specific 0006–0009 SQL files plus README.
- `0006_google_follower_identity.sql` exists in both directories.
- The baseline file `postgres/0001_initial.sql` is for a clean isolated schema and must not be replayed against the populated Production database.
- The 0004 ledger identifier is historical metadata. It does not establish an active Cloudflare D1 resource or runtime dependency.

The ledger's nine applied IDs are authoritative for what Production records as applied. The source files and READMEs are not yet a single unambiguous migration sequence. A repository-wide code search did not identify a clear, canonical checked-in migration runner or one source directory that owns all nine IDs. Confirm the actual operational migration mechanism and checksum policy before consolidating files.

## Backup branch

- Branch: `phase1-pre-migration-backup-2026-11-21`
- ID: `br-summer-bonus-b9t0zzby`
- State: `ready`
- Parent: Production `main`
- Parent snapshot timestamp: 2026-11-21T19:04:47Z
- Logical size reported: approximately 34.7 MB

This confirms the branch currently exists and is in READY state; it does not prove a full restore has been tested. No restore was attempted.

## Safety

- No Production migration was run.
- No Production row or schema was modified.
- No baseline replay, drop, truncate, restore, or credential operation was performed.
- Before any future migration: identify the authoritative runner, test the reviewed additive SQL on an isolated Neon branch, verify the resulting schema and ledger, and obtain explicit Production migration approval.


## Staged migration — 0010_daily_posts

- Source: `mghal-backend/postgres/0010_daily_posts.sql`.
- Scope: one new `public.daily_posts` table and two new indexes; no existing table or column is altered.
- Ledger identifier: `0010_daily_posts`.
- Expected checksum: `postgres-daily-posts-v1-2026-12-03`.
- State at Phase 5 implementation: staged in the feature branch; Production application is not claimed.
- Required verification: isolated Neon branch, schema/index/ledger inspection, sample insert and atomic like update, then discard the temporary branch.
