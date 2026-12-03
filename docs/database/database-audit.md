# Database Audit
- Audit date: 2026-12-03
- Neon project: mghal-portfolio-db (billowing-snow-49569906)
- Database: mghal_portfolio
- Engine: PostgreSQL 17

## Branch state
Default branch main, ID br-morning-cherry-b9l25msz, READY, logical size approximately 35.1 MB. READY backup branch phase1-pre-migration-backup-2026-11-21 exists. Historical preview/release branches are listed. Backup branch database endpoint was not accessible; no restore/reset attempted.

## Schema inventory
29 public base tables were listed, including migrations, admin/RBAC, projects/technologies, certificates, contact messages, followers/identities/tokens, reactions/comments, analytics/audit logs, articles, education, achievements, skills, media, identity profiles, OAuth transactions, and site settings.

Migration ledger columns: id, checksum, applied_at. Only IDs and timestamps were queried.

## Production connection limitation
Vercel confirms a Production DATABASE_URL variable exists, but its value was not decrypted. This confirms presence, not that it points to this Neon project. Verify via safe health check or non-secret project identifier.

Render workspace inventory showed only one Render Postgres instance, `debwan-live-db`, associated with the separate Debwan service. No Render Postgres database for M.GH.AL was found.

All Neon inspection was read-only. No writes, migrations, schema/role changes, restores, resets, branch creation, or deletions occurred.
