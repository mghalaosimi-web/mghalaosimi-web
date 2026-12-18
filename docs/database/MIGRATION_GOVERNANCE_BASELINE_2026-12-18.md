# M.GH.AL — Database and Migration Governance Baseline

**Canonical roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md)  
**Document ID:** MGHAL-DB-GOV-BASELINE-001  
**Snapshot date:** 2026-12-18  
**Status:** Phase 0 evidence — migration governance P0 remains open

## 1. Live Neon environments — read-only evidence

| Attribute | Value |
|---|---|
| Neon project | `mghal-portfolio-db` |
| Project ID | `billowing-snow-49569906` |
| Database | `mghal_portfolio` |
| PostgreSQL | 17 |
| Region | `aws-eu-central-1` |
| Production branch | `main` / `br-morning-cherry-b9l25msz` |
| Staging branch | `mghal-content-catalog-staging-2026-12-18` / `br-plain-thunder-b9zubygw` |

All queries in this report were read-only catalog or SELECT queries. No database writes were performed.

## 2. Environment comparison

| Metric | Production main | Staging |
|---|---:|---:|
| Public base tables | 31 | 40 |
| Migration ledger rows | 13 | 22 |
| Latest migration | 0013 | 0022 |

The staging branch is a child of Production main. The nine additional staging tables are:

- `credly_skill_wallet`
- `institutions`
- `institution_people`
- `institution_repositories`
- `learning_progress`
- `organizations`
- `organization_repositories`
- `profile_links`
- `resume_sections`

Staging ledger additions relative to Production:
- `0014_public_catalog_normalization`
- `0015_public_catalog_seed`
- `0016_portfolio_project_visibility`
- `0017_credential_source_and_learning_progress`
- `0018_credentials_and_learning_progress_seed`
- `0019_project_localized_display_copy`
- `0020_identity_and_institution_location`
- `0021_unified_skill_catalog`
- `0022_project_division_ownership_reconciliation`

These staging migrations have not been applied to Production in this snapshot. Do not infer that a staging schema change is production-ready.

## 3. Production migration ledger

The actual ledger table is `public._mghal_migrations` with columns:
- `id TEXT NOT NULL PRIMARY KEY`
- `checksum TEXT NOT NULL`
- `applied_at TEXT NOT NULL`

Observed Production IDs and checksums:

| ID | Checksum |
|---|---|
| 0001_core_platform | reviewed-schema-v1-2026-11-01 |
| 0002_admin_permissions | reviewed-permissions-v1-2026-11-01 |
| 0003_project_localization | project-localization-v1-2026-11-02 |
| 0004_d1_media_storage | d1-media-storage-v1-2026-11-04 |
| 0005_technology_visibility | technology-visibility-v1-2026-11-04 |
| 0006_google_follower_identity | postgres-google-follower-identity-v1-2026-11-11 |
| 0007_rate_limit_retention | postgres-rate-limit-retention-v1-2026-11-20 |
| 0008_contact_messages | postgres-contact-messages-v2-2026-11-21 |
| 0009_contact_inbox_permissions | postgres-contact-permissions-v1-2026-11-21 |
| 0010_daily_posts | postgres-daily-posts-v1-2026-12-03 |
| 0011_daily_posts_media_reels | postgres-daily-posts-media-reels-v1-2026-12-04 |
| 0012_project_stories_follows | postgres-project-stories-follows-v1-2026-12-05 |
| 0013_credentials_catalog_sync | postgres-credentials-catalog-sync-v1-2026-12-17 |

The Production ledger is the evidence of applied migration identifiers/checksums. File presence alone is not evidence of execution.

## 4. Source-layout conflict

Current main contains two overlapping SQL directories:

### Historical lineage
`mghal-backend/migrations/`
- `0002_admin_permissions.sql`
- `0003_project_localization.sql`
- `0004_d1_media_storage.sql`
- `0005_technology_visibility.sql`
- `0006_google_follower_identity.sql`

### PostgreSQL artifacts
`mghal-backend/postgres/`
- `0001_initial.sql`
- `0006_google_follower_identity.sql`
- `0007_rate_limit_retention.sql`
- `0008_contact_messages.sql`
- `0009_contact_inbox_permissions.sql`
- `0010_daily_posts.sql`
- `0011_daily_posts_media_reels.sql`
- `0012_project_stories_follows.sql`
- `0013_credentials_catalog_sync.sql`

The two files named `0006_google_follower_identity.sql` have different Git blob SHAs and different contents:
- Historical copy uses SQLite-style timestamp defaults and has no PostgreSQL checksum-ledger block.
- PostgreSQL copy uses PostgreSQL timestamp expressions and includes a guarded checksum check/ledger insert.

The PostgreSQL README explicitly says a canonical checked-in migration runner/source sequence has not been established. This is a P0 governance issue.

## 5. Required migration governance design

Before any future schema change is applied:

1. Inventory every SQL file from both directories and every SQL migration in relevant feature branches.
2. Capture file path, migration ID, Git blob SHA, SHA-256 checksum of file content, target engine, dependencies, and whether the live ledger records the ID.
3. Match all 13 Production ledger rows to the exact source artifact and checksum.
4. Match all 22 Staging ledger rows to the exact source artifact and checksum.
5. Resolve duplicate migration identifiers in the future manifest without renaming or rewriting historical files.
6. Define one canonical forward-only migration manifest for new migrations.
7. Define a runner with advisory locking, transaction policy, checksum verification, and explicit target-environment allow-list.
8. Validate from a clean isolated baseline and from a representative existing schema.
9. Test application compatibility before and after each additive change.
10. Record backup reference, actor, time, checksum and validation output.
11. Require explicit owner approval before Production execution.

## 6. Fixed safety constraints

- Never replay `mghal-backend/postgres/0001_initial.sql` against populated Production.
- Never use `prisma db push`.
- Never recreate Cloudflare D1 or reintroduce the old D1/Worker production architecture.
- Never drop or truncate production tables as a cleanup shortcut.
- Never rewrite an applied migration or its ledger row.
- Never infer applied state from a filename.
- Use expand-and-contract for changes that must coexist with old application versions.
- Keep staging and production explicitly separated.
- Do not expose database URLs, role passwords or secrets in logs or reports.

## 7. Backup and recovery

Two historical Neon backup branches are visible:
- `credentials-sync-pre-migration-backup-2026-12-17`
- `phase1-pre-migration-backup-2026-11-21`

Branch existence is not proof of a completed restore drill. A restore rehearsal must use a new isolated branch, verify schema and representative data, connect a test application safely, record RPO/RTO observations, and leave Production untouched.

**Restore status: NOT VERIFIED.**

## 8. Immediate next actions

- Complete the source/checksum inventory.
- Inspect all relevant branch-only migrations, including 0014–0022.
- Generate a schema dictionary for both environments.
- Compare constraints, indexes, foreign keys, defaults and data counts.
- Design the canonical runner and manifest as a reviewed proposal.
- Do not apply it to Production without explicit authorization.

**No migration, database write or schema change was performed for this report.**

## 9. Fresh live-ledger confirmation — 2026-12-18

A second read-only SELECT against both known Neon branch IDs confirmed the ledger state and exact checksum for migration 0006:

- Production `br-morning-cherry-b9l25msz`: 13 rows, latest `0013_credentials_catalog_sync`.
- Staging `br-plain-thunder-b9zubygw`: 22 rows, latest `0022_project_division_ownership_reconciliation`.
- Both environments record `0006_google_follower_identity` as `postgres-google-follower-identity-v1-2026-11-11`.

The same-name 0006 files are cross-engine variants, not identical copies. The historical `mghal-backend/migrations/` file has SQLite-style defaults and no ledger checksum guard; the PostgreSQL `mghal-backend/postgres/` file contains PostgreSQL timestamp expressions and a PL/pgSQL ledger guard. The latter's embedded guard matches the live ledger checksum. Both files must remain unchanged until the full historical source-to-ledger mapping is complete.

The current backend package scripts do not expose a migration runner command. The historical migrations README says its files are not a deployment mechanism, and the PostgreSQL README explicitly states that a canonical checked-in runner/source sequence has not been established. This confirms that runner ownership remains unresolved; it does not prove which historical operational process was used to apply every ledger entry.

No database writes were performed during this re-check.


## 2026-12-18 verification addendum

- Production ledger: 13 rows. Staging ledger: 22 rows. Staging is structurally ahead as well as ledger-ahead; see the baseline report section 17.1.
- One manual Neon snapshot exists: pre-social-migrations-2026-12-05, created 2026-12-04T22:38:24Z from Production. Neither Production nor Staging returned an automatic snapshot schedule.
- No restore drill or restore acceptance evidence was found. No restore was attempted.
- No canonical migration runner/operator sequence was identified in package scripts, workflows, API runtime or PostgreSQL endpoint logs. The seven-day log query for _mghal_migrations returned no records on either branch; this is not proof that migrations were never run.
- Production migration writes remain prohibited without explicit approval. Do not replay 0001_initial.sql or promote 0014–0022 based solely on Staging ledger presence.
