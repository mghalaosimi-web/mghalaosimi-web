# M.GH.AL Unified Execution Ledger

**Date:** 2026-12-18  
**Governing roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md) — Version 2.0.0  
**Execution model:** One unified roadmap; implementation-first; coordinated final verification in Phase 17.

## 1. Current repository reference

- Repository: `mghalaosimi-web/mghalaosimi-web`
- Default branch: `main`
- Main HEAD observed for this ledger: `9abb2a3b4db2e787d2354a624acff6fd317fd7d5`
- Latest READY Production deployment observed: `dpl_HvtZSV3rwaSTVSWPxQNGXSjhuU9c`, created `2026-12-18T20:07:10.665Z`, source commit `236fca5956be1687869b2891c0270fda3aa8ded9`.
- Current `main` is 9 commits ahead of that deployed commit; this ledger update does not initiate a deployment.
- The unified roadmap v2.0.0 is already integrated into `main`.
- This ledger is a supporting execution record; it does not replace or redefine the master roadmap.

## 2. Phase status

| Phase | Status | Evidence / notes |
|---|---|---|
| Phase 0 — Minimum safe baseline & work-preservation | MINIMUM EXIT GATE MET FOR FIRST SLICE | The source, overlapping work, production deployment reference, and relevant Production/Staging migration ledgers for the first diary slice were inspected and recorded below. Broader reconciliation continues alongside implementation. |
| Phase 1 — Unified product requirements & architecture | NOT STARTED | Next formal phase. The master roadmap defines the required contracts and deliverables. |
| Phase 2–19 | NOT STARTED | Must follow the master roadmap sequence. |

Phase 0's **minimum exit gate is met for the first dependency-ready diary slice**: the relevant source, overlapping branches/PRs, production deployment reference, and migration-ledger context are recorded. Broader branch reconciliation, complete architecture inventory, migration provenance, and recovery evidence remain ongoing; this is not a declaration that every historical audit item is closed.

## 3. First implementation slice — Personal diary publishing

### Existing implementation inspected on main

- Public archive: `app/diaries/page.tsx`
- Diary client experience: `app/diaries/DiariesExperience.tsx`
- Story rail: `app/diaries/StoryRail.tsx`
- API entry route: `app/api/[...path]/route.ts`
- API implementation: `mghal-backend/api-handler.mjs`
- Server runtime and database reads: `lib/mghal-api-runtime.mjs`
- PostgreSQL diary schema: `mghal-backend/postgres/0010_daily_posts.sql`
- Media/reels extension: `mghal-backend/postgres/0011_daily_posts_media_reels.sql`
- Project story relationship extension: `mghal-backend/postgres/0012_project_stories_follows.sql`
- Existing regression specification: `scripts/test-diaries.mjs`

### Confirmed behavior from source inspection

- Public diary reads use the `daily_posts` table.
- Owner creation is protected by an authenticated admin session and `content.write` permission.
- Diary creation inserts the record directly; owner-authored content is therefore immediately visible through the public read path after persistence.
- Production migration ledger currently contains 13 rows through `0013_credentials_catalog_sync`.
- Staging migration ledger contains 22 rows; IDs `0014`–`0022` exist in Staging but not Production. The first 13 ledger rows were returned identically by both read-only queries.
- The current implementation uses the existing PostgreSQL migration sequence; this slice requires no schema change.
- Both ledger reads were SELECT-only; no database state was changed.
- The public UI previously substituted three hard-coded illustrative records when the database returned no posts. This contradicted the evidence-led public-content policy.

### Implemented but not yet merged

PR #168: [Canonical diary detail pages from real owner records](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/168)

Branch: `fix/diaries-no-demo-public-content-2026-12-18`

Scope:
1. Remove hard-coded demo diary records; render only persisted owner records.
2. Preserve a truthful empty state when there are no saved records.
3. Add parameterized server lookup by validated slug.
4. Add `/diaries/[slug]` detail pages with canonical/localized metadata and BlogPosting structured data.
5. Link archive cards, story viewers, and share actions to canonical detail URLs.
6. Add a regression assertion for the no-demo rule and detail-route contract.

PR state at ledger creation: open, draft, not merged. It contains six changed files. The branch is one commit behind current main and GitHub reports it as mergeable; recheck before any merge.

## 4. Open reconciliation items affecting execution

- PR #164 contains extensive Phase 0 evidence documents but remains an open draft and is diverged from current main (observed 113 commits ahead / 4 behind). Do not merge it as-is; reconcile its evidence and changed files against current main first.
- PR #165 is an isolated Phase 0 test assertion patch, open and diverged from current main (observed 1 commit ahead / 4 behind). It is not merged or accepted.
- PR #167 was observed as merged/closed during this inventory; it is not an outstanding PR.
- Legacy diary branch `feat/phase-5-daily-diaries` is heavily diverged from current `main` (83 commits ahead / 95 behind at inspection) and contains unrelated changes; it is not a safe wholesale merge candidate.
- Branch inventory returned only the first 100 entries in the inspected page. No total branch count or complete branch reconciliation is claimed here.
- Existing database findings from prior Phase 0 evidence remain relevant, including Production/Staging schema drift and migration-source provenance uncertainty. No migration or database write was performed as part of the diary slice.

## 5. Current database shape observed read-only

### Production tables relevant to the platform

Production currently includes these relevant existing records:
- Publishing/content: `articles`, `article_categories`, `daily_posts`.
- Engagement: `comments`, `reactions`, `followers`, `follower_identities`, `follower_project_follows`.
- Media: `media`.
- Owner identity and portfolio: `identity_profiles`, `education`, `skills`, `achievements`, `certificates`, `projects`, `project_technologies`, `technologies`.
- Administration and operations: `admin_users`, `admin_sessions`, `admin_user_roles`, `roles`, `permissions`, `role_permissions`, `audit_logs`, `analytics_events`, `contact_messages`, `site_settings`, `oauth_transactions`, `follower_tokens`, `follower_identity_sessions`, and `_mghal_migrations`.

### Staging-only schema expansion

Staging additionally contains nine tables not present in Production:
`credly_skill_wallet`, `institution_people`, `institution_repositories`, `institutions`, `learning_progress`, `organization_repositories`, `organizations`, `profile_links`, and `resume_sections`.

### Not yet represented as dedicated tables in either current schema snapshot

No dedicated tables were returned for:
- Academic terms/semesters, subjects, lectures, study notes, assignments, or exams.
- Surveys, questions, options, responses, or answers.
- Polls, options, votes, or suggestions.
- Events, meetings, event participants, teams, or team members.
- A canonical unified content registry or a persisted unified-feed table.

The current `daily_posts` schema includes its diary/post identity, text, category tag, location, image, story flag, like count, creation time, media type, reel flag, project URL, and project slug. The current `articles` table has a separate editorial lifecycle with a `Draft` default status. These are existing separate models and must be mapped deliberately rather than duplicated or silently collapsed.

All of the above were read through `information_schema` SELECT queries. No schema, data, migration ledger, or branch was changed by these reads.

## 5. Verification and release policy

- No comprehensive test suite was run for this implementation slice.
- Regression assertions were added to the existing diary test script but remain unexecuted.
- The coordinated unit, integration, API, E2E, security, privacy, accessibility, responsive, SEO, performance, database, and recovery campaign remains scheduled for Phase 17.
- Narrow diagnostics may be used only when necessary to resolve a concrete implementation blocker or prevent an obviously unsafe change.
- PR #168 is marked implemented / final verification pending.
- No Production or Staging database writes, migrations, secrets changes, merge, or deployment were performed for PR #168.

## 6. Next execution actions

1. Continue Phase 0 reconciliation only where it affects the next implementation slice; preserve all unmerged unique work.
2. Complete Phase 1's product/domain, content identity, visibility, API, feed/archive, academic, survey, event, reporting, moderation, and audit contracts.
3. Begin the next dependency-ready vertical slice only after its data and permission contracts are sufficiently defined.
4. Keep comprehensive testing deferred to Phase 17.
5. Do not mark any feature verified until the final release-candidate campaign.

## 7. Subsequent architecture and interaction findings

- Main advanced to `29fdfe533a80861bedf79da52f07aefbe9334754` after the original ledger snapshot. The latest READY production deployment remains sourced from `236fca5956be1687869b2891c0270fda3aa8ded9`; the inspected main branch is nine commits ahead of that deployment.
- Phase 1 product/domain architecture specification has been authored in PR #170: [Unified Product Requirements & Domain Architecture](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/170). It is open/draft and not merged. It documents the domain model, content identity target, visibility matrix, API contracts, academic/survey/event/reporting rules, and deferred migration decisions.
- PR #168 remains open/draft, unmerged, with the diary detail and no-demo implementation. Its branch is behind current main; recheck the diff and mergeability before integration.
- PR #169 remains open/draft and contains this ledger. It is a supporting record, not a second roadmap.

### Existing engagement schema boundary

The Production `comments` table is currently article-bound through `article_id`, and the current public comments endpoints accept an `articleId`. The Production `reactions` table stores `target_type`, `target_id`, `follower_id`, and `reaction`; current public reaction handlers allow `article` and `project` targets. Therefore, comments/reactions are not yet a generic interaction contract for diary records. Do not attach diary comments by reusing `article_id`, and do not widen constraints or add interaction tables until the migration sequence and canonical content identity are approved.

## 8. Publishing implementation continuation

PR #171: [Bilingual posts archive and interactions](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/171)

Branch: `feat/posts-publishing-archive-2026-12-18`

This branch is intentionally based on PR #168 so the diary and article publishing work can be integrated in sequence. Its current PR diff includes PR #168's diary work plus the additional article implementation; after PR #168 is integrated, recheck PR #171 to confirm the remaining diff.

Additional implementation recorded in PR #171:
- Public bilingual `/posts` archive and `/posts/[slug]` detail pages, reading only Published records.
- Article creation defaults to Published in the admin editor and API when status is omitted; explicit Draft/Scheduled/Archived states remain supported.
- Existing visitor reactions are mounted on article detail pages.
- Existing comments API is used for article comments; new comments remain pending moderation and only approved comments are publicly displayed.
- `/public-sitemap.xml` dynamically lists published article details and diary detail pages; it emits article language alternates only when both translations exist.
- `robots.txt` advertises the dynamic sitemap, while the existing static sitemap remains available.
- No new database table or migration was added.

Current Production article count at the time of inspection: 0 total, 0 Published, 0 Draft. The posts archive therefore displays a truthful empty state until the owner publishes the first article.

Interaction boundary:
- Existing Production comments are bound to `article_id`.
- Existing reaction API supports `article` and `project` targets.
- Diary comments, threaded replies, and generic interactions for all domains remain future work requiring a reconciled canonical content identity and approved migration path.

PR #171 is open/draft, not merged. No tests/build were run; source-level regression assertions were added for the final Phase 17 campaign.

## 9. Staging-only migration source reconciliation

Source branch: `feat/mghal-content-catalog-unification`

- Compared with current `main`, the branch was 107 commits ahead and 5 behind at inspection.
- It contains migrations `0014`–`0022` plus many unrelated application, page, test, and sitemap changes. It is not a safe whole-branch merge candidate.
- No pull request associated with this branch was found in the repository search.
- The nine Staging ledger checksums and applied timestamps were read directly from Staging and match the labels in the source migration files.
- Production still ends at migration `0013`; none of `0014`–`0022` is recorded in Production.

### Migration-by-migration review

| Migration | Source effect | Risk / disposition |
|---|---|---|
| 0014 public catalog normalization | Creates organizations, institutions, repository, profile-link, resume, Credly wallet, and related tables; adds project/certificate/education/achievement columns. No DROP/TRUNCATE/DELETE statement found. | Additive schema candidate, but table/column ownership and constraints still need review against Production before approval. |
| 0015 public catalog seed | Inserts/upserts organizations, institutions, institution people/repositories, projects, profile links, and resume content. Conflict handlers update existing fields and set `is_published=1`. | **High risk:** includes `nasr-market-pro` and `humanity-system` as published project records. This conflicts with the current public portfolio scope and must not be applied unchanged. Upserts can overwrite owner-edited fields. |
| 0016 portfolio project visibility | Adds/updates portfolio visibility metadata for projects. | Review every project visibility decision against the owner's current include/exclude scope. |
| 0017 credential source and learning progress | Adds credential source and learning-progress schema. | Additive candidate, but requires schema/constraint review and a migration dependency map. |
| 0018 credentials and learning progress seed | Seeds/upserts credential and learning-progress records. | Review all existing-record conflict behavior and source evidence before any application. |
| 0019 project localized display copy | Adds localized labels/status fields and updates project display labels/status text. | Updates existing project rows; verify every status statement against current owner-approved project status. |
| 0020 identity and institution location | Adds education location; updates education location, sets an institution GitHub URL to NULL, and updates location/avatar fields on all identity-profile rows. | **High risk:** broad identity-profile updates and a destructive-to-value `github_url=NULL` assignment must be reconciled with live values before approval. |
| 0021 unified skill catalog | Adds skill display/evidence columns and upserts a 39-item skill catalog. | Upserts update existing skill category/display/evidence fields; review overlap with current 21 general skills and separate Credly wallet. |
| 0022 project division ownership reconciliation | Updates project division/ownership values using an explicit slug map. | Review each mapping against the latest organization ownership decisions before approval. |

### Migration execution blocker

The checked-in PostgreSQL README explicitly says that a repository-wide search did not establish one canonical migration runner or a single source directory owning all migration IDs. The current operational checksum policy is not established by the repository evidence. Do not replay, rename, consolidate, or apply any of these migrations based only on their presence in Staging.

**Disposition:** Preserve the source branch and Staging state for investigation. Do not merge the branch wholesale, do not copy the nine migrations into Production, and do not write to either database until the migration source, checksum policy, and each data upsert are reviewed and explicitly authorized.

## 10. Unified timeline implementation

PR #172: [Unified chronological feed across published domains](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/172)

Branch: `feat/unified-timeline-feed-2026-12-18`

The timeline is a read projection over existing canonical domain tables. It does not persist a second feed copy and does not create a new database table.

Current source domains:
- `daily_posts` → `/diaries/{slug}`
- published `articles` → `/posts/{slug}`
- published `projects` → `/projects/{slug}`
- dated published `achievements` → `/achievements#{slug}`
- dated published `certificates` → `/credentials/{slug}`
- dated published `education` → `/about#education`

The feed de-duplicates by typed source ID, normalizes dates to ISO strings, filters to published records, and omits records with missing/invalid dates instead of inventing timestamps. The public timeline supports domain and year filters.

Production counts at read-only inspection:
- 19 daily diary records
- 19 published project records
- 33 published credentials (32 have issue dates; one is omitted from the dated timeline)
- 1 published education record (start/end dates are both missing, so it is omitted from the dated timeline)
- 0 published articles
- 0 published achievements

The timeline will therefore display only these existing records. Articles and achievements will appear automatically when actual published records exist.

PR #172 is open/draft and not merged. It is based on PR #171, which is based on PR #168. The PR currently reports mergeability as false against the latest main; inspect and reconcile the two-commit base drift before integration. No tests/build, database writes, migrations, merge, or deployment were performed.

---
This ledger records observed repository state and work status only. It does not declare Phase 0 complete, approve a production data change, or authorize deployment.
