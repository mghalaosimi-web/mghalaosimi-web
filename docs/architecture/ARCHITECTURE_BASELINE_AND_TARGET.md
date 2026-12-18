# M.GH.AL — Architecture Baseline and Target Architecture

**Canonical roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md)  
**Document ID:** MGHAL-ARCH-BASELINE-001  
**Snapshot:** 2026-12-18  
**Status:** Architecture working specification — Phase 1 review required

This document records the observed architecture and translates the canonical roadmap's target architecture into explicit system boundaries. It does not create a competing roadmap or authorize infrastructure changes.

## Companion architecture records

- [Infrastructure and Deployment Architecture](INFRASTRUCTURE_AND_DEPLOYMENT_ARCHITECTURE.md)
- [Request Flow, Security Boundaries and Access Model](REQUEST_FLOW_SECURITY_AND_ACCESS_MODEL.md)
- [Content Lifecycle and Data Governance](CONTENT_LIFECYCLE_AND_DATA_GOVERNANCE.md)
- [Phase 0 baseline evidence](../engineering/PHASE0_BASELINE_REPORT_2026-12-18.md)
- [API and CMS baseline](../engineering/API_AND_CMS_BASELINE_2026-12-18.md)
- [Live PostgreSQL schema dictionary](../database/SCHEMA_DICTIONARY_2026-12-18.md)
- [Migration governance baseline](../database/MIGRATION_GOVERNANCE_BASELINE_2026-12-18.md)

## 1. Architectural direction

Adopt an **incremental modular monolith**:

- One coherent Next.js public application and Node.js API deployment on Vercel.
- One separate static-only Cloudflare Workers Static Assets deployment for the admin presentation; it calls the existing Vercel API and has no database/API binding.
- One primary Neon PostgreSQL database.
- Explicit domain and application boundaries inside the repository.
- A shared API runtime with PostgreSQL data access.
- External providers isolated behind adapters.
- No microservices unless measured scale, security isolation, independent team ownership or operational requirements justify them.

The objective is to make future development modular and safe without introducing infrastructure complexity prematurely.

## 2. Current architecture — as observed

### 2.1 Experience layer
- Next.js App Router with React and TypeScript.
- Arabic/English public experience.
- Public pages and reusable components.
- RTL/LTR and light/dark design support.
- Static admin shell currently present at `public/admin/index.html`, with static assets in `public/assets/`.
- Main branch does not currently contain an `app/admin/page.tsx` route.

### 2.2 API/application boundary
- `app/api/[...path]/route.ts` accepts GET, HEAD, POST, PATCH, DELETE and OPTIONS.
- It delegates to `lib/mghal-api-runtime.mjs`.
- Runtime validates supported methods and caps request bodies at 2.5 MB.
- Runtime maps supported paths to the shared API handler.
- Admin authorization logic is implemented server-side in the backend handler; every route still needs endpoint-by-endpoint acceptance evidence.

### 2.3 Domain/application logic
The shared handler in `mghal-backend/api-handler.mjs` contains request routing, authentication/session checks, permission gates, data validation and domain operations. The current implementation centralizes many concerns in a large handler. It is functional legacy architecture that should be decomposed incrementally behind tests, not rewritten wholesale.

### 2.4 Data access
- `mghal-backend/node/postgres-adapter.mjs` provides a prepared-query compatibility interface.
- The adapter translates positional `?` placeholders to PostgreSQL `$n`.
- `PgPreparedDatabase` provides `prepare/bind/first/all/run/batch`.
- Runtime uses `pg.Pool` and Neon PostgreSQL.
- The shared handler receives a PostgreSQL adapter as `env.DB`; this is not a Cloudflare D1 connection.

### 2.5 Infrastructure
- Vercel Node.js functions host the public Next.js application and shared API.
- The owner-approved admin host is a separate static asset surface only; it does not host application logic or data.
- Neon PostgreSQL 17 is the primary database.
- GitHub stores source, SQL artifacts, workflows and documentation.
- GitHub Actions run the quality pipeline.
- External public identities and credential issuers are linked by URLs; URL presence alone does not prove an authenticated integration.
- Object storage provider and its current active binding require fresh verification before a media architecture decision.

## 3. Target logical layers

```text
Browser / Search Engine
        |
        v
Experience Layer
  - Public pages
  - Admin interface
  - Shared design system
  - Locale / RTL / LTR
        |
        v
Application Layer
  - Use cases
  - Validation
  - Authorization
  - Publication workflows
  - Integration orchestration
  - Cache invalidation
        |
        v
Domain Layer
  - Identity / CV
  - Projects / Repositories
  - Organizations / Institutions
  - Credentials / Education / Skills
  - Research / Publications / Labs
  - Media / Editorial / Contact
  - Engagement / Integrations / Audit
        |
        v
Data Access Layer
  - Query/repository modules
  - Transactions
  - Read models
  - Migration registry / runner
        |
        v
Infrastructure Layer
  - Vercel Node.js
  - Neon PostgreSQL
  - Approved object storage
  - GitHub / CI
  - Monitoring / backups
```

## 4. Boundary rules

1. Page components must not execute migration logic.
2. Pages must call application services or well-defined server data loaders, not construct SQL.
3. Public read models must filter publication state and public visibility in the database query.
4. Private drafts, admin notes, credentials/secrets and personal contact data must never enter public DTOs.
5. Authorization must be enforced server-side for every protected operation.
6. Domain rules must not be duplicated between page components and API handlers.
7. External providers must be isolated behind adapters; provider outages must not corrupt canonical owner-authored records.
8. Transactions must cover multi-record state changes.
9. Cache invalidation follows successful publication transactions only.
10. Static generation, dynamic rendering and cache behavior must be selected per route according to freshness, privacy and operational evidence.
11. Existing canonical URLs must remain stable or receive explicit redirects.
12. No domain module may create a second competing source of truth.

## 5. Domain module map

| Module | Canonical responsibility | Core relationships |
|---|---|---|
| Identity | Names, aliases, biography, public profile | Links, education, CV, evidence |
| Profiles & CV | CV sections, profile variants, export snapshots | Identity, education, experience, skills |
| Projects | Product/project lifecycle and public details | Repositories, ownership, contributors, media |
| Organizations | Organization identity and branches | Repositories, projects, people |
| Institutions | Educational/institutional identity | People, repositories, education |
| Repositories | External repository references and snapshots | Projects, organizations, institutions |
| Ownership & Contributions | Ownership, collaboration, license and attribution | Projects, people, organizations |
| Credentials | Certificates, issuers and verification evidence | Skills, education, media, source records |
| Education | Institution, program, dates, courses | Identity, institutions |
| Skills | Taxonomy and evidence | Projects, credentials, learning |
| Experience | Work, volunteering, activities | Identity, organizations, evidence |
| Research | Questions, methods, sources and findings | Publications, references, files |
| Publications | Manuscript and publication lifecycle | Research, authors, identifiers |
| Labs | Experiments, artifacts and reproducibility | Projects, repositories, media |
| Media | Assets, variants, rights and access | All content domains |
| Localization | Translation and completeness | Every localized domain |
| Publishing | Draft/review/approval/publish/archive | Every public content domain |
| Engagement | Follows, reactions, comments and consent | Visitors, projects, moderation |
| Contact | Inbox, retention and response workflow | Admin users, audit |
| Analytics | Privacy-aware aggregate metrics | Events and reporting |
| Integrations | External account scopes and sync jobs | GitHub, ORCID, Credly, Vercel |
| Audit | Actor/action/time and before/after references | All privileged mutations |
| Settings | Operational settings and feature flags | Platform runtime |

This is a logical map, not a mandate to create one table per module. Normalize against verified use cases and the existing schema.

## 6. Proposed internal code boundaries

Target organization (illustrative; do not move files until dependency mapping and tests exist):

```text
app/
  (public)/
  admin/
  api/
src/
  modules/
    identity/
    projects/
    organizations/
    institutions/
    credentials/
    education/
    skills/
    research/
    labs/
    media/
    publishing/
    engagement/
    contact/
    integrations/
    audit/
  application/
    services/
    validation/
    authorization/
  infrastructure/
    database/
    storage/
    external/
    observability/
  shared/
    contracts/
    errors/
    localization/
    security/
```

This is a target boundary model, not a directive to restructure the repository in one large change. Incremental extraction must preserve import paths and route behavior until each module is tested.

## 7. Core cross-cutting contracts to define in Phase 1

- API response/error envelope and status semantics.
- Validation schema ownership and request-size limits.
- Authorization policy contract and permission matrix.
- Public DTO and private DTO separation.
- Locale-aware content shape and missing-translation behavior.
- Publication state machine and evidence-verification state.
- Repository/query transaction contract.
- Audit event schema.
- Media storage adapter and asset lifecycle.
- Integration sync contract: direction, idempotency, conflict resolution, retries and disconnect.
- Cache tags/keys and invalidation rules.
- Logging fields and redaction policy.

## 8. Architecture decisions and constraints

| ID | Decision / constraint | Status |
|---|---|---|
| ADR-001 | Keep an incremental modular monolith on Next.js + Vercel + Neon, with a separate static-only admin presentation host | Roadmap-directed; owner approval recorded 2026-12-18 |
| ADR-002 | PostgreSQL is the single primary database; no D1 recreation | Fixed constraint |
| ADR-003 | SQL migrations remain explicit and versioned; no `prisma db push` | Fixed constraint |
| ADR-004 | No Prisma adoption is assumed; current main has `pg` and no Prisma schema/dependency | Observed state |
| ADR-005 | Preserve public URLs and use deliberate redirects | Fixed quality rule |
| ADR-006 | Public pages read published, public-safe records only | Target security rule |
| ADR-007 | External integrations are adapters, not canonical data owners | Target data-governance rule |
| ADR-008 | Performance tuning follows correctness, security, data and functional completion unless a blocker is proven | Program sequencing principle |

## 9. Known architecture risks

1. Large shared API handler concentrates routing, authentication, permissions and domain operations.
2. Static admin shell and API operations require end-to-end CMS acceptance; visual presence is not proof of complete CMS.
3. Legacy compatibility interface resembles D1/SQLite while the runtime is PostgreSQL; tests must protect the adapter boundary.
4. Database migration artifacts are split across two directories with duplicate 0006 names.
5. Some public content remains code-backed or hybrid; authoritative source per domain must be inventoried before migrating it.
6. Vercel production metadata and main HEAD are not currently aligned in the captured deployment snapshot.
7. Object storage provider and backup/restore behavior are not yet established with current evidence.

## 10. Phase 1 exit criteria

- Domain ownership and boundaries approved.
- Public/private classification documented.
- API and admin contracts documented.
- Permission matrix documented.
- Publication and evidence states defined.
- Localization and media contracts defined.
- Migration governance design approved.
- ADRs reviewed.
- No unresolved P0 ambiguity for the first implementation unit.

**No application code or infrastructure changes are authorized by this architecture document alone.**