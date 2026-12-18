# M.GH.AL Unified Product Requirements & Domain Architecture

**Document ID:** MGHAL-PHASE1-ARCH-001  
**Version:** 1.0.0  
**Date:** 2026-12-18  
**Status:** Phase 1 specification  
**Authority:** [M.GH.AL Master Engineering Roadmap](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md), v2.0.0  
**Execution ledger:** [Unified Execution Ledger](../engineering/UNIFIED_EXECUTION_LEDGER_2026-12-18.md)

## 1. Purpose

This document converts the unified master roadmap into a product and architecture contract. It is a supporting specification, not a parallel roadmap. It does not claim that proposed tables, APIs, or modules already exist and does not authorize database writes or deployment.

M.GH.AL is a single-owner, bilingual personal, academic, professional, and interactive life platform within the M.GH.AL Technology Ecosystem.

## 2. Product requirements

The platform supports:
1. Personal journals, memories, ideas, reflections, goals, milestones, and life timeline.
2. Posts, stories, articles, announcements, photos, albums, video, and audio.
3. Academic years, levels, terms, subjects, lectures, notes, resources, assignments, exams, and progress.
4. College participation, committees, student representation, volunteering, initiatives, and documented contributions.
5. Projects, activities, tasks, milestones, events, meetings, teams, and outcomes.
6. Surveys, polls, voting, suggestions, responses, analysis, and reports.
7. Achievements, credentials, certificates, research, publications, and documents.
8. Comments, replies, reactions, sharing, bookmarks, notifications, and moderation.
9. Calendar, reminders, goals, periodic reports, analytics, and a personal dashboard.
10. One owner-facing content creation and management center.

Owner-authored content is public and published immediately by default after validation and successful persistence. The owner may explicitly choose a non-public or scheduled state for exceptional records. Visitor submissions, respondent data, secrets, authentication material, security/audit records, and third-party personal data follow separate privacy rules.

## 3. Architecture decisions

### ADR-001 — Modular monolith
Keep the current Next.js application, Node.js API runtime, and PostgreSQL system of record. Enforce domain boundaries through modules and contracts; do not introduce microservices or a new ORM as a prerequisite.

### ADR-002 — Public by default
Ordinary owner-authored records move from `CREATED → VALIDATED → PUBLISHED` after a successful save. No routine draft/review/approval gate. Scheduling, unpublishing, and private visibility are explicit owner choices. Visitor content has its own moderation lifecycle.

### ADR-003 — Canonical record, multiple projections
A content record is created once. Domain archives, project/subject/event pages, stories, and the unified feed reference the same canonical record. Do not copy content rows to populate different views.

Target pattern:
- A shared content identity/publication envelope defines ID, domain, type, slug, language, visibility, publication state, and timestamps.
- Typed domain records store domain-specific fields.
- The identity envelope and typed record have a one-to-one relationship.
- Existing `daily_posts` and `articles` remain separate legacy models until a safe compatibility/backfill plan is approved.
- A future content registry is a target design only; it is not an existing production table.

### ADR-004 — Unified feed is a read projection
The feed is assembled from eligible canonical records; it is not a second write store. Each feed item includes canonical ID, type, domain, URL, title/excerpt, safe media preview, publication timestamp, locale, optional related-record IDs, and display-safe interaction aggregates. It must deduplicate by canonical ID, use deterministic ordering, and support cursor pagination.

### ADR-005 — Reusable media
Store each binary asset once. Records and albums reference reusable media assets. Track MIME type, size, checksum, dimensions/duration, storage key, alt text, language, owner, date, visibility, and processing state. Never expose private assets or storage credentials.

### ADR-006 — Single owner and controlled visitors
The owner is the only platform-wide content manager. Public reading requires no account. Visitor interactions use the existing visitor/follower identity mechanisms where appropriate. Do not introduce public self-service accounts or multi-tenant ownership implicitly. Authorization is enforced server-side.

### ADR-007 — AI assists, owner publishes
AI may classify, summarize, analyze, search, and draft from saved records. It cannot invent facts, mutate source records, or publish autonomously.

## 4. Domain boundaries

| Domain | Owns | Relationships |
|---|---|---|
| Identity/profile | Identity, aliases, biography, education, links | Institutions, credentials, organizations |
| Personal journal | Entries, memories, reflections, goals | Media, projects, events, feed |
| Publishing | Posts, stories, articles, announcements | Media, comments, reactions, projects |
| Academic | Terms, subjects, lectures, notes, assignments, exams | Institutions, projects, events, documents |
| College contributions | Committees, representation, volunteering, initiatives | Institutions, teams, events, evidence |
| Projects/activities | Projects, tasks, milestones, activities, outcomes | Posts, surveys, events, teams |
| Surveys/polls | Forms, questions, options, responses, votes | Projects, subjects, events, reports |
| Events/meetings | Events, agendas, participants, minutes, decisions | Projects, teams, tasks, media |
| Teams/groups | Members, responsibilities, shared tasks/files | Projects, subjects, events |
| Media/documents | Reusable files and metadata | All content domains |
| Credentials/achievements | Certificates, awards, evidence | Identity, education, projects, institutions |
| Engagement | Comments, replies, reactions, shares, bookmarks | Canonical content records |
| Planning/reporting | Calendar, reminders, goals, summaries, exports | Academic, projects, events, all activity |
| Administration | Dashboard, authoring, permissions, audit | All owner-managed domains |

A domain owns its validation and data rules. Cross-domain links use stable IDs and explicit relationships; one domain must not write directly into another domain's internal tables.

## 5. Content identity and visibility

Every public-capable record needs an immutable ID, content type, domain, stable slug when a detail page is appropriate, owner/source identity, language, creation/update timestamps, publication timestamp, visibility, and publication state.

Owner lifecycle:
`CREATED → VALIDATED → PUBLISHED → UPDATED → ARCHIVED`

Optional owner-selected states: `SCHEDULED`, `UNPUBLISHED`, `PRIVATE`, `UNLISTED`, and `ARCHIVED`.

| Visibility class | Examples | Public feed/API/sitemap |
|---|---|---|
| Public owner content | Published journal, post, project, credential | Yes |
| Unlisted | Owner-selected share-by-link item | Detail only unless explicitly included |
| Private | Sensitive notes/documents | No |
| Visitor submissions | Comments, survey answers, suggestions, uploads | Raw data no |
| Approved visitor content | Moderated public comment | Approved display-safe fields only |
| Internal system records | Sessions, tokens, secrets, audit/security records | Never |

The public-by-default preference does not override third-party consent, confidentiality, security, or privacy obligations.

Relationships include journal↔project, post/story↔project/subject/event/achievement, lecture/note/assignment↔subject/term, contribution↔institution/committee/event/project, survey/poll↔project/subject/event, event↔project/team/tasks, and media/document↔any canonical record.

## 6. Academic and college participation

Hierarchy: `Academic Year → Level → Term/Semester → Subject/Course`.

A subject may contain course code, title, description, learning objectives, instructor reference when evidenced, references, lectures, summaries, notes, concepts, terminology, review questions, assignments, coursework projects, exams, deadlines, progress, and semester summaries.

Academic rules:
- Store grades, attendance, instructors, results, and completion only when supplied by a reliable source or explicitly recorded.
- Never infer grades, attendance, or outcomes.
- Academic records link to a term and subject when applicable.
- Public display is the default for owner-authored records, but classmates' personal data and institutional confidential information remain protected.

Each college contribution has title, description, type, date/range, institution/department/committee, owner's role, optional team/participants, evidence, outcomes, and links to related records. Do not expose other participants' personal details without a valid basis or consent.

## 7. Projects, events, meetings, teams

Projects own their descriptions, status, dates, goals, tasks, milestones, participants, deliverables, files, progress, and outcomes. Posts, surveys, events, and reports link to the project rather than being copied into it.

Tasks support title, description, status, priority, due/completion dates, owner, optional assignee, and project/subject/event links.

Events support title, description, start/end time, timezone, location, organizer, participants, agenda, related projects, media, and post-event report. Meetings additionally support minutes, decisions, and follow-up tasks. Team records support purpose, members, responsibilities, tasks, discussions, shared files, meetings, activities, and collective achievements.

## 8. Surveys, polls, and suggestions

Survey definition fields: title, purpose, description, instructions, audience, start/end times and timezone, related project/subject/event, share URL, anonymous/identified mode, duplicate policy, retention, and result visibility.

Question types: short/long text, single/multiple choice, dropdown, numeric, rating scale, yes/no, date, and restricted file upload.

Response rules:
- Store response timestamp and survey relationship.
- Duplicate prevention is configurable.
- Anonymous responses must not be reversibly linked to visitor identity.
- Identified responses require clear notice and purpose.
- Raw answers are private by default.
- Public results expose aggregates only when enabled and privacy thresholds are met.
- File responses remain private and validated.
- Exports require owner authorization and audit records.

Polls have options, voting eligibility/rules, dates, and result visibility. Suggestions have submission, moderation, owner response, optional voting, and related-record links.

## 9. Engagement and moderation

Support likes/extensible reactions, comments, threaded replies, safe mentions, share links/counters, owner-private bookmarks, optional follows, and notifications.

Read access is public. Write actions require a configured visitor identity or owner session. Apply rate limits to comments, reactions, uploads, survey responses, and authentication. Prevent duplicate reactions per actor/content. Moderation state is separate from owner publication state. Abuse reports and moderation actions are auditable.

## 10. Media and documents

Support images, videos, audio, PDFs, office documents, presentations, academic files, research papers, meeting minutes, and project documents. Required metadata: asset ID, storage key, MIME type, size, checksum, dimensions/duration, original/safe filename, alt text/caption, language, owner, creation date, visibility, processing state, and linked records.

Uploads require type/size validation, safe filenames, content-type verification, access control, and appropriate scanning. Albums group asset references without duplicating binaries.

## 11. Unified feed, archives, and search

Feed:
- only eligible published records
- deterministic order by publication time descending, then stable ID
- cursor pagination
- filters by domain, type, date, project, subject, event, and tag
- one item per canonical ID
- canonical detail URL on every item
- no private, unlisted, pending, rejected, or internal records in public results

Each domain has an independent landing/archive when public records exist. Empty states are truthful and never inject illustrative content. Search indexes only records eligible for public discovery and respects visibility changes.

## 12. Reports, calendar, goals, dashboard

Daily, weekly, monthly, semester, yearly, and custom reports derive from stored records. They may summarize additions, tasks, milestones, project progress, academic activity, contributions, events, posts/media, survey aggregates, goals, and outstanding work. Every metric must be reproducible from source records.

Calendar supports exams, deadlines, events, meetings, milestones, reminders, and goals; store timezone and distinguish all-day from timed entries. Dashboard aggregates recent content, upcoming events, tasks, active projects, academic subjects, contributions, surveys, achievements, feed highlights, and quick-create actions. No manually invented totals.

## 13. API contracts

Logical contracts; final route and payload schemas are registered before each implementation slice.

| Capability | Method | Logical route | Access |
|---|---|---|---|
| Unified feed | GET | `/api/public/feed` | Public |
| Domain archive | GET | `/api/public/archives/{domain}` | Public |
| Content detail | GET | `/api/public/content/{type}/{slug}` | Published records |
| Create owner content | POST | `/api/admin/content/{type}` | Owner + content.write |
| Update owner content | PATCH | `/api/admin/content/{type}/{id}` | Owner + content.write |
| Archive content | POST/PATCH | `/api/admin/content/{type}/{id}/archive` | Owner + content.manage |
| Upload media | POST | `/api/admin/media` | Owner + media.write |
| Survey definition | GET | `/api/public/surveys/{slug}` | Active public survey |
| Survey response | POST | `/api/public/surveys/{slug}/responses` | Eligible participant |
| Manage survey | POST/PATCH | `/api/admin/surveys` | Owner + survey.manage |
| Interactions | POST/DELETE | `/api/public/content/{id}/interactions` | Visitor identity + limits |
| Dashboard | GET | `/api/admin/dashboard` | Owner session |

Existing routes such as `/api/diaries` remain compatible during migration. Validate all inputs server-side, parameterize SQL, bound pagination, use stable response/error envelopes, and never return secrets, tokens, raw private submissions, or unrestricted audit data.

## 14. Localization, SEO, audit

Arabic is the default locale; English is supported. Use correct RTL/LTR, stable slugs, canonical URLs, reciprocal language alternates where both versions exist, social metadata, and appropriate structured data. Do not fabricate translations. Sitemap eligibility follows publication and visibility. Creation/update/unpublish/archive must revalidate affected pages and sitemap output.

Audit owner create/update/archive/publish operations with actor, action, record ID, timestamp, and safe change summary. Never log secrets or full tokens. Use soft archive where restoration is required. Use foreign keys/uniqueness constraints for domain relationships and idempotency where retries could duplicate writes.

## 15. AI contract

AI may classify, summarize journals/study notes, draft periodic reports, analyze aggregate survey results, find related records, and prepare search summaries. Outputs must reference source records, distinguish fact from interpretation, mark missing data, and require owner review before saving. AI must never invent dates, grades, people, results, attendance, achievements, citations, or progress, and must never publish autonomously.

## 16. Database and migration constraints

1. PostgreSQL remains the system of record.
2. Migrations are sequential, reviewed, recorded in `_mghal_migrations`, and additive where possible.
3. Production has 13 migration rows; Staging has 22, with IDs `0014`–`0022` not present in Production. Reconcile this divergence before approving any new migration sequence that may collide.
4. Do not duplicate or destructively replace existing `daily_posts`, `articles`, `media`, `comments`, or `reactions`.
5. No `prisma db push`; do not recreate Cloudflare D1.
6. Proposed academic, survey, poll, event, and team tables are not current production tables.
7. This document performs no migration, seed, or database write.

## 17. Implementation dependencies

1. Confirm schema and migration ownership before data-model migrations.
2. Finalize owner identity/permissions before new owner-write endpoints.
3. Define canonical content identity/publication metadata before the cross-domain feed.
4. Reuse media/document services before domain-specific storage.
5. Build terms/subjects before lectures, notes, assignments, exams, and academic reports.
6. Build project/event relationships before linked surveys and reports.
7. Define response privacy before survey analytics/public results.
8. Build canonical detail pages and cache invalidation before sitemap automation.
9. Build source-grounded reports before AI summaries.

## 18. Phase 1 deliverables

| Deliverable | Status |
|---|---|
| Unified product requirements | Documented |
| Domain model/content type registry | Documented at contract level |
| API and interaction contracts | Logical contracts documented; concrete payload schemas are per-slice work |
| Visibility and permission matrix | Documented in Sections 5 and 9 |
| Publication/feed/archive specification | Documented in Sections 3, 5, and 11 |
| Academic, survey, event, reporting specifications | Documented in Sections 6–8 and 12 |
| Architecture decisions | ADR-001 through ADR-007 |

## 19. Deferred decisions

The following require exact implementation/schema evidence and an ADR before the affected work:
- physical schema and migration IDs for the shared content registry
- backfill/compatibility plan for `daily_posts` and `articles`
- visitor identity model per reaction/comment
- survey retention and aggregate-publication thresholds
- media storage provider and processing lifecycle
- exact route registration for every domain
- feed implementation as SQL, application projection, or database view

No deferred decision authorizes a database write.

---
**End of Phase 1 specification.**
