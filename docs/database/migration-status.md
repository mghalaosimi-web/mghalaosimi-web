# Migration Status

- Audit date: 2026-12-17
- Provider: Neon PostgreSQL 17
- Project: `billowing-snow-49569906`
- Production branch: `main` / `br-morning-cherry-b9l25msz`
- Database: `mghal_portfolio`
- Ledger: `public._mghal_migrations`
- Current inspection: read-only verification after the approved additive migration 0013.
- Public base tables: 31
- Certificates: 33 (33 unique slugs and 33 unique non-null credential IDs)
- General portfolio skills: 21 (unchanged; separate from Credly's 84 Skills Wallet entries)
- Migration ledger rows: 13

## Production ledger

| Migration ID | Applied at UTC | Checksum |
|---|---|---|
| 0001_core_platform | 2026-10-31 21:46:33.154 | reviewed-schema-v1-2026-11-01 |
| 0002_admin_permissions | 2026-11-01 20:39:26.642 | reviewed-permissions-v1-2026-11-01 |
| 0003_project_localization | 2026-11-01 21:07:58.299 | project-localization-v1-2026-11-02 |
| 0004_d1_media_storage | 2026-11-04 22:43:33.573 | d1-media-storage-v1-2026-11-04 |
| 0005_technology_visibility | 2026-11-04 22:43:33.573 | technology-visibility-v1-2026-11-04 |
| 0006_google_follower_identity | 2026-11-21 19:05:09.711 | postgres-google-follower-identity-v1-2026-11-11 |
| 0007_rate_limit_retention | 2026-11-21 19:05:09.711 | postgres-rate-limit-retention-v1-2026-11-20 |
| 0008_contact_messages | 2026-11-21 20:12:42.332 | postgres-contact-messages-v2-2026-11-21 |
| 0009_contact_inbox_permissions | 2026-11-21 20:22:38.175 | postgres-contact-permissions-v1-2026-11-21 |
| 0010_daily_posts | 2026-12-04 22:39:01.046 | postgres-daily-posts-v1-2026-12-03 |
| 0011_daily_posts_media_reels | 2026-12-04 22:39:21.165 | postgres-daily-posts-media-reels-v1-2026-12-04 |
| 0012_project_stories_follows | 2026-12-04 22:39:42.643 | postgres-project-stories-follows-v1-2026-12-05 |
| 0013_credentials_catalog_sync | 2026-12-17 02:45:16.465 | postgres-credentials-catalog-sync-v1-2026-12-17 |

## Migration 0013 — credentials catalog sync

- Source: `mghal-backend/postgres/0013_credentials_catalog_sync.sql`.
- Scope: two Cisco badges (Ethical Hacker and Introduction to Cybersecurity) plus the Shiraa hackathon certificate and workshops WS06–WS09.
- Adds a partial unique index over `certificates.credential_id` for non-null IDs.
- Uses `INSERT ... ON CONFLICT (slug) DO UPDATE` for idempotent reconciliation.
- Adds ledger ID `0013_credentials_catalog_sync`.
- Does not drop/truncate tables, delete rows, or alter existing credential/skill records.
- Applied and verified first on isolated Neon branch `credentials-sync-validation-2026-12-17` (`br-shiny-rain-b92otew0`).
- Re-run on validation branch succeeded; counts remained 33/33/33 with no duplicate credential IDs and 13 ledger rows.
- Applied to Production on 2026-12-17 at 02:45:16.465 UTC with explicit user authorization.
- Post-migration Production verification: 33 certificates, 33 unique slugs, 33 unique credential IDs, zero duplicates, 21 general skills unchanged, and 13 ledger rows.

## Backup branches

- New pre-migration backup: `credentials-sync-pre-migration-backup-2026-12-17` (`br-flat-tree-b908elos`), parented from Production main immediately before migration 0013, state READY, no compute endpoint.
- Existing older backup: `phase1-pre-migration-backup-2026-11-21` (`br-summer-bonus-b9t0zzby`), state READY.
- Validation branch: `credentials-sync-validation-2026-12-17` (`br-shiny-rain-b92otew0`), contains the tested 0013 result.
- No restore was attempted; backup branch existence is not a restore test.

## Migration source layout

The repository still has two SQL directories with overlapping numbering:

- `mghal-backend/migrations/`: historical 0002–0006 files, including legacy-named `0004_d1_media_storage.sql`.
- `mghal-backend/postgres/`: PostgreSQL baseline and migrations 0006–0013.
- The baseline `postgres/0001_initial.sql` is for a clean isolated schema and must never be replayed against populated Production.
- The 0004 ledger ID is historical metadata; it does not establish an active Cloudflare D1 resource or runtime dependency.
- A single canonical migration runner/checksum policy is still not established. Do not consolidate, rename, replay or rewrite older migration artifacts without a reviewed plan.

## Safety

- Production migration 0013 was additive and non-destructive.
- No existing certificate or skill rows were deleted.
- No Prisma schema was present; `prisma db push` was not used.
- No Cloudflare D1 was created or used.
- No restore, drop, truncate, or baseline replay was performed.
- Future Production migrations still require explicit user authorization and an isolated Neon branch test.


## Isolated admin schema validation — 2026-12-19 (not Production)

- Validation branch: `admin-master-roadmap-validation-2026-12-19` / `br-raspy-band-b9ng2i52`.
- Parent Production main: `br-morning-cherry-b9l25msz`, parent LSN `0/5912000`.
- Applied only on the validation branch: migrations `0014`–`0022`, `0023_admin_domain_management`, `0024_admin_resource_archive_snapshots`, `0025_admin_role_matrix` and `0026_administrator_least_privilege`.
- Validation ledger: 26 rows; public base tables: 49.
- Verified counts: 26 projects (19 visible), 33 certificates with 33 unique source keys and credential IDs, 19 diaries, 39 general skills, 84 Credly wallet skills, 2 organizations, 10 organization repositories, 2 institutions, 3 learning-progress records, 12 resume sections and 7 profile links.
- New empty tables: admin_records, admin_record_relations, admin_record_revisions, admin_survey_responses, admin_export_jobs, admin_localization_entries, media_admin_metadata and media_asset_revisions.
- Permission matrix verified on the validation branch: six roles exist (owner, administrator, editor, reviewer, analyst, read_only). The owner retains all new permissions including private survey responses; editor can read/write/archive/publish records and manage media/localization; analyst has record read and report export only; reviewer has limited read/review permissions; read_only has read/analytics permissions. Role assignment remains owner-only. Migration 0026 removes owner-only user, settings, integration-secret, private survey-response and destructive content permissions from the administrator role; its validated matrix now has 15 permissions, compared with the owner's 21.
- `0024_admin_resource_archive_snapshots.sql` adds reversible snapshots for legacy-resource archive/restore without deleting source rows. `0025_admin_role_matrix.sql` adds the administrator, reviewer and read_only roles without changing existing role assignments. `0026_administrator_least_privilege.sql` narrows the administrator role without modifying any user-to-role assignment.
- Media uploads are private by default in the current candidate API. Explicit public visibility still requires a linked published resource before the public media route serves the file.
- `0015_public_catalog_seed.sql` contains a duplicate BEGIN marker. It was handled by the isolated statement runner without changing the historical SQL file.
- The catalog migrations include INSERT/UPSERT and UPDATE statements that reconcile public profile/project/credential data. Review the exact content diff before any Production promotion.
- Important lineage blocker: migrations `0014`–`0022` originated on the older, diverged `feat/mghal-content-catalog-unification` branch and were copied into this candidate. Although they were executed successfully on the isolated validation branch, their promotion path and canonical migration ownership have not been reconciled with Production. Do not merge or apply this sequence to Production until each migration ID/checksum and data effect has been reviewed against the current main branch.
- Production remains unchanged at 13 ledger rows, 31 public tables, 21 projects, 33 certificates and 19 diaries. No Production migration or deployment was performed.
