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


## Superseding live status — Production database reconciled

This section supersedes earlier Production database figures and migration statements in this document.

### Database state, read back from Neon
- Official Production branch: `br-morning-cherry-b9l25msz`.
- Migration ledger: **26 entries (0001–0026)**.
- Public base tables: **49**.
- Schema comparison against validation branch `br-raspy-band-b9ng2i52`: empty diff.
- RBAC permission counts match validation: owner 21, administrator 15, editor 12, analyst 6, reviewer 4, read_only 3.
- Fifteen public catalog/content table row counts match validation. Twenty-four-table content hash comparison confirms 16 exact matches and 8 matches after excluding timestamps naturally changed by seed execution.
- Nine admin/media tables are present and empty.

### What was performed
Reviewed DDL and migration SQL statements were executed transactionally on the official Production branch. Public catalog, identity, credentials, learning progress, skill/project reconciliation and RBAC were applied. No new Neon branch was created. The previously approved archived branch was deleted to clear the Neon branch limit.

### Important provenance limitation
This was a direct database reconciliation, not a byte-for-byte replay attestation of all source migration files. The Production ledger labels for 0014–0026 are descriptive labels, not proven cryptographic checksums. Historical 0001–0013 executed-byte provenance and a canonical checksum/locking migration runner remain unresolved. The manifest has been updated to make this explicit.

### Remaining release gates
1. Exact-head GitHub Actions must complete; Node API CI and Backend CI are already green, Projects Center verification has been rerun after cancellation, and Next.js quality checks remain in progress at this update.
2. Candidate API must be tested against the reconciled Production schema using a safe, authenticated owner session. Preview remains SSO-protected and Vercel deployment quota has prevented a fresh candidate deployment.
3. Finish backup/restore and rollback rehearsals.
4. Complete manual keyboard, screen-reader and WCAG 2.2 AA acceptance.
5. Deploy the candidate API to Vercel Production, then verify and coordinate the Cloudflare Worker upstream only after the preceding gates pass.

**Release status: NOT READY for Production promotion.** The database is now reconciled; the remaining blockers are application verification, recovery proof, accessibility, and deployment quota/authenticated acceptance. No PR merge, Vercel Production deployment, or Worker redeployment has occurred.


## Superseding release-gate status — 2026-12-20

This update supersedes earlier workflow states in this file. It does not waive any release gate.

### Exact candidate revision
- PR: [#196](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/196) — Draft, open, unmerged.
- Branch: `feat/admin-master-roadmap-v2-2026-12-19`.
- Candidate head at this status update: `8dcec42051a5f2db80fb3d2275a1d59955f0c9a5`.

### CI evidence — all green on the exact head
| Workflow | Run | Result |
|---|---:|---|
| M.GH.AL Backend CI | 50540439985 | PASS |
| M.GH.AL Node API CI | 50540439891 | PASS |
| M.GH.AL Next.js quality checks | 50540440005 | PASS |
| Projects Center v2 verification | 50540439916 | PASS (rerun completed) |

### Owner portal acceptance
The owner reports a successful sign-in and manual exercise of the initial administration interface. The candidate also contains owner active-session listing/revocation and atomic audit-backed mutations. This does not yet constitute full authenticated end-to-end acceptance of all candidate APIs and role boundaries through the intended Cloudflare Worker/API route.

### Infrastructure and database safety
- Production remains read-only for this continuation; no Production migrations, data writes, or Worker redeployments were made.
- Production snapshot confirmed earlier: 26 migration ledger entries, 49 public base tables, six RBAC roles.
- The Vercel Git integration created one SSO-protected Preview for the candidate branch. It was not promoted. A branch-specific ignored-build command has been configured to prevent additional candidate previews; main's Production path remains enabled. No manual deployment or promotion was performed.
- Historical migration provenance for 0001–0013 and the canonical migration runner remain unresolved; the 0014–0026 candidate manifest is not a full executed-byte replay attestation.

### Remaining mandatory gates
1. Authenticated end-to-end owner/API acceptance through the intended Worker and candidate API against the intended DB, including unauthorized-role tests.
2. Backup/restore and rollback rehearsal with recorded evidence.
3. Manual keyboard, screen-reader and WCAG 2.2 AA acceptance.
4. Migration source provenance, checksum and canonical locking runner reconciliation.
5. Review of all responsive/theme/locale screenshot artifacts and documented coverage.

**Release decision: NOT READY for Production.** Do not merge PR #196, deploy Vercel Production, write to Production DB, or redeploy the Cloudflare Worker until every gate above has evidence. After all gates pass, ship one consolidated Production release only.
