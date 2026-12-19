# M.GH.AL PostgreSQL migration provenance review — 2026-12-20

## Scope

Read-only comparison of the checked-in migration source files with the Production Neon ledger on branch `br-morning-cherry-b9l25msz` in database `mghal_portfolio`. No SQL was executed against Production by this review.

## Key finding: two different engines share historical numbering

The duplicate filename `0006_google_follower_identity.sql` is not two competing PostgreSQL versions of one file:

- `mghal-backend/migrations/0006_google_follower_identity.sql` uses SQLite/D1-compatible definitions (for example `INTEGER` booleans and `CURRENT_TIMESTAMP`) and belongs to the legacy application-migration directory.
- `mghal-backend/postgres/0006_google_follower_identity.sql` is the PostgreSQL implementation. It uses PostgreSQL timestamp expressions and includes a PostgreSQL `DO $migration$` ledger reconciliation block.
- Their Git blob IDs differ because they are engine-specific implementations. Do not treat this as an unresolved same-engine file collision, and do not merge, rename, replay, or delete either historical file.

The legacy `mghal-backend/migrations/` files 0002–0005 also show SQLite/D1 dialect patterns:
- 0002 uses `INSERT OR IGNORE`.
- 0003 uses SQLite `strftime(...)` and string timestamp updates.
- 0004 adds a `BLOB` column and explicitly describes D1 media storage.
- 0005 uses SQLite integer booleans and `INSERT`-era catalog assumptions.

These legacy files are historical source artifacts, not a PostgreSQL migration sequence and not an instruction to recreate Cloudflare D1. The live database is Neon PostgreSQL.

## Production ledger read-back

The read-only query returned 26 ledger rows, IDs 0001–0026. The ledger checksums are descriptive labels, not Git blob hashes or cryptographic attestations of executed SQL bytes.

| Ledger range | Repository evidence | Provenance conclusion |
|---|---|---|
| 0001 | `mghal-backend/postgres/0001_initial.sql` | PostgreSQL clean-database baseline exists. It must not be replayed against populated Production. The ledger label does not prove byte-for-byte execution. |
| 0002–0005 | Same-numbered files in `mghal-backend/migrations/` | Checked-in artifacts are SQLite/D1-oriented. No matching canonical PostgreSQL source files are present in `mghal-backend/postgres/`. Production ledger labels alone do not establish the exact PostgreSQL statements that were executed. |
| 0006 | Both legacy SQLite/D1 file and PostgreSQL file | PostgreSQL source exists and is distinct from the legacy engine-specific file. The ledger label is still not a content hash. |
| 0007–0013 | PostgreSQL files in `mghal-backend/postgres/` | PostgreSQL source files exist. Their ledger checksums remain descriptive labels rather than verified source hashes. |
| 0014–0026 | PostgreSQL candidate files and `migration-manifest-2026-12-19.json` | Manifest checks Git blob fingerprints and SQL guards for 13 files. This is useful source integrity evidence, not proof that Production replayed those exact bytes or a complete migration runner. |

## Exact read-only observations

- Production branch: `br-morning-cherry-b9l25msz`.
- Database: `mghal_portfolio`.
- Ledger rows: 26.
- Latest ledger ID: `0026_administrator_least_privilege`.
- The 0002–0005 ledger checksums are descriptive values such as `reviewed-permissions-v1-2026-11-01`, `project-localization-v1-2026-11-02`, `d1-media-storage-v1-2026-11-04`, and `technology-visibility-v1-2026-11-04`; none is a file digest.
- PostgreSQL 0006 has ledger label `postgres-google-follower-identity-v1-2026-11-11`; it is not the legacy SQLite file's Git blob hash.
- No Production schema or data changes were made by this review.

## Required resolution before future Production migrations

1. Preserve all legacy D1/SQLite migration files as immutable historical artifacts. Do not run them against Neon.
2. Reconstruct the PostgreSQL SQL actually used for ledger IDs 0002–0005 from trustworthy historical execution records or reviewed source commits. If the executed SQL cannot be recovered, record the limitation explicitly rather than fabricating a checksum.
3. For 0001 and 0006–0013, establish exact source-to-ledger mapping and compute SHA-256 checksums from the canonical PostgreSQL files. Do not overwrite the historical descriptive checksum values without an approved reconciliation procedure.
4. Define a canonical PostgreSQL migration manifest and runner with transaction policy, advisory locking, checksum verification, immutable applied records, and explicit clean-baseline handling.
5. Validate the runner on a fresh isolated branch and on a Production-derived clone. Never replay `0001_initial.sql` against populated Production.
6. Keep `prisma db push` prohibited. Keep Cloudflare D1 deleted/not in use; do not recreate D1 or use it as a fallback.

## Release decision

**Migration lineage is partially clarified but not fully attested.** The duplicate 0006 is explained by separate SQLite/D1 and PostgreSQL implementations. The blocking gap is the absence of canonical PostgreSQL source/execution evidence for ledger IDs 0002–0005, plus the lack of one canonical runner and cryptographic source mapping for the full 0001–0026 history.

This review does not authorize PR merge, Production migration, Vercel deployment, or Cloudflare Worker redeployment.
