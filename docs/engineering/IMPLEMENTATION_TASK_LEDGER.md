# M.GH.AL Unified Implementation Task Ledger

Roadmap authority: `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md` (v2.0.0, merged through PR #163).
This ledger records implementation work only; it does not replace or reorder the master roadmap.

## MGH-P6-JRN-001 — Complete the existing Journal editing lifecycle

- **Phase:** 6 — CMS Core & Content Lifecycle
- **Status:** IMPLEMENTED — FINAL VERIFICATION PENDING
- **Priority:** P1
- **Branch:** `feat/journal-management-lifecycle-2026-12-19`
- **Data source:** existing PostgreSQL `daily_posts` table and migrations 0010–0012
- **Database changes:** none
- **Production writes/migrations:** none
- **Deployment:** none

### Scope
Extend the existing diary/journal owner workflow from create-and-publish to safe editing of an existing published record.

### Implemented changes
1. Added an authenticated `PATCH /api/diaries/:id` path.
2. Reused the existing `content.write` permission check.
3. Validated the editable fields and same-site media/project paths.
4. Kept the record ID, slug, and creation timestamp stable.
5. Added an edit mode to the existing admin diary form.
6. Added an explicit cancel-edit action.
7. Added a parameterized server-side lookup by immutable slug.
8. Added Arabic and English permanent diary detail routes with localized canonical metadata.
9. Linked published diary cards, story viewers, and share actions to permanent detail URLs.
10. Added static contract assertions for editing and detail routing.

### Files changed
- `mghal-backend/api-handler.mjs`
- `public/assets/admin.js`
- `lib/mghal-api-runtime.mjs`
- `lib/seo-paths.mjs`
- `app/diaries/DiaryDetail.tsx`
- `app/diaries/[slug]/page.tsx`
- `app/en/diaries/[slug]/page.tsx`
- `app/diaries/DiariesExperience.tsx`
- `scripts/test-diaries.mjs`

### Data and safety notes
- Uses the existing `daily_posts` columns; no migration is required for this slice.
- Does not create duplicate content records.
- The public diary feed continues to read the same canonical record.
- The short slug is immutable during editing so existing links remain stable.
- The edit endpoint requires an authenticated administrator with `content.write`.
- No production database mutation, secret access, permission change, deployment, or merge was performed.

### Verification
- **Automated tests:** not run by design during implementation; deferred to Phase 17 final acceptance.
- **Syntax/build/runtime:** not verified in this session.
- **CI:** backend and Node API workflows passed on the previous PR head; Next.js workflow failed at typecheck on that head due to the now-corrected import. Latest-head rerun pending.
- **Status:** implemented; final verification pending.

### Next dependency
Continue the next CMS/content lifecycle slice without duplicating the diary record model. Before adding a new content table, reconcile the migration lineage and Production/Staging schema through the roadmap's database governance phases.


## MGH-P6-JRN-002 — Atomic diary audit trail and revision history

- **Phase:** 6 — CMS Core & Content Lifecycle
- **Status:** IMPLEMENTED — CI VERIFICATION PENDING
- **Priority:** P1
- **Branch:** feat/journal-audit-revision-history-2026-12-19
- **Depends on:** MGH-P6-JRN-001 (PR #173)
- **Data source:** existing PostgreSQL audit_logs and daily_posts
- **Database changes:** none
- **Production/Staging writes:** none
- **Deployment:** none

### Implemented changes
1. Diary creation writes an audit event in the same PostgreSQL statement as the canonical insert.
2. Diary edits lock and read the previous row, update the canonical row, and append before/after snapshots in one SQL statement.
3. The audit trail stores actor, action, resource identity, before/after JSON, and database timestamp without storing credentials or session tokens.
4. Added an owner-admin revision-history endpoint requiring content.read.
5. Added a management-interface action to inspect the latest 50 diary revisions.
6. Added static contract assertions for atomic audit writes and permission enforcement.

### Safety and limitations
- Reuses the existing audit_logs table; no new migration is introduced.
- Existing diary IDs, slugs, and creation timestamps remain unchanged.
- No production or staging data was written.
- Soft archive/restore remains blocked on migration-lineage reconciliation because Production has 13 ledger IDs while the current Staging branch has nine additional IDs (0014–0022). Do not add a new migration until the canonical sequence is reconciled.

### Verification
- CI is pending for this branch.
- No deployment or final acceptance claim is made.


## MGH-P6-JRN-003 — Reversible diary archive and restore

- **Phase:** 6 — CMS Core & Content Lifecycle
- **Status:** IMPLEMENTED — CI VERIFICATION PENDING
- **Priority:** P1
- **Branch:** feat/journal-archive-restore-2026-12-19
- **Depends on:** MGH-P6-JRN-001 (PR #173) and MGH-P6-JRN-002 (PR #175)
- **Data source:** existing PostgreSQL audit_logs and daily_posts
- **Database changes:** none
- **Production/Staging writes:** none
- **Deployment:** none

### Implemented changes
1. Adds authenticated owner-only archive and restore actions guarded by content.write.
2. Appends archive/restore events with actor, resource identity, before/after state, and microsecond UTC timestamps.
3. Uses the latest lifecycle event as the archive-state projection; the canonical daily_posts row is retained.
4. Public API, server-rendered feeds, detail routes, and likes exclude archived diaries.
5. Admin diary listing includes archived records and provides a restore action.
6. Revision history includes create, update, archive, and restore events.
7. Adds API contract assertions and Node tests for the protected lifecycle.

### Design and safety
- Uses the existing audit_logs table as the append-only lifecycle event stream; no migration is added.
- Diary content, IDs, slugs, and creation timestamps are never deleted or rewritten by archive/restore.
- All diary lifecycle events use microsecond UTC text timestamps for consistent chronological ordering.
- No Production or Staging data was written.
- This avoids colliding with the nine Staging-only migration IDs (0014–0022) while preserving reversibility.

### Verification
- CI is pending for this branch.
- The SQL shapes for atomic diary create/update audit CTEs were parsed with read-only EXPLAIN on the Production schema; no statements were executed.
- Archive/restore SQL still requires CI verification and isolated integration validation before acceptance.
- No deployment or final acceptance claim is made.
