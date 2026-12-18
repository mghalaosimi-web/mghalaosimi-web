# M.GH.AL Unified Product Requirements & Architecture Specification

**Document ID:** MGHAL-ADR-PHASE1-001  
**Version:** 1.0.0  
**Date:** 2026-12-18  
**Status:** Phase 1 architecture specification — implementation contract  
**Governing roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md)  
**Execution ledger:** [UNIFIED_EXECUTION_LEDGER_2026-12-18.md](../engineering/UNIFIED_EXECUTION_LEDGER_2026-12-18.md)

---

## 1. Purpose and authority

This document converts the unified M.GH.AL master roadmap into a shared product and architecture contract for implementation.

It does not replace the master roadmap, create a second execution plan, declare existing database structures to be production-ready, or authorize database changes. When this specification and the master roadmap appear inconsistent, the master roadmap governs until the owner approves a documented change.

The platform is a single-owner, bilingual personal, academic, professional, and interactive life platform inside the M.GH.AL Technology Ecosystem.

## 2. Product requirements

The platform must allow its owner to create, maintain, publish, connect, and discover records covering:

1. Personal journals, memories, ideas, reflections, goals, milestones, and life timeline.
2. Posts, stories, articles, announcements, photos, albums, and media.
3. Academic years, levels, terms, subjects, lectures, notes, resources, assignments, exams, and progress.
4. College participation, committees, student representation, volunteering, initiatives, and documented contributions.
5. Projects, activities, tasks, milestones, events, meetings, teams, and shared outcomes.
6. Surveys, polls, voting, suggestions, responses, analysis, and reports.
7. Achievements, credentials, certificates, research, publications, and documents.
8. Comments, replies, reactions, sharing, bookmarks, notifications, and moderation.
9. Calendar, reminders, goals, periodic reports, analytics, and a personal dashboard.
10. One owner-facing content creation and management center.

Every owner-authored record is public and immediately published by default after successful validation and persistence. The owner may explicitly choose a non-public or scheduled state for exceptional records. Visitor submissions, respondent data, authentication material, security/audit records, secrets, and third-party personal information are governed by separate privacy rules and are not made public by the owner-content default.

## 3. Architecture decisions

### ADR-001 — Modular monolith

**Decision:** Keep the platform as a modular monolith within the existing Next.js application and Node.js API runtime, using PostgreSQL as the relational system of record.

**Reason:** The current platform is a single-owner product with multiple related domains. Modular boundaries, typed contracts, and clear service ownership provide maintainability without unnecessary microservices or distributed transactions.

**Consequences:**
- Keep domain modules isolated in code and API contracts.
- Share identity, publication, media, search, authorization, audit, and relationship services.
- Use explicit service boundaries rather than importing another domain's internal implementation.
- Do not introduce a new ORM or database framework as a prerequisite for product development.

### ADR-002 — Owner content is public by default

**Decision:** New owner-authored content becomes public immediately after validation and successful persistence unless the owner explicitly selects a different state.

**Consequences:**
- No routine draft/review/approval gate for ordinary owner-created public records.
- A failed save never appears in public views.
- Scheduling and non-public states are explicit exceptions.
- Visitor-created content is never automatically treated as owner-authored content.

### ADR-003 — One canonical record, many views

**Decision:** A record is created once and referenced from all relevant views. Domain archives, project/subject/event pages, stories, and the unified feed are projections or relationships to the canonical record, not copied content.

**Target model:**
- A shared content identity/publication envelope identifies the record, domain, content type, slug, language, visibility, publication state, and timestamps.
- Typed domain records store fields specific to journals, academic subjects, surveys, events, and other modules.
- The identity/publication envelope and typed record have a one-to-one relationship.
- Existing `daily_posts` and `articles` remain distinct legacy models until a migration and compatibility plan is approved. Do not create a second copy of their content merely to populate the new feed.
- A future content registry may be introduced additively after the Production/Staging migration histories are reconciled.

This is a target architecture, not a claim that a shared content registry table already exists.

### ADR-004 — Unified feed is a read projection

**Decision:** The unified feed is assembled from published canonical records and their relationships. It is not a second write store.

**Feed item contract:**
- canonical record ID
- content type and domain
- canonical URL and slug
- title and excerpt
- owner-approved media preview
- publication timestamp
- language
- optional related project, subject, event, or achievement identifiers
- display-safe interaction aggregates

The feed must de-duplicate by canonical record identity, use deterministic ordering, and support cursor pagination. Domain archives query the same underlying records.

### ADR-005 — Reusable media assets

**Decision:** A media file is stored once and may be referenced by multiple records through media relationships.

**Consequences:**
- Do not upload duplicate binaries to show the same image in a journal, project, event, and feed.
- Keep metadata separate from domain content.
- Track MIME type, file size, dimensions/duration, checksum, storage key, alt text, creation date, and visibility.
- Public pages may reference only media whose visibility permits public access.
- Storage provider details remain behind the media service.

### ADR-006 — Single owner, controlled visitor identity

**Decision:** The owner is the only content author with platform-wide management rights. Visitor participation is limited to supported public interactions and submissions.

**Consequences:**
- Do not add public self-service account registration or multi-tenant ownership as an implied requirement.
- Visitor identity may use the existing visitor-token/follower identity mechanisms where appropriate.
- Authenticated identity linking is optional and must not be required for reading public content.
- Owner permissions are enforced on the server, never solely in the browser.

### ADR-007 — AI assists; owner remains publisher

**Decision:** AI may classify, summarize, analyze, search, and draft based on stored records. It may not invent facts, mutate source records, or publish autonomously.

---

## 4. Domain boundaries

| Domain | Owns | Main relationships |
|---|---|---|
| Identity & profile | Owner identity, aliases, biography, education, links | Institutions, credentials, organizations |
| Personal journal | Daily entries, memories, reflections, goals | Media, projects, events, feed |
| Publishing | Posts, stories, articles, announcements | Media, comments, reactions, projects |
| Academic | Terms, subjects, lectures, notes, assignments, exams | Institutions, projects, events, documents |
| College contributions | Committees, representation, volunteering, initiatives | Institutions, teams, events, evidence |
| Projects & activities | Projects, tasks, milestones, activities, outcomes | Posts, surveys, events, teams, media |
| Surveys & polls | Forms, questions, options, responses, votes | Projects, subjects, events, reports |
| Events & meetings | Events, agendas, participants, minutes, decisions | Projects, teams, tasks, media |
| Teams & groups | Groups, members, responsibilities, shared activity | Projects, subjects, events |
| Media & documents | Reusable files, albums, media metadata | All content domains |
| Credentials & achievements | Certificates, awards, accomplishments, evidence | Identity, education, projects, institutions |
| Engagement | Comments, replies, reactions, shares, bookmarks | Canonical content records |
| Planning & reporting | Calendar, reminders, goals, summaries, exports | Academic, projects, events, all activity |
| Search & discovery | Search index/projection, sitemap eligibility, metadata | Public records only |
| Administration | Dashboard, authoring, permissions, audit | All owner-managed domains |

A domain owns its data rules and validation. Cross-domain links use explicit relationships and stable IDs; one domain must not write directly into another domain's tables without going through its service contract.

## 5. Content identity, lifecycle, and visibility

### 5.1 Canonical identity

Every public-capable record must have:
- immutable internal ID
- content type
- domain
- stable slug where a detail page is appropriate
- owner/source identity
- language or language-neutral designation
- creation and update timestamps
- publication timestamp when published
- visibility and publication state
- optional relationships to other canonical records

Slugs are unique within the relevant route namespace. Slug changes must preserve redirects or another explicit compatibility mechanism.

### 5.2 Publication states

Owner content uses the following default lifecycle:

`CREATED → VALIDATED → PUBLISHED → UPDATED → ARCHIVED`

Optional owner-selected states:
- `SCHEDULED`
- `UNPUBLISHED`
- `PRIVATE`
- `ARCHIVED`

The public API returns only records whose publication state and visibility allow public access. A successful owner save must invalidate or revalidate affected archives, feed projections, detail pages, and metadata.

### 5.3 Visibility classes

| Class | Examples | Public API/feed/sitemap |
|---|---|---|
| Public owner content | Published journals, posts, projects, credentials, public academic notes | Yes |
| Unlisted owner content | Owner-selected share-by-link item | Detail page only; no public archive/feed/sitemap unless explicitly enabled |
| Private owner content | Personal/private notes or sensitive documents | No |
| Visitor submissions | Comments, survey answers, suggestions, uploaded responses | No raw response exposure by default |
| Moderated visitor content | Approved public comments or owner-approved contributions | Only approved display-safe fields |
| Internal system records | Sessions, tokens, secrets, audit/security events | Never |

The owner's public-by-default preference does not override privacy law, third-party consent, security requirements, or the protection of personal data belonging to other people.

### 5.4 Content relationships

Use typed relationships for:
- journal entry ↔ project
- post/story ↔ project, subject, event, or achievement
- lecture/note/assignment ↔ subject and academic term
- college contribution ↔ institution, committee, event, or project
- survey/poll ↔ project, subject, event, or initiative
- event ↔ project, team, participants, decisions, and tasks
- media/document ↔ any canonical record

Relationship creation must validate that both records exist and that the actor has permission to link them.

---

## 6. Academic domain contract

### 6.1 Hierarchy

`Academic Year → Level → Term/Semester → Subject/Course`

A subject may contain:
- course code and title
- description and learning objectives
- instructor reference when supported by evidence
- references and learning resources
- lectures and lecture materials
- notes, summaries, concepts, terminology, and review questions
- assignments and coursework projects
- exams and deadlines
- progress records and semester summaries

### 6.2 Academic record rules

- Results, grades, attendance, instructors, and completion states are stored only when supplied by a reliable source or explicitly recorded by the owner.
- Do not infer grades or claim attendance.
- Each academic record has an academic term and subject relationship where applicable.
- Public display is the default for owner-authored records, but classmate personal data, private assessment information, and institutional confidential data must be excluded or explicitly protected.
- Academic files use the shared media/document service.

---

## 7. College participation and contributions

Each contribution is one canonical record containing:
- title and description
- contribution type
- date or date range
- institution, college, department, or committee
- owner's role
- optional team/participant references
- evidence and supporting media
- outcomes and deliverables
- related project, event, post, or report references

Contribution types include student representation, committee work, meeting participation, event organization, coordination, student initiatives, scientific contributions, volunteering, proposals, assistance, and university projects.

Do not publish the personal details of other participants without an appropriate basis or consent.

---

## 8. Projects, activities, events, meetings, and teams

### 8.1 Projects

A project owns its description, status, dates, goals, tasks, milestones, participants, deliverables, files, progress records, and outcomes. Posts, journals, surveys, events, and reports reference the project; they are not copied into the project record.

### 8.2 Tasks and milestones

Tasks support title, description, status, priority, due date, completion date, owner, optional assignee, and relationships to a project, subject, or event. A task's status is operational metadata, not a public achievement claim.

### 8.3 Events and meetings

Events support title, description, start/end time, timezone, location, organizer, participants, agenda, related projects, media, and post-event report.

Meetings additionally support minutes, decisions, and follow-up tasks. Meeting records may contain private participant information and require field-level public filtering.

### 8.4 Teams and groups

Teams support purpose, members, responsibilities, tasks, discussions, files, meetings, activities, and collective achievements. Public team display is limited to approved names/roles and records.

---

## 9. Surveys, polls, voting, and suggestions

### 9.1 Survey definition

A survey supports:
- title, description, purpose, instructions
- owner-defined target audience
- start/end time and timezone
- related project, subject, event, or initiative
- stable share URL
- anonymous or identified participation mode
- duplicate-participation policy
- response retention policy
- result visibility policy

### 9.2 Question types

- short text
- long text
- single choice
- multiple choice
- dropdown
- numeric answer
- rating/scale
- yes/no
- date
- file upload, only when necessary and with file restrictions

Each question has a stable ID, order, required flag, localized label/help text, and validated type-specific options.

### 9.3 Responses and privacy

- Each response is associated with a survey and submission timestamp.
- Duplicate prevention is configured per survey.
- Anonymous responses must not be reversibly linked to a visitor identity.
- Identified responses require a clear purpose and appropriate notice.
- Raw answers are private by default.
- Public results expose aggregate values only when the owner enables publication and minimum-count/privacy safeguards are satisfied.
- File responses are private and scanned/validated before any owner review.
- Export operations require owner authorization and produce audit records.

### 9.4 Polls and suggestions

Polls support options, voting rules, participation eligibility, dates, and result visibility. Suggestions support submission, moderation, owner response, optional voting, and links to related projects/events. Poll votes and suggestions are not comments and must retain their own domain semantics.

---

## 10. Engagement and moderation

### 10.1 Interactions

Support:
- likes and extensible reactions
- comments and threaded replies
- mentions where safely supported
- share links and aggregate share counters where measurable
- owner-private bookmarks
- optional content/account follows
- notifications

### 10.2 Identity and anti-abuse

- Reading public content requires no account.
- Write actions require the configured visitor identity, owner session, or another explicit authorization path.
- Rate limits apply to comments, reactions, survey responses, uploads, and authentication endpoints.
- Duplicate reactions are prevented according to actor and content identity.
- Server-side authorization is mandatory.
- Abuse reports and moderation actions are auditable.

### 10.3 Moderation

Visitor comments and suggestions may be held for review or removed. The owner can hide, approve, reject, or delete visitor content. Moderation state is separate from owner-authored publication state.

---

## 11. Media and documents

The shared media service supports images, videos, audio, PDFs, office documents, presentations, academic files, research papers, meeting minutes, and project documents.

Required metadata:
- asset ID and storage key
- MIME type and file size
- checksum
- dimensions or duration when applicable
- original filename and safe display name
- alt text/caption and language
- owner and creation time
- visibility and processing status
- optional relationships to canonical records

Upload validation must enforce allowed types, size limits, safe file names, content-type verification, and access controls. Public media URLs must not expose private assets or storage credentials.

Albums group references to media assets; they do not duplicate the files.

---

## 12. Unified feed, archives, and discovery

### 12.1 Feed behavior

The feed aggregates eligible published records from the canonical content registry and domain models. It must:
- order by publication timestamp descending, then stable ID
- use cursor pagination
- filter by domain, type, date range, project, subject, event, and tag
- return one item per canonical record
- exclude private, unlisted, pending, rejected, and internal records unless a specific authorized view allows them
- return a canonical detail URL for each item

### 12.2 Domain archives

Each domain has a public landing/archive when it has public records. Archives support pagination and relevant filters. Empty states must be truthful and must not insert illustrative or fabricated content.

### 12.3 Search

Search indexes only records eligible for public discovery. Search results must link to canonical detail pages and respect publication/visibility changes. Private submissions and internal records must never leak through search, autocomplete, APIs, or analytics.

---

## 13. Reports, calendar, tasks, goals, and dashboard

### 13.1 Reports

Daily, weekly, monthly, semester, yearly, and custom reports are generated from stored records and recorded timestamps. A report may summarize:
- content additions
- completed tasks and milestones
- project progress
- academic records and participation
- college contributions
- events and meetings
- published posts and media
- survey/poll aggregate results
- achieved goals and outstanding tasks

Every reported count must be reproducible from source records. AI-generated prose must link back to the records used.

### 13.2 Calendar

Calendar entries can reference exams, assignment deadlines, events, meetings, milestones, reminders, and personal goals. Store timezone explicitly and distinguish all-day items from timed events.

### 13.3 Dashboard

The owner dashboard aggregates latest posts/journals, upcoming calendar entries, tasks, active projects, academic subjects, contributions, surveys, achievements, and quick-create actions. Dashboard values are computed from source data; no manually invented totals.

---

## 14. API contracts

These are logical contracts; final route names and payload schemas are registered in the API contract before each implementation slice.

| Capability | Method | Logical route | Access |
|---|---|---|---|
| Unified public feed | GET | `/api/public/feed` | Public |
| Public domain archive | GET | `/api/public/archives/{domain}` | Public |
| Public content detail | GET | `/api/public/content/{type}/{slug}` | Public if published |
| Create owner content | POST | `/api/admin/content/{type}` | Owner + content.write |
| Update owner content | PATCH | `/api/admin/content/{type}/{id}` | Owner + content.write |
| Archive owner content | POST/PATCH | `/api/admin/content/{type}/{id}/archive` | Owner + content.manage |
| Upload media | POST | `/api/admin/media` | Owner + media.write |
| Public survey definition | GET | `/api/public/surveys/{slug}` | Public if active |
| Submit survey response | POST | `/api/public/surveys/{slug}/responses` | Valid participant |
| Manage survey | POST/PATCH | `/api/admin/surveys` | Owner + survey.manage |
| Comments/reactions | POST/DELETE | `/api/public/content/{id}/interactions` | Visitor identity + rate limits |
| Owner dashboard | GET | `/api/admin/dashboard` | Owner session |

Compatibility:
- Existing routes such as `/api/diaries` remain supported while clients are migrated.
- Do not break existing API contracts as part of unrelated domain work.
- All inputs are validated server-side; SQL values are parameterized.
- Mutating endpoints return a stable response envelope and machine-readable error code.
- Pagination, sorting, filters, and maximum page sizes are explicitly bounded.
- No API response may return secrets, session tokens, raw private submissions, or unrestricted internal audit data.

---

## 15. Localization and public URLs

- Arabic is the default public locale; English is supported.
- RTL/LTR is derived from the resolved locale.
- Canonical URL and reciprocal language alternate URLs are required where both language versions exist.
- Slugs remain stable across locale variants unless a documented route policy requires otherwise.
- A record with only one authored language must not receive fabricated translated content.
- Public detail pages provide title, description, social metadata, and suitable structured data.
- Sitemap eligibility follows publication and visibility rules.
- When a public record is created, updated, unpublished, or archived, affected routes and sitemap output are revalidated.

## 16. Audit, revision history, and data integrity

- Owner create/update/archive/publish operations are auditable.
- Preserve actor, action, record identity, timestamp, and safe change summary.
- Do not place secrets, full tokens, or unnecessary personal data in audit logs.
- Use soft archive where restoration is required; destructive deletion requires a separately defined retention policy.
- Foreign-key and uniqueness constraints enforce domain relationships.
- Idempotency is required for externally retried operations where duplicate writes would be harmful.
- Public aggregates must be derived from canonical records, not independently edited counters except for explicitly modeled counters such as current likes.

## 17. Database and migration constraints

1. PostgreSQL remains the system of record.
2. Migrations are sequential, additive where possible, reviewed, and recorded in `_mghal_migrations`.
3. Production and Staging migration histories are currently divergent; the nine Staging-only migration IDs must be reconciled before any migration sequence that could collide with them is approved.
4. Existing `daily_posts`, `articles`, `media`, `comments`, and `reactions` are not to be duplicated or destructively replaced.
5. No `prisma db push`.
6. Do not recreate Cloudflare D1.
7. Do not apply migrations or seed data to Production or Staging as part of this specification.
8. New academic, survey, poll, event, and team tables are target requirements, not existing tables.

## 18. Security and privacy requirements

- Owner management routes require a valid owner session and explicit permission.
- Visitor endpoints have rate limits and abuse protections.
- Survey anonymity and respondent privacy are enforced server-side.
- Third-party personal data is not made public by the owner-content default.
- Uploads are validated and private files remain access-controlled.
- Structured data and public feed payloads contain only approved public fields.
- Secrets and session material never appear in client bundles, HTML, logs, public APIs, or sitemaps.

## 19. AI assistance contract

AI may:
- suggest categories and tags
- summarize journals and study notes
- draft periodic reports
- analyze aggregate survey results
- find related records
- prepare search summaries

AI must:
- cite or reference the source records used
- distinguish source facts from generated interpretation
- mark missing information as unavailable
- require owner review before saving a generated draft
- never invent dates, grades, people, results, achievements, attendance, citations, or progress
- never publish or alter canonical records autonomously

## 20. Implementation dependencies and sequence

The following dependencies govern implementation slices; they do not change the master roadmap phase order:

1. Confirm current schema and migration ownership before any data-model migration.
2. Finalize owner identity and permission contracts before adding new owner-write endpoints.
3. Establish canonical content identity and publication metadata before building the unified feed across all domains.
4. Reuse media/document services before adding domain-specific file storage.
5. Build academic terms and subjects before lectures, notes, assignments, exams, and academic reports.
6. Build project/event relationships before project-linked surveys, contributions, or periodic reports.
7. Build survey definitions and response privacy before analytics and public result pages.
8. Build canonical detail pages and publication invalidation before automating sitemap updates.
9. Build source-grounded reporting before AI-generated summaries.

---

## 21. Phase 1 deliverable checklist

| Deliverable | Status |
|---|---|
| Unified product requirements | Documented here |
| Domain model and content type registry | Documented here at contract level |
| API and interaction contracts | Logical contracts documented; per-slice schemas remain implementation deliverables |
| Visibility and permission matrix | Documented in Sections 5 and 10 |
| Publication/feed/archive specification | Documented in Sections 5, 12, and 15 |
| Academic, survey, event, and reporting specifications | Documented in Sections 6, 8, 9, and 13 |
| Architecture Decision Records | ADR-001 through ADR-007 documented |
| Production/Staging data boundary | Recorded; migration divergence remains a blocker for new migrations |

## 22. Open implementation decisions

These decisions are intentionally deferred until the relevant implementation slice, because they require exact code/schema evidence:
- final physical schema and migration IDs for the shared content identity registry
- migration/backfill strategy for `daily_posts` and `articles`
- whether public reactions remain anonymous, token-based, or optionally identity-linked per action
- survey retention duration and minimum aggregate-publication threshold
- media storage provider and processing lifecycle
- exact route registration for every new domain
- whether the unified feed is assembled in SQL, application services, or a database view

No open decision authorizes a database write. Each must be resolved in a small Architecture Decision Record before the affected implementation or migration begins.

---
**End of Phase 1 product and architecture specification.**
