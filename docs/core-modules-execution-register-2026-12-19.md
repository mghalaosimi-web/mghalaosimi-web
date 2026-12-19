# M.GH.AL Core Modules Execution Register

## Evidence snapshot — 2026-12-19

**Authority:** `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md` v2.0.0 on `main`.
**Implementation candidate:** PR [#196](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/196), branch `feat/admin-master-roadmap-v2-2026-12-19`, inspected head `af9e0f6cefe77fdb7510491213300d188fa56594`.
**Scope:** phases 6–13. This is an evidence register subordinate to the canonical roadmap.
**Status semantics:** NOT_STARTED / IN_PROGRESS / BLOCKED / IMPLEMENTED / VERIFIED. This run deliberately deferred the broad test campaign; no item is marked VERIFIED by this register.

## 1. Current implementation evidence

The inspected PR head contains these concrete implementation files:

- `mghal-backend/admin-records.mjs`: allow-listed structured domains; strict field/type/date/slug/visibility/status validation; Arabic and English title requirements; separate public-domain allow-list; public projection selects only approved content/date fields; admin CRUD and lifecycle routing.
- `mghal-backend/admin-media.mjs`: MIME allow-list and byte-signature detection for JPEG/PNG/WebP/PDF/SVG; unsafe SVG rejection; SHA-256; bilingual image alt text; source/creator/rights/license metadata; 1.5 MiB upload cap; permission-gated media management.
- `mghal-backend/admin-reports.mjs`: allow-listed export resources/columns, bounded export size, permission checks, public/private record filtering and CSV formula-injection mitigation.
- `mghal-backend/api-handler.mjs`: integration point for records, media and reports handlers within the existing API runtime.
- `public/assets/admin-workspace.js`: 11 domain workspaces with domain-specific record-type guidance.
- PR #196 also changes `public/admin/index.html`, `public/assets/admin.js`, `public/assets/admin.css`, static build/acceptance scripts, SQL migrations 0014–0026, and TypeScript tests. These are implementation artifacts, not proof of final acceptance.
- Existing main-branch routes/components include diaries, organizations, institutions, credentials and research. Their existence does not establish complete administrative lifecycle or external synchronization.

## 2. Stable task register

| Task ID | Phase | Work package | Status | Evidence and remaining exit work |
|---|---:|---|---|---|
| MGHAL-P6-001 | 6 | Reusable structured content record contract | IMPLEMENTED | `admin-records.mjs` defines 11 allow-listed domains, constrained fields, bilingual titles, slug/date/status/visibility validation. Verify domain-specific constraints, uniqueness and API error semantics in Phase 17. |
| MGHAL-P6-002 | 6 | Publish/edit/revision/archive/restore lifecycle | IN_PROGRESS | PR #196 description and implementation introduce default publication, optimistic versions, revision snapshots, audit events and reversible archive. Need full end-to-end evidence per representative content domain and cache invalidation proof. |
| MGHAL-P6-003 | 6 | Public/private projection boundary | IMPLEMENTED | Public endpoints `/api/public/records` and `/api/public/records/:domain/:slug` are allow-listed and select approved bilingual content/date fields. Verify every domain/status/visibility combination and cache behavior in Phase 17. |
| MGHAL-P6-004 | 6 | Search, filtering, ordering and operational UX | IN_PROGRESS | Workspace client exposes domain/status/query state and record listing. Confirm server-side pagination, bounded query behavior, empty/error/retry states, keyboard and screen-reader flows. |
| MGHAL-P7-001 | 7 | Identity, aliases and bilingual biography as canonical records | IN_PROGRESS | Existing identity profile and localized public routes are present; PR #196 adds profile-link catalog editing. Need one authoritative source-of-truth mapping and full identity field provenance. |
| MGHAL-P7-002 | 7 | CV sections, versions and exports | IN_PROGRESS | PR #196 adds résumé-section/profile-link catalog editors. HTML/PDF generation, version snapshots, privacy controls and approved-source consistency are not evidenced as a complete workflow in this candidate. |
| MGHAL-P7-003 | 7 | Profile-photo provenance and privacy | BLOCKED | Media metadata supports source/creator/rights/license and private-by-default new uploads, but identity photo approval/provenance binding and public delivery review remain outstanding. |
| MGHAL-P8-001 | 8 | Canonical project/repository catalog | IN_PROGRESS | Existing project catalog plus PR #196 organization/institution/repository editor and migration 0022 ownership reconciliation. Need a live GitHub inventory, stable repo-to-project mapping, snapshot freshness and duplicate review. |
| MGHAL-P8-002 | 8 | Ownership, contribution and source attribution | IN_PROGRESS | Project division/ownership reconciliation is represented in migration 0022; structured contribution domain exists. Verify every public project's owner/contributor/license/source evidence before public claims. |
| MGHAL-P8-003 | 8 | Milestones, releases, deployment evidence and bilingual project lifecycle | IN_PROGRESS | Project-operations domain includes task/milestone/deliverable/participant record types. Release/deployment evidence sync and complete project-page integration are not demonstrated. |
| MGHAL-P9-001 | 9 | Organization/institution identity separation | IMPLEMENTED | Dedicated organization/institution models, routes and editors exist; PR #196 adds catalog management. Validate entity uniqueness, independent identity boundaries, redirects and source references. |
| MGHAL-P9-002 | 9 | Membership, roles, periods and ecosystem relationships | IN_PROGRESS | Structured relation infrastructure exists, but typed membership/affiliation/co-founder/contributor relationship semantics and historical periods need review and UI completion. |
| MGHAL-P9-003 | 9 | External identifiers and evidence | IN_PROGRESS | Institution ROR and external URL fields exist in catalog schema/UI; validate identifiers and source provenance and prevent conflation of institutions, organizations and initiatives. |
| MGHAL-P10-001 | 10 | Credential catalog, issuer/source metadata and lifecycle | IN_PROGRESS | Existing credential detail/catalog and PR #196 learning-progress/catalog editors; migrations 0017–0018 add credential source fields and learning progress. Need source-by-source evidence audit, issuer-side verification, archive lifecycle and no unsupported verified claims. |
| MGHAL-P10-002 | 10 | Academic years, terms, subjects, lectures, assignments and exams | IN_PROGRESS | Academic structured workspace and record types exist. Domain-specific schemas, relations, file attachments, grading privacy and complete academic workflows remain to be implemented/reviewed. |
| MGHAL-P10-003 | 10 | Skills and credential/project relationships | IN_PROGRESS | Unified skill catalog migration 0021 and separate Credly wallet source exist. Preserve source distinction; establish explicit mappings and duplicate reconciliation with provenance. |
| MGHAL-P11-001 | 11 | Research projects, publications and reference records | IN_PROGRESS | Research domain and publication/reference/report/dataset record types exist. A dedicated source registry and scholarly metadata validation are still required. |
| MGHAL-P11-002 | 11 | Search strategy, screening, extraction and reproducibility | NOT_STARTED | No end-to-end evidence in this candidate for reproducible search logs, inclusion/exclusion screening, extraction schema, deduplication decisions or versioned synthesis. |
| MGHAL-P11-003 | 11 | BibTeX/RIS, ORCID and publication status workflow | NOT_STARTED | Import/export, identifier reconciliation, ORCID sync and separate submission/review/acceptance/publication states are not evidenced as implemented. |
| MGHAL-P12-001 | 12 | Diaries, stories, posts and editorial lifecycle | IN_PROGRESS | Existing diary/story routes and API tests are present; PR #196 adds structured events, teams, surveys and calendar domains. Verify duplicate publication prevention, revisions, public/private controls and unified-feed integration. |
| MGHAL-P12-002 | 12 | Media library, rights, revisions and serving | IN_PROGRESS | PR #196 implements signature checks, metadata, revisions and reversible archive support. Legacy media rows without metadata default to public in the current query projection; audit and explicit backfill/review are required before asserting all existing assets are private-safe. Large files/video are unsupported. |
| MGHAL-P12-003 | 12 | Events, teams, surveys, calendar, goals and interaction | IN_PROGRESS | Structured record domains and UI surfaces exist. Survey-response isolation, duplicate prevention, anonymous/identified response rules, moderation, comments/reactions, notifications and reporting need dedicated acceptance evidence. |
| MGHAL-P12-004 | 12 | Unified feed, archives and period reports | IN_PROGRESS | Reports/export handler and structured record domains exist. A complete chronological feed with canonical detail links, archive taxonomy and daily/weekly/monthly/semester/yearly summaries is not demonstrated. |
| MGHAL-P13-001 | 13 | Integration registry and safe secret boundary | IN_PROGRESS | Operations domain can store operational notes/run records without requiring secrets. A dedicated provider registry, encrypted secret lifecycle, scopes, consent and owner-only secret access are not demonstrated; do not store tokens in generic record payloads. |
| MGHAL-P13-002 | 13 | GitHub, ORCID and Credly read-only sync | NOT_STARTED | No provider adapters, idempotent sync cursors, conflict queue, retry/backoff or disconnect/revocation flows were identified in the inspected candidate. |
| MGHAL-P13-003 | 13 | Google OAuth, Vercel and Search Console integrations | NOT_STARTED | No accepted browser/security flow or provider sync implementation is evidenced. Keep manual/authorized workflows until each provider's scopes, redirect validation, token handling and revocation are implemented. |
| MGHAL-P13-004 | 13 | Integration observability and failure recovery | NOT_STARTED | Need per-provider run history, rate-limit handling, idempotency keys, bounded retries, outage state, conflict review and user-visible disconnect/recovery. |

## 3. High-priority cross-domain blockers

1. **No full public-site integration for structured records:** PR #196 adds public read APIs, but the PR description explicitly says public-site page integration has not been added. Avoid claiming the new workspace domains are already discoverable on the public site.
2. **Admin API origin/routing is unresolved:** the static Cloudflare Worker is separate from the API. PR #196 adds a Next.js catch-all API route, but the matching Vercel deployment and end-to-end session/CORS/CSRF contract are not confirmed. Do not weaken same-site protections or point the UI at an unverified origin.
3. **Migration lineage remains a release blocker:** 0014–0022 contain public catalog/profile/project/credential/skill data changes and originate from a diverged branch. 0023–0026 are admin schema/role changes. Keep validation-only changes isolated until a canonical migration manifest, data-impact split, checksum review and recovery evidence exist.
4. **Legacy media visibility is ambiguous:** missing metadata is interpreted as public in the existing list projection, while new uploads default private. Audit legacy rows and delivery policy before a blanket privacy claim.
5. **External integrations are not implemented by adding an “operations” workspace:** never store provider secrets in generic payloads. A dedicated credential/secret boundary and provider-specific lifecycle are prerequisites.
6. **No broad tests were run for this register update:** all new status labels are implementation-planning states, not final acceptance. Phase 17 must test the exact final commit.

## 4. Next implementation order

1. Resolve API origin/session/CSRF/CORS/CSP contract and connect one representative content domain end-to-end without weakening security.
2. Finish typed relationship contracts for projects, organizations, institutions, academic records and research references.
3. Complete the CV/profile source-of-truth and export lifecycle.
4. Add academic and research domain-specific validation and relationship rules.
5. Close media legacy-visibility ambiguity and complete diary/story/feed integration.
6. Implement provider registry and read-only GitHub metadata sync first; add other providers only with scoped OAuth/token/revocation controls.
7. Reconcile migration lineage and isolate schema-only admin changes from public content/catalog updates.
8. Run the coordinated Phase 17 acceptance campaign on one exact release-candidate SHA.

## 5. Actions and verification in this run

- Re-read canonical roadmap phases 6–13 on `main`.
- Inspected PR #196 metadata, changed-file list and source for records, media, reports, API handler and admin workspace.
- Confirmed PR #196 is still Draft/Open and not merged at the inspected head.
- Did not run broad tests, apply migrations, modify Production data, merge, deploy, create infrastructure or create storage buckets.
- This register is documentation added to the existing implementation candidate; it is not a claim that the listed workflows passed acceptance.
