# Migration Status
- Audit date: 2026-12-03
- Branch: Neon main, br-morning-cherry-b9l25msz
- Ledger: public._mghal_migrations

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

Nine rows returned, no truncation.

## Source layout
SQL files are split between mghal-backend/migrations/ (0002–0006 plus README) and mghal-backend/postgres/ (0001, 0006–0009 plus README). Duplicate 0006 filename and split sequence are maintainability risks. Confirm authoritative runner, checksum validation, and canonical source before consolidation.

No migration was run. No Production migration authorized. Backup branch exists, but its database endpoint was inaccessible.
