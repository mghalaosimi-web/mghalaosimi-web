# M.GH.AL Unified Implementation Task Ledger

Roadmap authority: `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md` (v2.0.0, merged through PR #163).
This ledger records implementation work only; it does not replace or reorder the master roadmap.

## MGH-P6-JRN-001 — Complete the existing Journal editing lifecycle

- **Phase:** 6 — CMS Core & Content Lifecycle
- **Status:** IMPLEMENTED — CI VERIFIED; FINAL ACCEPTANCE PHASE 17 PENDING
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
- No production database mutation, secret access, permission change, or deployment was performed. The verified implementation was merged to main in PR #173.

### Verification
- **Automated tests:** targeted diary contract and API tests passed in the merged PR CI.
- **Syntax/build/runtime:** verified by the latest-head CI workflows.
- **CI:** Backend, Node API, Projects Center, and Next.js quality checks all passed on head ff1eea7; PR #173 merged as ea0d0a8.
- **Status:** implemented, CI verified, and merged. Final cross-system acceptance remains in Phase 17.

### Next dependency
Continue the next CMS/content lifecycle slice without duplicating the diary record model. Before adding a new content table, reconcile the migration lineage and Production/Staging schema through the roadmap's database governance phases.


## MGH-P6-JRN-002 — Atomic diary audit trail and revision history

- **Phase:** 6 — CMS Core & Content Lifecycle
- **Status:** IMPLEMENTED — CI VERIFIED; FINAL ACCEPTANCE PHASE 17 PENDING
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
- CI verified: Backend, Node API, Projects Center, and Next.js quality checks all passed on PR #175; merged in commit 6f7fe41.
- No deployment or final acceptance claim is made.


## MGH-P6-JRN-003 — Reversible diary archive and restore

- **Phase:** 6 — CMS Core & Content Lifecycle
- **Status:** IMPLEMENTED — CI VERIFIED; FINAL ACCEPTANCE PHASE 17 PENDING
- **Priority:** P1
- **Branch:** feat/journal-archive-restore-2026-12-19
- **Depends on:** MGH-P6-JRN-001 (PR #173) and MGH-P6-JRN-002 (PR #175)
- **Data source:** existing PostgreSQL audit_logs and daily_posts
- **Database changes:** none
- **Production/Staging writes:** none
- **Deployment:** none

### Implemented changes
1. Adds authenticated owner-only archive and restore actions guarded by content.write.
2. Appends archive/restore events with actor, resource identity, before/after state, and millisecond UTC timestamps.
3. Uses the latest lifecycle event as the archive-state projection; the canonical daily_posts row is retained.
4. Public API, server-rendered feeds, detail routes, and likes exclude archived diaries.
5. Admin diary listing includes archived records and provides a restore action.
6. Revision history includes create, update, archive, and restore events.
7. Adds API contract assertions and Node tests for the protected lifecycle.

### Design and safety
- Uses the existing audit_logs table as the append-only lifecycle event stream; no migration is added.
- Diary content, IDs, slugs, and creation timestamps are never deleted or rewritten by archive/restore.
- All diary lifecycle events use millisecond UTC text timestamps for consistent chronological ordering.
- No Production or Staging data was written.
- This avoids colliding with the nine Staging-only migration IDs (0014–0022) while preserving reversibility.

### Verification
- CI verified: Backend, Node API, Projects Center, and Next.js quality checks all passed on PR #176; merged in commit d913b79.
- Archive/restore, admin-list, public-feed, detail, and likes SQL shapes passed read-only EXPLAIN against both Production and Staging schemas; no statements were executed.
- No Production/Staging writes or deployment occurred. Final end-to-end acceptance remains in Phase 17.
- No deployment or final acceptance claim is made.


## MGH-P6-ADM-001 — Unified administration control center

- **Phase:** 6 — CMS Core & Content Lifecycle
- **Status:** IMPLEMENTED — CI VERIFIED — MERGED
- **Priority:** P1
- **Branch:** feat/admin-central-control-center-2026-12-19-reconciled
- **PR:** #177 (merged)
- **Merge commit:** `b5d220fbdce51c5bcd235fc9e9270b1dcbf85f9c`
- **Dependencies:** MGH-P6-JRN-001, MGH-P6-JRN-002, MGH-P6-JRN-003
- **Database changes:** none
- **Production/Staging writes:** none
- **Production deployment:** READY — `dpl_F6ydWhmMpAxQ9XdHmdEvXnPR1wpp`

### Implemented changes
1. Rebuilds the independent administration surface as a responsive RTL control center with grouped navigation and searchable sections.
2. Adds a live dashboard using actual API summary counts and recent activity rather than fabricated metrics.
3. Adds owner-scoped audit metadata and a live role/permission matrix.
4. Restricts editor/analyst role reassignment to the owner and protects the owner role and self-role changes.
5. Adds audit records for administrative account changes, content mutations, follower status, comment moderation, media operations, and contact inbox updates.
6. Keeps the independent /messages/ inbox route separate from the static administration host's API surface.
7. Adds browser acceptance capture at 375px and 1440px, including RTL drawer bounds and Escape-key close behavior.
8. Carries forward diary revision history and reversible archive/restore actions from the merged journal lifecycle work.
9. Adds server-side diary search, tag and archive-state filters, allowlisted ordering, bounded limits, and corresponding owner-admin controls.

### Boundaries
- Uses the existing Neon schema; no migration is added.
- No Production or Staging data writes, secrets access, permission changes, or deployment.
- No D1, Render, or infrastructure changes.
- Public website routes and content are not redesigned by this admin-only slice.

### Verification
- Backend CI: passed.
- Node API CI: passed.
- Projects Center v2 verification: passed.
- Next.js quality checks: passed, including production build, admin browser acceptance, 9-route bilingual content matrix, responsive screenshots, and evidence uploads.
- PR #177 merged to `main` as `b5d220fbdce51c5bcd235fc9e9270b1dcbf85f9c`.
- Production deployment verified READY on the exact merge commit `b5d220fbdce51c5bcd235fc9e9270b1dcbf85f9c`.
- Production aliases include `mghalaosimi-web.vercel.app`.
- Deployment ID: `dpl_F6ydWhmMpAxQ9XdHmdEvXnPR1wpp`.


## MGH-P6-POSTS-001 — Bilingual published articles archive and canonical details

- **Phase:** 6 — CMS Core & Content Lifecycle
- **Status:** IMPLEMENTED IN BRANCH — CI PENDING — FINAL ACCEPTANCE PHASE 17 PENDING
- **Priority:** P1
- **Branch:** `feat/posts-publishing-mainline-2026-12-19`
- **Reconciles:** legacy PR #171 (not mergeable as-is because its branch diverged from current main)
- **Data source:** existing PostgreSQL `articles` and `media` tables
- **Database changes:** none
- **Production/Staging writes:** none
- **Deployment:** none

### Implemented changes
1. Adds a bilingual-aware published posts archive and canonical article detail route.
2. Reads only records with `status = 'Published'` and a valid publication timestamp.
3. Uses parameterized PostgreSQL queries and validated article slugs.
4. Adds social metadata and localized alternates, only advertising language variants that exist.
5. Adds dynamic content sitemap entries for published articles and non-archived diary records.
6. Adds the posts archive to navigation, static sitemap, clean-URL generation, and robots sitemap declarations.
7. Reuses the existing article publication default and existing comments/reactions infrastructure; no duplicate content records are created.
8. Preserves the journal archive projection by excluding archived diaries from the dynamic sitemap.

### Safety
- No migration, production/staging data write, secret access, or deployment.
- Existing `articles`, `media`, `comments`, and `reactions` schema is reused.
- CI and route/browser acceptance remain pending.
