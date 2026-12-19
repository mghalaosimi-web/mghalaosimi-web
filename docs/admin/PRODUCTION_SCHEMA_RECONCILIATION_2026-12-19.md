# M.GH.AL Production Schema Reconciliation — 2026-12-19

## Target
- Neon project: `billowing-snow-49569906`
- Production/default branch: `br-morning-cherry-b9l25msz` (`main`)
- Database: `mghal_portfolio`
- Comparison reference: existing validation branch `br-raspy-band-b9ng2i52`
- Candidate application: PR #196, `feat/admin-master-roadmap-v2-2026-12-19`

## User-directed execution model
The user clarified that there should be one operational database and that schema work should be performed on the official Production branch, not by creating another Neon branch. No new validation branch was created. The old archived branch `br-damp-bonus-b9imwnqu` (`mghal-release-e2e-2026-11-10`) was deleted with the user's explicit approval.

## Changes applied directly to the official Production branch
The following additive DDL was executed transactionally on `br-morning-cherry-b9l25msz`:

- Created the 9 administration/media tables:
  - `admin_records`
  - `admin_record_relations`
  - `admin_record_revisions`
  - `admin_survey_responses`
  - `admin_export_jobs`
  - `admin_localization_entries`
  - `media_admin_metadata`
  - `media_asset_revisions`
  - `admin_resource_archive_snapshots`
- Created the 9 public catalog / learning tables:
  - `organizations`
  - `organization_repositories`
  - `institutions`
  - `institution_people`
  - `institution_repositories`
  - `resume_sections`
  - `profile_links`
  - `credly_skill_wallet`
  - `learning_progress`
- Added the additive columns required by the candidate schema to `achievements`, `certificates`, `education`, `identity_profiles`, `projects`, and `skills`.
- Added the matching indexes and the `education.institution_id` foreign key.
- Added migration ledger entries only for schema-only migrations whose complete DDL is now present:
  - `0014_public_catalog_normalization`
  - `0017_credential_source_and_learning_progress`
  - `0024_admin_resource_archive_snapshots`

All DDL ran in transactions. No table rows were seeded into the new admin tables.

## Verification evidence
- Production public base-table count: **49**.
- A fresh Neon schema comparison between Production and the existing validation branch returned an **empty diff**.
- The 9 new admin/media tables were verified present, with their PK, FK, unique, check constraints and indexes.
- The new admin/media tables contain zero rows; no administrative records, survey responses, export jobs, media metadata, media revisions or archive snapshots were fabricated.
- The migration ledger now contains 16 entries (original 0001–0013 plus 0014, 0017 and 0024).
- Existing Production application data was not rewritten by this schema-only operation.

## Deliberately not applied yet
The following are data/RBAC migrations and were not run as part of the schema-only reconciliation:
- `0015_public_catalog_seed`
- `0016_portfolio_project_visibility`
- `0018_credentials_and_learning_progress_seed`
- `0019_project_localized_display_copy`
- `0020_identity_and_institution_location`
- `0021_unified_skill_catalog`
- `0022_project_division_ownership_reconciliation`
- `0023_admin_domain_management` permission and role grants
- `0025_admin_role_matrix`
- `0026_administrator_least_privilege`

These migrations affect public catalog records, certificates, skills, identity/location fields, project visibility/ownership, permission grants and role assignments. They require row-level before/after review and RBAC reconciliation before execution. In particular, Production currently has only owner/editor/analyst roles; the validation branch has additional administrator/reviewer/read_only roles. The new admin permission codes are not yet seeded in Production.

## Release boundary
Schema compatibility is now aligned, but this does **not** mean the application is production-ready:
1. Review and apply the pending public-data and RBAC migrations with explicit row-count and before/after checks.
2. Run authenticated API acceptance through the protected candidate deployment against the Production schema.
3. Confirm the Worker points to the correct candidate API only after API acceptance.
4. Re-run the required CI checks on the final PR head.
5. Promote API and Worker only after these gates pass.

No PR merge, Vercel Production deployment, Worker deployment, public data seed, permission grant, role assignment, D1 recreation, or `prisma db push` was performed as part of this reconciliation.
