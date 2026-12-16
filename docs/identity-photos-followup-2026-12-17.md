# Identity, credentials, research, Labs, Diaries, and Photos follow-up audit

**Inspection date:** 2026-12-17  
**Target branch:** `feature/mghal-audit-implementation-2026-12-17`  
**Scope:** read-only source and repository inspection; no database connection, no production mutation.

## Repository state

- Default branch: `main`.
- Comparison at inspection: feature branch **11 commits ahead, 0 behind** `main`; merge base and main SHA: `ba0f95d310a336a9896acd953e1e934c7a9aded4`.
- The branch comparison reports 10 changed files, including the earlier photos architecture proposal, identity audit, project-status consistency test, gallery test changes, StoryViewer, homepage and skills changes.
- The branch is not itself represented by an open PR in the PR search. Separate open PRs #140 (gallery indexability) and #141 (Person image alignment) exist on different heads; do not silently cherry-pick or conflate their changes with this branch.
- This pass adds the uniquely named follow-up report and corrects the earlier identity audit's stale credential count and branch baseline. No shared application file was edited, reducing collision risk with parallel performance/UX work.
- A final compare after the parallel UX/performance commits completed during this run shows the branch at **17 commits ahead, 0 behind** main. The additional files visible in that final comparison include `docs/ux-accessibility-seo-follow-up-2026-12-17.md` and a change to `scripts/test-accessibility.mjs`; these were produced by the parallel workstream, not this identity/Photos pass.

## Credential catalogue — freshly extracted

Source: `lib/credentials-data.ts` (blob `3f7b1ecaab6e1bb90f0a652234d89a1c2160b9ff`).

| Issuer | Records |
|---|---:|
| Cisco | 14 |
| Edraak | 6 |
| OpenJS | 1 |
| EMC | 5 |
| **Total** | **26** |

All 26 record IDs and all 26 `referenceId` values are unique. The source contains 22 individual `verification` URLs. Within Cisco:
- 11 records contain a Credly badge UUID and an individual Credly public URL.
- `cisco-12` Data Science Essentials With Python (12 Nov 2026), `cisco-13` Endpoint Security (12 Nov 2026), and `cisco-14` IT Support Specialist Career Path (12 Nov 2026) have reference IDs but no `verification` URL in the current canonical data.
- The 11 linked Cisco entries are `cisco-01` through `cisco-11`; their catalogue title, date, UUID and URL are preserved in the source. Their URLs encode the same UUID as `referenceId`.

**Credly 16-badge reconciliation remains blocked.** The public Credly profile URL could not be retrieved by the available public page reader in this run. Search results exposed individual Cisco badge pages, but not a complete, attributable 16-item profile inventory with earner, issuer, award date, UUID and URL. Therefore no claim is made that all 16 profile items are Cisco badges or that they correspond to these 14 catalogue entries. No credential was added, deleted, renamed or re-dated. To finish, export or provide the 16 profile badge records (or make the profile publicly retrievable) and match each item on all five fields: title, issuer, issued date, badge UUID, public verification URL. Keep unmatched profile badges and unmatched catalogue rows in separate exception lists. The three Cisco rows above remain unverified by individual Credly URL until supported by evidence.

Existing checks already present:
- `scripts/audit-credentials.mjs` asserts 26 unique records and the expected 14/6/1/5 issuer counts.
- `scripts/test-certificate-sync.mjs` checks the 18 substantiated legacy static cards and 11 Cisco Credly links.
- Neither test was executed in this automation environment; their presence is source-verified, not a passing runtime result.

## Identity portrait and asset references

Fresh source comparison found:
- Homepage Arabic and English hero: `/profile-gallery/mghal-official-portrait-2026.png`.
- Global Open Graph/Twitter default in `lib/seo.ts`: same official portrait.
- PWA manifest and PWA icon: same official portrait.
- `lib/structured-data.ts` Person.image: `/profile-gallery/mghal-cultural-portrait-2026.png`.
- `app/about/page.tsx` localized social metadata: cultural portrait.
- `app/photos/page.tsx` gallery entry calls the official portrait “newly approved”, but its social metadata points to `/assets/images/mghal-profile-primary.jpg`. The source search found references to this older path in legacy HTML, but did not establish that the file exists in the current active asset tree.

This is a confirmed **reference inconsistency**, not proof that either image is the wrong photograph. Binary image bytes and an explicit owner approval record were not available for reliable visual comparison in this run. Consequently the primary image is **not changed**. Required owner decision: confirm which exact repository asset is the approved canonical portrait, preferably by filename plus a visual confirmation; then align About social metadata, Person.image and Photos social metadata to that same asset, and verify the file exists. Do not infer approval merely from the phrase “newly approved” in a source-code caption. PR #141 proposes a Person schema change on another branch; review its asset evidence and checks before deciding whether it supersedes this work.

## Research source metadata

The Research page currently links to five official sources but does not store a structured version/publication-date/access-date record alongside each link. Official source pages were checked on **2026-12-17**:

| Current source | Verified version/date | Follow-up |
|---|---|---|
| NIST AI RMF | AI RMF 1.0, published 2023-01-26; NIST says the framework is being revised | Pin the citation to NIST AI 100-1 and state “1.0”; note revision in progress. |
| OWASP Top 10 for LLM Applications | The page linked in the source resolves to the 2025 edition; OWASP announced the 2026 edition in September 2026 | Replace the generic/archive link with the 2026 resource if the intent is “current edition”; identify it as 2026. |
| OWASP Top 10 for Agentic Applications | 2026 edition; official resource page dated 2025-12-09 | Record edition 2026 and publication date 2025-12-09. |
| OWASP AISVS | Latest stable version shown as 1.0; 1.01-dev is in progress | Pin stable version 1.0; do not cite development branch as stable. |
| NIST SSDF | SP 800-218 v1.1 final, 2022-02-03; SP 800-218 Rev.1 / v1.2 is listed as Draft (2025-12-17) | Distinguish final v1.1 from draft v1.2; cite both status and date if mentioning the draft. |

Recommended metadata fields for a future source registry: `id`, `title`, `publisher`, `canonicalUrl`, `version`, `publicationDate`, `documentId`, `status` (final/draft/current project page), `accessedAt` (ISO date), and localized `purposeAr/purposeEn`. Avoid a single “last updated” date when the source is a living project page.

## Labs: activity type versus availability

Both Arabic and English registries contain 17 tracks in the same order. The current `Lab` type has one `status: string` field. Values mix distinct concepts, including learning paths, learning-and-practice paths, research-and-practice, advanced design, and a planned isolated environment. The same field is therefore doing two jobs:
1. **Activity type:** learning, guided practice, research, engineering/design, or assessment.
2. **Availability/readiness:** available now, planned, in preparation, or not yet available.

No availability should be inferred from the presence of objectives, tools, workflow, or an environment description. Recommended refactor is two independent discriminated fields, with explicit localized labels and a data-driven test ensuring both locales use the same 17 IDs and allowed enum values. Preserve each existing status string as source material until each track is reviewed; do not automatically translate “learning path” into “available lab”.

Existing `scripts/test-labs-explorer.mjs` checks 17 IDs, bilingual alignment, detail translations, safety boundaries and accessibility. It does not yet assert the separation of activity type from availability. It was not run in this environment.

## Diaries and project references

- The page calls `getDailyPosts(50)`; the runtime selects actual rows from PostgreSQL `daily_posts`, orders by `created_at DESC`, and returns `project_url` and `project_slug` with the date.
- Migration `0012_project_stories_follows.sql` adds `project_slug`; the database source, not the UI demo array, is authoritative for published diary dates and project associations.
- The client also contains explicitly marked `isDemo: true` examples with fixed illustrative dates. Those are not database records and must not be treated as biography or published milestones.
- The date formatter parses the stored timestamp and formats in UTC. A runtime audit should check null/invalid timestamps, ordering and UTC boundary behavior.
- No live database rows were read, so actual diary dates, project slugs, URL targets, and record-to-project validity cannot be reconciled here. Do not modify or seed diary rows. Next validation must read-only export the published rows and compare every non-null `project_slug` against the actual published project registry, then verify any `project_url` resolves to the intended project route.

## Photos architecture — compare with existing platform

The earlier proposal correctly avoids prematurely adding a second media store, but its “confirm storage provider” step can now be narrowed using repository evidence:
- PostgreSQL migration `mghal-backend/postgres/0001_initial.sql` already defines `media` with `storage_provider`, `storage_key`, `public_url`, `original_name`, `mime_type`, `size_bytes`, `alt_ar`, `alt_en`, `uploaded_by`, `created_at`, and `blob_data BYTEA`.
- The API already exposes admin media listing and upload. Upload is guarded by `content.write`, accepts JPEG/PNG/WebP/SVG/PDF up to 1.5 MB, stores bytes in PostgreSQL (`storage_provider='postgres'`), and exposes an image URL under `/api/public/media/:id`.
- Existing authorization uses `admin_users`, `roles`, `permissions`, `admin_user_roles`, `role_permissions`; generic content operations are audited in `audit_logs`. This is an existing foundation, not evidence of a photo-specific review workflow.
- Current public Photos page remains a static nine-entry array in `app/photos/page.tsx`; the current media table has no photo-specific lifecycle state, provenance/rights fields, dimensions/checksum, immutable original/rendition relation, or archive state.

### Practical implementation plan (not executed)

1. **Reuse the current media service first.** Do not add S3, Cloudflare D1, or a second database. Keep the existing media row as the binary asset. Validate whether PostgreSQL BYTEA storage is acceptable for expected photo sizes/backup cost; if not, plan a provider adapter to an approved object store while retaining stable media IDs and checksums.
2. Add an additive `photo_records` table referencing `media(id)` with localized title/alt/caption, category, `captured_at`, source/photographer, rights holder, license/permission reference, visibility, workflow state, and `published_at`. Add `photo_revisions` and append-only `photo_events` for review/publish/archive/restore decisions. Do not duplicate image bytes.
3. Keep states explicit: `draft -> in_review -> approved -> published`; rejection returns to draft with reason; archive is a reversible event from published; restore creates a new event/revision and never deletes history. Public read queries must filter exactly `state='published' AND visibility='public'`.
4. Reuse existing permission infrastructure but add narrowly scoped permissions such as `photos.read_private`, `photos.edit`, `photos.review`, `photos.publish`, `photos.archive`. Enforce server-side on every endpoint; prohibit self-approval; separate reviewer and publisher duties. Client-side hidden controls are not authorization.
5. Add metadata and rights validation, MIME/content sniffing, image dimension limits, checksum SHA-256, CSRF/origin checks, upload rate/size limits, audit events, and no public exposure of private source/permission notes.
6. Backfill the nine current curated entries as drafts first. Do not auto-publish them until provenance, rights and localized alt text are reviewed. Compare public output against the existing static gallery before switching.
7. Migration should be additive and transactional. Forward SQL creates new tables/indexes and foreign keys only; it must not rewrite or delete `media` rows. Rollback drops only the new photo tables in reverse dependency order, and only after confirming no published traffic depends on them. Test forward + rollback + reapply against an isolated PostgreSQL database with representative rows and FK checks. Production migration requires backup verification, reviewed SQL, and explicit approval.

## Validation status and blockers

- Repository comparison and relevant source files were freshly inspected.
- No source credential/image/diary data was mutated.
- No live database credentials or read-only database query were available.
- Credly’s complete public 16-item inventory was not retrievable.
- Binary portrait comparison/owner approval was not available.
- Existing test scripts were inspected but not executed; no local checkout/runtime was provided by the GitHub connector.
- No migration, database write, merge, or deployment was performed.

## Official reference pages checked

- NIST AI RMF 1.0: https://www.nist.gov/publications/artificial-intelligence-risk-management-framework-ai-rmf-10
- OWASP GenAI LLM Top 10 2026: https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/
- OWASP Top 10 for Agentic Applications 2026: https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/
- OWASP AISVS: https://owasp.org/projects/artificial-intelligence-security-verification-standard-aisvs-docs
- NIST SSDF publications: https://csrc.nist.gov/Projects/ssdf/publications
