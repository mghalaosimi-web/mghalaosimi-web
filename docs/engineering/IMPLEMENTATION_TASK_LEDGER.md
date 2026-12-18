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
