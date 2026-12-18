# M.GH.AL Administration Master Implementation Audit — 2026-12-19

Roadmap authority: `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md` v2.0.0.
Working branch: `feat/admin-master-roadmap-v2-2026-12-19`.
Purpose: record the verified implementation baseline and safe execution order for completing the owner administration center. This document is subordinate to the master roadmap.

## 1. Verified architecture boundary

- Admin static host: Cloudflare Worker `mghal-admin`; the deployed static bundle is separate from the API.
- Admin API: existing Next.js route on the Vercel application origin, backed by Neon PostgreSQL through the existing `pg` runtime.
- Database: Neon project `mghal-portfolio-db`, database `mghal_portfolio`, PostgreSQL 17.
- Production database branch: `main` (`br-morning-cherry-b9l25msz`).
- Isolated validation branch created from Production main for this work: `admin-master-roadmap-validation-2026-12-19` (`br-raspy-band-b9ng2i52`).
- No D1, KV, R2, Render or new production database is part of this implementation.

## 2. Read-only Production baseline

Verified directly against the current Production branch using catalog queries and SELECT statements only:

- `public._mghal_migrations`: 13 rows, IDs `0001_core_platform` through `0013_credentials_catalog_sync`.
- Public base tables: 31.
- `projects`: 21 rows.
- `certificates`: 33 rows.
- `daily_posts`: 19 rows.
- `articles`: 0 rows.
- `media`: 0 rows.
- Existing `media` schema stores bytes in PostgreSQL `BYTEA`; metadata includes storage provider/key, MIME type, size, localized alt text, uploader and creation timestamp.
- Existing media API accepts JPEG, PNG, WebP, SVG and PDF up to 1.5 MiB; current upload authorization is `content.write`. Video upload is not implemented.

No Production row, schema, setting, migration ledger entry, or deployment was changed during this audit.

## 3. Migration-lineage blocker — do not bypass

The existing content-catalog staging branch `mghal-content-catalog-staging-2026-12-18` (`br-plain-thunder-b9zubygw`) contains 22 migration ledger rows and 40 public base tables. It shares the same first 13 migration IDs/checksums as Production, then contains staging-only IDs `0014`–`0022`.

Those nine SQL files exist on the old branch `feat/mghal-content-catalog-unification`, which is 107 commits ahead and 44 behind current `main`. The branch is diverged and contains unrelated public-site/API changes. It must not be merged wholesale or treated as a safe migration source.

The repository also has overlapping SQL directories:
- `mghal-backend/migrations/` — historical migration files, including a legacy `0006`.
- `mghal-backend/postgres/` — PostgreSQL baseline and migration sequence; a second PostgreSQL `0006` exists here.

Required before any new database migration:
1. Inventory every migration source, exact SQL bytes, IDs, checksums, and ledger entries.
2. Compare the staging-only 0014–0022 schema and data effects against current `main`.
3. Establish one canonical PostgreSQL migration source/runner without rewriting applied history.
4. Resolve the intended promotion/reconciliation path for 0014–0022.
5. Build and test the complete candidate sequence on the newly created clean validation branch.
6. Keep Production untouched; Production application requires a separate future approval.

Never replay `0001_initial.sql` on populated Production, never use `prisma db push`, and never create D1.

## 4. Current admin capability baseline

Existing API-backed sections include dashboard, identity, projects, certificates, articles, diaries, technologies, skills, education, achievements, followers, comments, analytics, media, users, access control, audit, SEO, and the separate contact inbox.

Existing verified design/interaction work includes the independent static host, responsive navigation, theme preference, navigation search, browser history state, and media image/PDF previews. The 18-section navigation is not proof that all roadmap domains are fully implemented.

The following roadmap capabilities remain incomplete or are not proven as full CRUD workflows: academic years/terms/subjects/lectures/notes/assignments/exams; college contributions and evidence; tasks/milestones/deliverables; events/meetings/minutes; teams and responsibilities; surveys/polls/responses; research/publication references; unified feed/search; calendar/reminders/goals; media provenance/rights/revisions/archive/restore; organization/institution/repository relationship management; localization completeness; reports/exports; and operational integrations.

## 5. Implementation sequence

### Track A — Stabilize the current admin foundation
- Reconcile PR #195's mobile navigation acceptance test and obtain a fresh CI run on the updated commit.
- Keep PR #195 unmerged until every required workflow passes.
- Preserve the deployed Cloudflare Worker Version 10 until a complete, validated replacement is ready.
- Confirm authenticated owner flows and role denial cases without writing disposable data to Production.

### Track B — UX/HCI system
- Consolidate design tokens and reusable controls for both themes and both locales.
- Improve information architecture with grouped domains, breadcrumbs, global search, command shortcuts, clear status labels and consistent action placement.
- Implement loading, empty, validation, error, success, retry and undo states.
- Add accessible dialogs, keyboard operation, focus return, screen-reader names, 200%/400% reflow checks, reduced-motion support, contrast checks and minimum touch targets.
- Test at 375px and 1440px in Arabic RTL and English LTR.

### Track C — Content lifecycle and media
- Extend existing content APIs before introducing duplicate record models.
- Provide create/edit/duplicate/preview/publish-by-default/archive/restore flows where the underlying domain supports them.
- Preserve canonical IDs and stable URLs; record revisions and audit events.
- Harden media using MIME allow-lists plus file-signature checks, safe SVG/PDF handling, random storage keys, checksums, bilingual alt/caption metadata, file rights/source metadata, references, replacement history, and reference-aware deletion.
- Keep current PostgreSQL media storage until a measured capacity/backup analysis justifies an approved storage adapter. Do not claim video upload until an end-to-end upload and delivery path exists.

### Track D — Domain modules and additive persistence
- Implement domain contracts and API services for the missing academic, contributions, project tasks, events, teams, surveys, research, calendar, localization, and export domains.
- Each module must have server-side authorization, validation, audit events, stable IDs, bilingual fields where relevant, and privacy-aware public/private projections.
- Propose only additive forward-only SQL after migration-lineage reconciliation; test every candidate on the isolated validation branch.
- Never apply migrations to Production as part of this branch.

### Track E — Final verification and release package
- Run the coordinated Phase 17 suite on the final exact commit.
- Verify owner/editor/analyst/read-only permission behavior, IDOR/CSRF/rate limits, audit privacy, upload/download safety, and public/private filtering.
- Capture desktop/mobile RTL/LTR and light/dark evidence.
- Confirm static admin assets remain noindex and API routes remain on the existing backend origin.
- Prepare one consolidated Cloudflare Worker release only after acceptance. Production migration and final deployment remain separate gated actions.

## 6. Current work state

- GitHub implementation branch created from `main`: `feat/admin-master-roadmap-v2-2026-12-19`.
- Neon validation branch created from current Production `main`: `br-raspy-band-b9ng2i52`.
- Migrations 0014–0023 were executed only on the new isolated validation branch. The branch now has 23 ledger rows and 48 public base tables; Production remains at 13 rows and 31 tables.
- Migration 0023 adds the structured domain-record model, relation links, revision snapshots, private survey responses, export-job tracking, localization entries, media rights metadata and media revision lineage.
- A protected API service for structured records, relations, revisions, archive/restore, and owner-only survey-response reads has been added on the feature branch, with Vitest coverage authored. CI execution is still pending.
- A new responsive workspace client exposes 11 specialized domains from one navigation workspace, with bilingual fields, publication/visibility controls, JSON payloads, edit, archive, restore, revision history and survey-response inspection. Static bundle and browser acceptance tests were updated; execution is pending.
- No Production migration or deployment was performed.
- This audit is evidence and sequencing, not a claim that all 20 domains or all media workflows are already complete.
