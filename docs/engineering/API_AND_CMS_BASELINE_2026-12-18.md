# M.GH.AL — API and CMS Baseline Inventory

**Canonical roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md)  
**Snapshot:** 2026-12-18  
**Source:** `app/api/[...path]/route.ts`, `lib/mghal-api-runtime.mjs`, `mghal-backend/api-handler.mjs`, current `main`.  
**Status:** Static source inventory; endpoint behavior and authorization still require automated integration acceptance.

## 1. Runtime boundary

The Next.js catch-all route dispatches supported HTTP methods to `handleMghalApiRequest`. The runtime maps health/readiness and public/admin paths to the shared handler. It creates a PostgreSQL pool and injects the `PgPreparedDatabase` adapter.

The API handler currently exposes a large centralized route switch/conditional tree. It is the active implementation baseline; do not assume an endpoint exists because a table or UI card exists.

## 2. Route inventory observed in source

### Health and readiness
- `GET /api/health` — database connectivity check.
- `GET /api/ready` — readiness check via the PostgreSQL health module.

### Public project and diary engagement
- `POST|DELETE /api/public/projects/:slug/follow`
- `GET /api/public/project-follows`
- `GET|POST /api/diaries`
- `POST /api/diaries/:uuid/like`

### Public identity and visitor sessions
- `POST /api/public/visitors`
- `GET /api/public/followers/count`
- `POST /api/public/followers/status`
- `POST /api/public/followers/guest`
- `POST|DELETE /api/public/followers`
- `POST /api/public/events`

### Google identity linking
- `GET /api/public/auth/google/config`
- `POST /api/public/auth/google/start`
- `GET /api/public/auth/google/callback`
- `POST /api/public/auth/google/status`

The source includes state/transaction and PKCE-related logic. A real browser OAuth flow, verified email, callback registration and production credentials still require separate acceptance. Source presence is not proof of a working external integration.

### Public content and engagement
- `GET /api/public/articles`
- `GET /api/public/articles/:slug`
- `GET|POST /api/public/comments`
- `GET|POST|DELETE /api/public/site-reactions`
- `GET|POST|DELETE /api/public/reactions`
- `POST /api/public/contact-messages`
- `GET /api/public/media/:id`

### Administrative authentication and bootstrap
- `GET /api/admin/bootstrap/status`
- `POST /api/admin/bootstrap`
- `POST /api/admin/bootstrap/rotate`
- `POST /api/admin/auth/login`
- `POST /api/admin/auth/logout`

### Administrative management
- `GET|POST /api/admin/users`
- `PATCH /api/admin/users/:id`
- Generic resource CRUD under `/api/admin/:resource` for the exact current allow-list below.
- `GET|POST /api/admin/media`
- `GET|DELETE /api/admin/media/:id`
- `GET /api/admin/dashboard`
- `GET /api/admin/followers`
- `PATCH /api/admin/followers/:id`
- `GET /api/admin/contact-messages`
- `PATCH /api/admin/contact-messages/:id`
- `GET /api/admin/comments`
- `PATCH /api/admin/comments/:id`
- `GET /api/admin/analytics`

## 3. Generic content resource allow-list in current main

The current `resources` map in `mghal-backend/api-handler.mjs` supports generic administrative read/create/update/delete for only:

1. `projects`
2. `certificates`
3. `articles`
4. `skills`
5. `education`
6. `achievements`
7. `identity`
8. `technologies`

It applies permission checks for content read/write/delete and writes audit records for generic create/update/delete operations. Some entity-specific validation exists (notably project status and article locale/status/body), but field/type validation is not uniformly comprehensive across every resource. A per-field schema and domain validation contract is required before expanding this surface.

## 4. Public resource allow-list in current main

The current `GET /api/public/:resource` map supports only:

- `identity`
- `education`
- `skills`
- `projects`
- `certificates`
- `achievements`
- `technologies`

Articles, media, engagement and diaries have separate routes.

The current public resource map does not include the new staging catalog entities:
- `organizations`
- `organization_repositories`
- `institutions`
- `institution_people`
- `institution_repositories`
- `resume_sections`
- `profile_links`
- `credly_skill_wallet`
- `learning_progress`

No matching generic admin CRUD allow-list exists for these new entities in current main. Their presence in Staging or in a feature branch does not mean the current main website or CMS consumes them.

## 5. Current content source split — verified code references

| Content area | Current main source observed | Status |
|---|---|---|
| Projects | `data/projects.ts` | Code-backed catalogue |
| Organizations | `data/organizations.ts` | Code-backed catalogue |
| Institutions | `app/institutions/page.tsx` | Significant profile copy is inline in page component |
| Credentials | `lib/credentials-data.ts` | Code-backed credential records |
| Admin shell | `public/admin/index.html` plus public JS/CSS | Static shell; API integration must be tested end-to-end |
| Identity and education | Existing DB tables and public API resources, alongside code-backed page copy | Hybrid; canonical field-by-field mapping required |

This is the key difference between a database schema and a database-backed product: a table is not functionally integrated until the public read model, admin write model, validation, permissions, localization and tests all use it.

## 6. Media storage baseline

The current admin media upload endpoint:
- accepts JPEG, PNG, WebP, SVG and PDF;
- limits a file to 1.5 MiB;
- writes file bytes into PostgreSQL `media.blob_data`;
- stores `storage_provider='postgres'`;
- returns public URLs only for image media;
- restricts public media reads to assets linked from published public content;
- uses private/no-store headers for admin downloads and public cache headers for published media.

This is a verified current implementation, not a target object-storage architecture. The roadmap's media infrastructure work must assess database growth, backup size, upload lifecycle, file scanning, SVG handling, access controls, storage portability and an approved external object-storage adapter before changing providers.

## 7. Security and correctness observations

- Server-side authorization checks are present for admin users, content, media, followers, comments, analytics and contact inbox operations.
- Generic resource fields are constrained by a per-resource column allow-list, reducing arbitrary-column injection risk.
- Generic payload validation is not yet uniform across all eight resources.
- Contact submission validates consent, email, field lengths and a simple per-IP rate limit.
- The runtime limits API request bodies to 2.5 MB; media uploads have a stricter 1.5 MiB cap.
- Rate limiting is stored through `site_settings`; operational load and cleanup behavior should be measured after functional correctness is established.
- `getDailyPosts` currently returns an empty array when a missing-table error occurs; this fallback can conceal schema drift unless observability and readiness checks distinguish missing schema from a genuinely empty feed.
- The central handler combines routing, auth, validation, data access and audit behavior; extract modules incrementally with endpoint contract tests.

These are source observations and risk candidates, not a completed penetration test.

## 8. Required CMS acceptance contract

A module is not complete until all of the following exist and pass:

1. Authenticated route and server-side permission enforcement.
2. Per-field validation schema and normalized input.
3. Database persistence with transaction boundaries where needed.
4. Public/private DTO separation.
5. Bilingual fields and defined missing-translation behavior.
6. Draft/review/publish/archive state handling.
7. Audit record for privileged mutations.
8. Correct list/detail/read behavior.
9. Loading, empty, validation and error UI states.
10. Integration tests for unauthorized, invalid, valid and boundary requests.
11. Public acceptance test proving private/unpublished data is not exposed.

## 9. Phase 0 conclusions

The current main contains a useful operational API foundation, but not a complete CMS for the expanded data model. The nine new Staging tables need explicit public/admin contracts before they can be considered integrated.

**No API, code, database or configuration changes were made for this inventory.**