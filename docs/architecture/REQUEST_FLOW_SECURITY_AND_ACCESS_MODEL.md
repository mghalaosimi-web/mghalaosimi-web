# M.GH.AL — Request Flow, Security Boundaries and Access Model

**Canonical roadmap:** [M.GH.AL_MASTER_ENGINEERING_ROADMAP.md](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md)  
**Document ID:** MGHAL-SEC-ARCH-001  
**Snapshot:** 2026-12-18  
**Status:** Source-backed baseline and target contract; security acceptance remains open.

## 1. Request path

The public website and shared API remain on Vercel. The independent admin UI is static-only on Cloudflare Workers; its browser sends authenticated API requests directly to the Vercel API. The Worker never receives database credentials or performs admin data operations.

```mermaid
sequenceDiagram
  participant B as Admin Browser
  participant W as Cloudflare Static Admin Host
  participant N as Next.js App Router
  participant N as Next.js App Router
  participant R as API Catch-all Route
  participant A as API Runtime
  participant H as Shared API Handler
  participant P as PostgreSQL Adapter
  participant D as Neon PostgreSQL
  B->>W: Load static admin HTML/CSS/JS
  W-->>B: Admin assets + noindex/security headers
  B->>N: HTTPS API request with Bearer session token
  R->>A: handleMghalApiRequest
  A->>A: Method/body/path validation
  A->>P: Inject PgPreparedDatabase
  P->>H: Shared handler request
  H->>D: Prepared PostgreSQL query
  D-->>H: Rows / mutation result
  H-->>B: JSON response
```

Current source path:
- `app/api/[...path]/route.ts`
- `lib/mghal-api-runtime.mjs`
- `mghal-backend/api-handler.mjs`
- `mghal-backend/node/postgres-adapter.mjs`
- Neon PostgreSQL.

The shared handler uses a compatibility database interface resembling the earlier Worker/D1 API. The active Vercel runtime injects the PostgreSQL adapter; no active Cloudflare D1 production database is part of the target architecture. Cross-origin admin requests must use an exact HTTPS origin in Vercel ALLOWED_ORIGINS (never a wildcard). The admin client uses an Authorization Bearer token with credentials omitted; server-side authentication and permissions remain authoritative.

## 2. Trust boundaries

| Boundary | Untrusted input | Required controls |
|---|---|---|
| Public browser to page | URL, query, locale, form input | Encoding, schema validation, safe rendering |
| Public browser to public API | JSON body, headers, visitor identity | Size limit, validation, consent, rate limit, anti-abuse |
| Admin browser to static host | Path and asset request | Static assets only, noindex, no-store, nosniff, frame denial |
| Admin browser to Vercel API | Bearer session token, body, requested resource/action, Origin | Exact-origin CORS allow-list, server-side authentication/authorization, request validation, audit; no wildcard |
| Browser to admin API | Session, body, requested resource/action | Server-side authentication, authorization, CSRF/session controls, audit |
| API to PostgreSQL | IDs, filters, values | Parameterized queries, column allow-lists, transactions |
| API to media storage | File bytes, MIME, filename | MIME allow-list, size limit, safe names, content access rules |
| API to external identity | OAuth state/code/token | State/PKCE, callback validation, secret protection, scope minimization |
| CI/deployment to runtime | Environment configuration | Environment separation, secret redaction, exact commit provenance |

## 3. Authentication and owner bootstrap — current evidence

Current source includes:
- `POST /api/admin/auth/login`
- `POST /api/admin/auth/logout`
- `GET /api/admin/bootstrap/status`
- `POST /api/admin/bootstrap`
- `POST /api/admin/bootstrap/rotate`
- user list/create/update operations.

The live, read-only bootstrap status endpoint returned:
- `available=false`
- `ownerExists=true`
- `rotationRequired=false`

This confirms that an owner record exists and initial bootstrap is not currently available. It does not prove a successful owner login, recovery process, MFA, session expiration or every role boundary. No login or bootstrap mutation was attempted.

## 4. Authorization baseline

The current handler has permission checks for:
- dashboard;
- user and role management;
- content read/write/delete;
- media read/write/delete;
- follower moderation;
- contact inbox;
- comment moderation;
- analytics.

The generic admin resource allow-list currently contains:
- projects
- certificates
- articles
- skills
- education
- achievements
- identity
- technologies

The public generic resource allow-list currently contains:
- identity
- education
- skills
- projects
- certificates
- achievements
- technologies

The new catalog tables in Staging are not included in these generic allow-lists in current main. Do not expose them by simply adding a resource string; each requires its own field-level validation, permission policy, public DTO, publication semantics and tests.

## 5. Input validation and request limits

Observed controls:
- supported HTTP methods are explicitly handled by the Next.js catch-all route;
- runtime request body limit is 2.5 MB;
- media upload limit is 1.5 MiB;
- generic resources use per-resource column allow-lists;
- project status and article locale/status/body have entity-specific validation;
- contact submission validates consent, email and field lengths;
- public engagement and contact flows include rate-limit checks.

Validation is not uniformly comprehensive across all resource types. Define one Zod schema per command and per resource, and validate at the application boundary before database operations.

## 6. SQL and transaction safety

Current PostgreSQL adapter uses parameterized queries and maps positional placeholders to PostgreSQL parameters. Dynamic column names are selected from resource-specific allow-lists rather than user input.

Required target controls:
- no SQL string interpolation from user-provided values;
- parameterized filters and mutations;
- allow-listed sort keys and columns;
- transaction boundaries for multi-record operations;
- idempotency for retried mutations;
- optimistic concurrency or revision checks for admin edits;
- bounded query timeouts;
- safe error mapping without leaking SQL or schema details.

## 7. Media boundary

Current admin media uploads:
- accept JPEG, PNG, WebP, SVG and PDF;
- cap uploads at 1.5 MiB;
- store file bytes in PostgreSQL `media.blob_data`;
- set `storage_provider='postgres'`;
- expose public media only when linked to published public content;
- use private/no-store for admin downloads and cache headers for public published media.

Target media controls must include malware scanning or an equivalent risk decision, SVG safety review, file ownership, content rights, retention, orphan detection and an approved storage adapter. No object-storage provider should be selected without a documented trade-off and owner approval.

## 8. Google OAuth integration

Source contains Google OAuth config/start/callback/status paths and state/PKCE-related handling. Production's public config endpoint currently returns `enabled=false`. The production environment metadata did not include a Production-scoped client secret; the available client-secret entry is Preview-scoped.

Required acceptance before enabling:
- correct production client registration and redirect URI;
- state and PKCE validation;
- verified email and account-linking policy;
- no automatic linking based only on an unverified email;
- consent and disconnect behavior;
- token storage and rotation policy;
- error and rate-limit handling;
- real browser flow in an isolated preview;
- owner approval before Production configuration.

## 9. Logging, audit and privacy

Current generic admin mutations write audit records. Public contact, follower and engagement routes create user/visitor-related data.

Target logging policy:
- never log passwords, session tokens, OAuth tokens, bootstrap tokens, full database URLs or uploaded private content;
- use request IDs and actor IDs where safe;
- record action, resource, outcome, timestamp and before/after references for privileged mutations;
- minimize IP and visitor identifiers and document retention;
- separate operational logs from public analytics;
- define deletion/export and retention policy for contact and engagement records.

The existing retention and privacy behavior requires table-by-table review; this document does not claim a completed privacy audit.

## 10. Required permission matrix

Before new CMS modules are implemented, define an explicit matrix covering:
- unauthenticated visitor;
- authenticated follower;
- content editor;
- credential editor;
- project/organization manager;
- administrator;
- owner.

For each resource, define read, create, update, publish, unpublish, archive, delete, export and audit permissions. Deny by default. Enforce on the server even if the UI hides actions.

## 11. Security acceptance gates

A module is not accepted until tests prove:
1. unauthenticated requests cannot access admin data;
2. authenticated users without the required permission are denied;
3. valid authorized requests succeed;
4. invalid, oversized and malformed requests fail safely;
5. public DTOs omit private fields;
6. unpublished/draft records are not publicly discoverable;
7. file access respects ownership/publication rules;
8. audit events are written for privileged changes;
9. secrets are absent from logs and responses;
10. error responses do not reveal SQL, tokens or internal configuration.

**No security configuration or authentication state was changed while preparing this document.**