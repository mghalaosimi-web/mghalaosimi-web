# M.GH.AL Administration Release Gate — 2026-12-19

## Executive result

The candidate implementation is integrated and targeted privacy hardening is committed. Production release remains blocked. This is an evidence register, not a release authorization.

- Repository: `mghalaosimi-web/mghalaosimi-web`
- Candidate PR: #196
- Candidate branch: `feat/admin-master-roadmap-v2-2026-12-19`
- Latest candidate commit inspected: `01ca88dc6674a58b8fc4aec7834d8a7ec933b614`
- Production Neon branch: `br-morning-cherry-b9l25msz`
- Validation Neon branch: `br-raspy-band-b9ng2i52`

## Parallel review tracks

### Integration and CI
- PR #196 is open, Draft, unmerged, and mergeable.
- Candidate branch is 164 commits ahead of current `main` and 0 behind; merge base is `1053aca2dff323dbb4d32ef0e4747629813e104f`.
- On exact candidate head `01ca88dc6674a58b8fc4aec7834d8a7ec933b614`, Backend CI (run 951) and Node API CI (run 563) completed successfully. Next.js quality checks (run 2124) and Projects Center v2 verification (run 624) were still in progress at the latest poll; no all-green claim is made.
- Backend CI run 950 exposed a test-double mismatch in the media archive batch response (the mock omitted returned rows); the test double was corrected and run 951 passed.
- Current Vercel Production deployment `dpl_9vt89Ctp17VaqnsWmgtCBH3tRi6T` is READY for `main` commit `1053aca2dff323dbb4d32ef0e4747629813e104f`. It does not contain the candidate admin API handlers; no candidate Preview deployment was verified.

### Database and migration review
Read-only Neon queries confirmed:
- Production: 13 migration ledger rows and 31 public base tables.
- Validation: 26 migration ledger rows and 49 public base tables.
- Nine administration tables are present in Validation and absent from Production.
- The Validation branch is already populated by candidate migrations 0014–0026; it is not a fresh pre-migration baseline.
- Validation administration tables are empty. Validation contains zero media rows.
- Role matrix currently reads: owner 21 permissions, administrator 15, reviewer 4, read_only 3.
- A fresh read-only query reconfirmed Production at 13 migrations / 31 public base tables (latest `0013_credentials_catalog_sync`) and Validation at 26 / 49 (latest `0026_administrator_least_privilege`).
- No Production SQL writes or DDL were performed in this review.

### Transaction and audit consistency review
- The PostgreSQL adapter already supports transactional `batch()`; the API handler now exposes it as `q.batch()` to the shared administration services.
- Media upload, metadata update, restore and archive now persist the primary mutation and audit event in one transaction batch. Archive also repeats the reference guard in the write statement to close the pre-check race.
- Structured-record creation, localization create/update, relation creation, export-job creation and their audit events now use transaction batches. Relation deletion uses one data-changing CTE so the audit snapshot is taken from the exact deleted row.
- Failure-injection tests were added for media upload, structured-record creation and export-job persistence. PostgreSQL adapter tests assert COMMIT on success and ROLLBACK on a later-statement failure.
- The implementation is committed to the candidate branch. These tests are not yet verified by a completed exact-head CI run; Production release remains blocked until they pass and authenticated live acceptance is completed.

### Security and privacy review
- Candidate media code defaults missing visibility metadata to private and rejects unrecognized visibility values.
- Public `admin_records` exports were hardened to exclude records without a publication timestamp and records scheduled after the export time; a regression test was added in the latest candidate commit.
- Validation query found zero invalid media visibility values.
- Worker proxy tests cover same-origin forwarding, fixed HTTPS upstream, and cookie stripping.
- The browser acceptance workflow uses isolated fixtures; it does not prove real owner authentication or live API behavior.

### UI and accessibility review
- Existing CI browser acceptance covers 375px and 1440px, login/dashboard fixtures, the 28-entry navigation, mobile drawer, toolbar action, and light-theme label contrast.
- Manual WCAG 2.2 AA, keyboard-only and screen-reader acceptance is still outstanding.

## Hard release blockers

1. The current Production API does not yet include the candidate admin records, media and reports handlers. The Worker still routes to the existing Production API.
2. Production is missing the nine admin tables confirmed above, plus the public catalog/identity tables and columns required by the candidate modules.
3. Migrations 0014–0022 mix schema changes with public catalog/identity/credential/skill/project data updates. They must be separated and reviewed as distinct schema and data release units.
4. Migration source history 0001–0013 still lacks one canonical checked-in source mapping and checksum runner. In particular, 0001 is a clean-database baseline and 0006 exists in two locations with different contents.
5. A new fresh Production-derived validation branch could not be created during this pass because Neon returned `branches limit exceeded`. Existing branches were not deleted or overwritten to make room.
6. Next.js quality checks and Projects Center v2 verification must complete successfully on the latest candidate head.
7. Real authenticated end-to-end acceptance, backup/restore rehearsal, and rollback rehearsal remain outstanding.

## Safe execution order

1. Produce a canonical migration inventory for 0001–0026 and resolve duplicate 0006 provenance without replaying the baseline.
2. Split schema-only DDL from all public data reconciliation/upsert operations; retain exact source blob fingerprints and document dependencies.
3. Obtain a fresh Production-derived validation branch (after an explicitly approved branch cleanup or Neon capacity adjustment).
4. Apply the schema-only sequence there; verify table/column/index/constraint state and rerun backend tests.
5. Review and separately approve each public data migration; validate before/after row-level invariants on the isolated branch.
6. Obtain explicit Production migration approval only after the reviewed SQL and validation evidence are presented.
7. Apply the approved Production schema/data sequence, deploy the candidate API once, then test real owner login, CRUD, RBAC, media, privacy, reports and Worker proxy end to end.
8. Promote the admin UI only after API and database compatibility is proven; finish restore/rollback and accessibility acceptance.

## Release decision

**NOT READY FOR PRODUCTION.**

Do not merge or promote PR #196 yet: the Vercel-connected main branch is the Production API deployment source, and merging the candidate before its required Production schema exists would expose incomplete admin API functionality. No Production migration, merge, or Production deployment was performed in this review.
