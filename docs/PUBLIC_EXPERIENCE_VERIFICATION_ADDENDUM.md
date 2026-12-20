# Public Experience — Verification Addendum (source-level follow-up)

**Snapshot:** 2026-12-21  
**Branch:** `feat/public-experience-two-day-plan-2026-12-20`  
**Base inspected:** `fc93cd9db20cb5f50dddc2a03a184d26bd29b239`  
**Status:** Static source evidence only. No runtime, production browser, database, or query-plan access was performed.

This addendum records additional source-level evidence gathered after the initial audit. It supplements, and does not silently replace, the architecture, page, performance, task and risk registers.

## 1. Repository inventory counts

Recursive Git tree at the snapshot above returned 856 paths and was not marked truncated.

| Inventory | Count | Counting rule |
|---|---:|---|
| App Router page entrypoints | 25 | `app/**/page.tsx`, including root and dynamic detail pages |
| CSS files under `app/` and `public/assets/` | 32 | Files ending in `.css` |
| Files under `public/` | 274 | All tracked paths with `public/` prefix |
| Legacy/static HTML files under `public/` | 47 | `public/**/*.html` |
| App API route files | 2 | Catch-all directory and its `route.ts` file |
| Backend API handler | 644 lines | `mghal-backend/api-handler.mjs` at this snapshot |
| Public API runtime adapter | 251 lines | `lib/mghal-api-runtime.mjs` at this snapshot |

These are repository inventory counts, not counts of unique rendered URLs, browser-tested routes, or all transitive components.

### App Router entrypoints

- `/about`
- `/certificates`, `/certificates/[slug]`
- `/contact`
- `/credentials`, `/credentials/[slug]`
- `/diaries`, `/diaries/[slug]`
- `/edunivora`
- `/en/diaries`, `/en/diaries/[slug]`
- `/en/projects`, `/en/projects/[slug]`
- `/institutions`
- `/labs`
- `/organizations`, `/organizations/[slug]`, `/organizations/edunivora`
- `/`
- `/photos`
- `/posts`, `/posts/[slug]`
- `/projects`, `/projects/[slug]`
- `/research`
- `/skills`

This list counts page entrypoint files. It does not imply that all locale variants or legacy HTML endpoints are represented as App Router files.

## 2. API routing and security boundaries confirmed in source

### Next.js adapter

`app/api/[...path]/route.ts`:

- exports GET, HEAD, POST, PATCH, DELETE and OPTIONS through one dispatcher;
- declares `dynamic = 'force-dynamic'`, `runtime = 'nodejs'`, `maxDuration = 15`;
- forwards the catch-all path to `handleMghalApiRequest`.

The adapter in `lib/mghal-api-runtime.mjs` only maps `health`, `ready`, `public/*`, `admin/*`, and `diaries[/...]` paths into the existing handler. Other catch-all paths are rejected by the adapter. It enforces an allowed-method set, a 2,500,000-byte request-body limit, uses the existing `DATABASE_URL`, creates a process-global PostgreSQL pool with `max: 2`, and adapts the shared handler to PostgreSQL through `PgPreparedDatabase`.

**Do not describe this as the Cloudflare admin Worker being hosted by Next.js.** The public Next.js API adapter reuses the shared handler code; the separate admin hosting/runtime remains out of scope.

### Handler-level authorization

The shared handler source shows:

- `/api/admin/*` routes require an active admin session, except the explicitly enumerated bootstrap and login setup routes;
- POST `/api/diaries` and PATCH `/api/diaries/:uuid` are also classified as admin operations and require an authenticated actor;
- permission checks are applied to admin resource, dashboard, follower, contact inbox, comments and analytics operations;
- public article reads constrain records to `status='Published'` and non-null `published_at`;
- public media reads require public/unlisted visibility, active lifecycle, and a qualifying published content reference; supported response types are image and PDF;
- contact submissions have field validation, consent validation and a separate rate limit;
- general API requests have a rate-limit counter persisted in `site_settings`.

These are source-level control-flow observations, not proof of correct deployed environment configuration or runtime behavior. Security acceptance still requires tests against the deployed configuration and representative authorization cases.

### Public API families visible in handler source

The source contains public route families for:

- project follows and follower state;
- diary listing, detail, likes, and admin diary lifecycle/revisions;
- Google identity configuration/start/callback/status;
- visitor registration and event collection;
- follower count, status, guest and subscription actions;
- published article listing/detail;
- comments and reactions;
- public resource catalogs (identity, education, skills, projects, certificates, achievements, technologies);
- public media delivery;
- contact message submission.

Admin route families include authentication/bootstrap, diaries, generic resource management, users/roles/sessions, audit logs, access control, dashboard/reports, followers, contact inbox, comments moderation and analytics.

This is a route-family inventory, not a claim that every method/branch has been exhaustively security-tested. The detailed method × permission × data-source matrix remains an explicit P0 deliverable.

## 3. Data query findings and performance implications

### Diaries

The page `app/diaries/page.tsx` reads up to 50 rows through `getDailyPosts(50)`. The runtime query:

- selects a bounded field list from `daily_posts`;
- orders by `created_at DESC`;
- excludes records whose latest archive/restore audit event is archive;
- computes that lifecycle state through a correlated subquery against `audit_logs`;
- returns an empty array on database errors (with missing-table error 42P01 suppressed from error logging).

The same archive-state correlated subquery pattern is used by the detail and sitemap data helpers.

**Follow-up:** inspect PostgreSQL indexes and EXPLAIN (ANALYZE, BUFFERS) only with authorized read-only access and representative production-like data. Do not add or alter indexes/migrations within this scope. Confirm whether returning an empty list on transient DB errors is the desired public UX; distinguish a legitimate empty state from a backend failure in a future approved change.

### Posts / articles

The Posts page calls `getPublishedArticles(locale, 50)`. The query:

- filters to `status = 'Published'`, non-null `published_at`, and the selected locale;
- left-joins media for the public cover URL;
- selects bounded summary fields and orders by `published_at DESC, id DESC`;
- limits the result to 50.

The article detail helper applies the same published-state and locale constraints, with a bounded slug validation. These source conditions are positive evidence for published-only article reads; runtime data and alternate locale behavior still need verification.

### Sitemap data

`getPublicSitemapEntries()` runs article and diary reads concurrently with `Promise.all`, each capped at 5,000 records. If either query fails, the helper catches and returns empty arrays for both. Verify generated sitemap behavior and whether this failure fallback can silently omit dynamic URLs.

### Cache behavior

The Next API adapter's error responses explicitly use `cache-control: no-store`. The shared API handler initializes response headers with `Cache-Control: no-store`; public media delivery is a specific exception returning `public, max-age=86400`.

That one-day public media cache is an observed source policy, not proof that media URLs are immutable. Before retaining or changing it, verify media identifiers, replacement semantics, CDN behavior, lifecycle transitions, and whether a stale cached object can remain visible after a record is unpublished or archived.

No ISR/TTL conversion is authorized from these observations.

## 4. CSS and asset inventory implications

The tree contains 32 CSS files across `app/` and `public/assets/`, including App Router global/feature styles and static/admin/legacy public styles. The root layout imports five CSS files directly and loads `/assets/design-tokens.css` and `/assets/social-engagement.css` through stylesheet links.

The 274 tracked paths under `public/` include 47 HTML files. This makes a global cleanup or stylesheet deletion unsafe without a complete reference graph across:
- Next.js imports and public URL references;
- static HTML, CSS and JS references;
- generated static output scripts;
- external links or embedded references.

No asset or stylesheet is approved for deletion by this addendum.

## 5. Additional or refined task requirements

Add these task IDs to the existing task register; keep them Planned until evidence and implementation are complete.

| ID | Priority | Task | Acceptance evidence | Dependencies |
|---|---|---|---|---|
| PE-036 | P0 | Build API method × route × authentication × permission × data-source matrix for every public/admin handler branch | Matrix covers every matched route family and method; setup exceptions and 404 paths are explicit; tests are mapped to each security boundary | PE-025, PE-030 |
| PE-037 | P0 | Verify public-media cache safety and lifecycle invalidation | Confirm media identifier immutability/replacement behavior, public/unlisted lifecycle, CDN headers and purge/invalidation behavior; document retain/change decision | PE-025, PE-030 |
| PE-038 | P1 | Inspect diary archive query plan and indexes read-only | Representative EXPLAIN evidence, row counts, index coverage and latency; no schema change in this scope | PE-026, PE-030 |
| PE-039 | P1 | Verify sitemap failure behavior for dynamic entries | Test DB unavailable/partial failure behavior and generated XML; no silent incorrect success state | PE-023, PE-030 |
| PE-040 | P1 | Trace all 47 public HTML files and CSS/JS asset references before consolidation | Machine-readable inbound-reference inventory and route/asset ownership; preserve files with unresolved consumers | PE-005, PE-032 |

## 6. Open evidence gaps

1. No Neon connection/query execution was performed; no actual row counts, query plans, indexes, pool saturation or query latency are known.
2. No Vercel deployment environment, response headers, CDN cache behavior or function metrics were inspected.
3. No browser was used to verify locale/theme switching, keyboard behavior, responsive layout, console errors, client navigation or real asset rendering.
4. No exhaustive automated traversal of every handler branch was run.
5. No primary-source evidence for Endlover's institutional/organizational classification was found in this source-only follow-up.
6. No proof was collected that every public HTML/CSS/JS asset has no external consumer.

## 7. Phase-gate consequence

The additional source evidence improves the static architecture and API map, but **does not close Phase 1**. The API permission matrix, public-media cache lifecycle decision, read-only query-plan evidence (where access is available), public asset consumer graph, Endlover source evidence, runtime/browser checks and owner approval remain open.

Phase 2 (design) remains not started. This document does not authorize application, stylesheet, API, database, admin, or deployment changes.

## Current consolidated planning snapshot — 2026-12-21

The latest reviewed PR head at the time of closure drafting is `33634570ee75131b74a1e639a2de3edb356d9f36`. The five source-verification tasks PE-036–PE-040 are now integrated into the authoritative [task register](PUBLIC_EXPERIENCE_TASK_REGISTER.md), alongside PE-041–PE-046. Total: 46 tasks (P0 9 / P1 27 / P2 10). Earlier inventory counts in this addendum remain historical snapshot counts and must be refreshed if implementation begins from a later SHA.

Current CI evidence is recorded in [test strategy](PUBLIC_EXPERIENCE_TEST_STRATEGY.md), [performance results](audits/PUBLIC_EXPERIENCE_PERFORMANCE_RESULTS.md), [scorecard](audits/PUBLIC_EXPERIENCE_SCORECARD.md) and [defect register](audits/PUBLIC_EXPERIENCE_DEFECT_REGISTER.md). The overall quality workflow is failed; the Projects Center verification workflow passed. No LCP/Core Web Vitals or complete route-matrix results are claimed.

## 8. API route × method × authorization × data-source source matrix (PE-036)

**Source snapshot:** current branch source reviewed during the planning follow-up. This is a static source map, not a runtime penetration/security test. The Next adapter permits GET, HEAD, POST, PATCH, DELETE and OPTIONS; the shared handler returns a no-store default response policy, and only explicitly matched route/method branches below are accepted. HEAD behavior is adapter-level and must be tested separately. OPTIONS is handled globally for CORS/preflight.

### Public and visitor-facing endpoints

| Route family | Method(s) | Authentication / permission | Data and privacy behavior |
|---|---|---|---|
| `/health` | GET | None | Database connectivity probe; reveals service/dependency health only. |
| `/api/public/records`, `/api/public/records/:domain/:slug` | GET | None | Public records only: allowlisted domain, `visibility='public'`, `status='published'`, non-null and not-future `published_at`; bounded limit and field projection. |
| `/api/public/projects/:slug/follow` | POST, DELETE | Valid visitor session; blocked visitors rejected | Adds/removes the visitor's project follow. |
| `/api/public/project-follows` | GET | Visitor identity/session context | Returns current visitor's followed project slugs. |
| `/api/diaries` | GET | None | Public diary list; source applies active/non-archived lifecycle filtering and bounded fields/limit. |
| `/api/diaries` | POST | Admin actor + `content.write` | Creates diary and audit event; not a public write. |
| `/api/diaries/:uuid` | PATCH | Admin actor + `content.write` | Updates diary and records revision/audit; UUID path validated. |
| `/api/diaries/:uuid/like` | POST | Visitor/session context | Increments diary likes; target must exist. |
| `/api/public/auth/google/config` | GET | None | Reports whether provider configuration is enabled; never returns client secret. |
| `/api/public/auth/google/start` | POST | Valid visitor token; trusted HTTPS origin and server-side OAuth configuration | Creates short-lived OAuth transaction/PKCE state and returns provider authorization URL. |
| `/api/public/auth/google/callback` | GET | OAuth state/transaction validation | Verifies provider response and email verification; returns controlled redirect outcome. |
| `/api/public/auth/google/status` | POST | Valid visitor token | Returns connection status and verified display data for that visitor. |
| `/api/public/visitors` | POST | Optional valid visitor token | Registers/reuses visitor identity; writes visitor-start analytics for new session. |
| `/api/public/followers/count` | GET | None | Aggregate active/guest follower counts. |
| `/api/public/followers/status` | POST | Valid visitor token | Returns only that visitor's follow state. |
| `/api/public/followers/guest` | POST | Valid visitor token; blocked state rejected | Activates anonymous following. |
| `/api/public/followers` | POST, DELETE | Valid visitor token; POST requires explicit consent and display name | Creates/updates or unsubscribes the visitor's own follow record. |
| `/api/public/events` | POST | Valid visitor token | Allowlisted analytics event types and bounded path/target values. |
| `/api/public/articles`, `/api/public/articles/:slug` | GET | None | Published articles only, non-null publication date, locale filter where supplied, bounded listing/detail. |
| `/api/public/comments` | GET, POST | GET is public; POST requires visitor token and active/unverified visitor | GET returns approved comments for published article; POST creates pending moderation record only. |
| `/api/public/site-reactions` | GET, POST, DELETE | GET public with optional valid visitor context; mutations require valid visitor token | Fixed home-page target; counts and per-visitor state only. |
| `/api/public/reactions` | GET, POST, DELETE | GET public with optional visitor context; mutations require valid visitor token | Target constrained to published article or published project; reaction type allowlisted. |
| `/api/public/media/:id` | GET | No user auth; media must be public/unlisted, active and referenced by qualifying published content | Returns image/PDF only; source sets `public, max-age=86400`. Identifier immutability/CDN purge remains unverified. |
| `/api/public/:resource` | GET | None | Whitelisted resource set: identity, education, skills, projects, certificates, achievements, technologies; published-only filters and bounded columns. |
| `/api/public/contact-messages` | POST | Anonymous public submission; strict field/consent validation, honeypot and rate limit | Creates contact message; admin fields are not part of response. |

### Administrative endpoints and permission gates

All `/api/admin/*` routes require an authenticated admin actor except the explicitly enumerated bootstrap/login setup routes. Diary POST/PATCH paths outside the admin prefix are also treated as admin operations.

| Route family | Method(s) | Authentication / permission | Notes |
|---|---|---|---|
| `/api/admin/bootstrap/status` | GET | Setup exception; protected configuration status only | Reports whether first-owner setup is available. |
| `/api/admin/bootstrap` | POST | Setup exception; one-time server-side bootstrap token and first-owner-only constraints | Cannot be reused after owner creation. |
| `/api/admin/bootstrap/rotate` | POST | Setup exception; protected owner bootstrap secret with constant-time validation | Rotation disabled once an admin exists. |
| `/api/admin/auth/login` | POST | Setup exception; credential validation and login rate limit | Creates session for active user. |
| `/api/admin/auth/logout` | POST | Authenticated actor | Revokes the caller's current session. |
| `/api/admin/diaries` | GET | `content.read` | Admin diary listing, including requested status filtering. |
| `/api/admin/diaries/:uuid/revisions` | GET | `content.read` | Diary revision history. |
| `/api/admin/diaries/:uuid/(archive|restore)` | POST | `content.write` | Lifecycle transition and audit state. |
| `/api/admin/audit-logs` | GET | `users.manage` | Sensitive administrative audit trail. |
| `/api/admin/access-control` | GET | `users.manage` | Roles and permission map. |
| `/api/admin/sessions` | GET | Authenticated owner role | Only owner can inspect active administration sessions. |
| `/api/admin/sessions/:id/revoke` | POST | Authenticated owner role | Cannot revoke own current session via this route. |
| `/api/admin/users` | GET, POST | `users.manage` | User listing/creation; password validation and audit. |
| `/api/admin/users/:id/role` | PATCH | `users.manage` + owner role | Protected role assignment; owner role protected. |
| `/api/admin/users/:id` | PATCH | `users.manage` | Account status change; self-status change rejected. |
| `/api/admin/:resource` | GET | `content.read` | Resource whitelist defined by `resources` map. |
| `/api/admin/:resource/:id/restore` | POST | `content.write` | Restores a safe archive snapshot for supported resources. |
| `/api/admin/:resource`, `/api/admin/:resource/:id` | POST, PATCH | `content.write` | Validated resource fields and project/article state rules. |
| `/api/admin/:resource/:id` | DELETE | `content.delete` | Safe archive semantics; disables publication/status rather than assuming destructive deletion. |
| `/api/admin/media` | GET | `content.read` | Media library metadata. |
| `/api/admin/media` | POST | `media.manage` | Upload with size/type/signature, bilingual alt text, rights metadata and visibility validation. |
| `/api/admin/media/:id/revisions` | GET | `content.read` | Media revision history. |
| `/api/admin/media/:id/restore` | POST | `media.manage` | Restore prior media revision. |
| `/api/admin/media/:id` | GET | `content.read` | Reads stored media metadata/blob for authorized admin. |
| `/api/admin/media/:id` | PATCH, DELETE | `media.manage` | Metadata/visibility updates; archive refused while referenced by content. |
| `/api/admin/dashboard` | GET | `analytics.read` OR `content.read` | Aggregated counts and dashboard data. |
| `/api/admin/followers` | GET | `followers.read` OR `analytics.read` | Follower/guest listing. |
| `/api/admin/followers/:id` | PATCH | `followers.manage` | Status management. |
| `/api/admin/contact-messages` | GET | `contact_messages.read` | Contact inbox; bounded results. |
| `/api/admin/contact-messages/:id` | PATCH | `contact_messages.manage` | Status/note update with conflict handling. |
| `/api/admin/comments` | GET | `comments.read` OR `content.read` | Moderation queue. |
| `/api/admin/comments/:id` | PATCH | `comments.moderate` | Approve/reject/spam moderation. |
| `/api/admin/analytics` | GET | `analytics.read` | Bounded date-range analytics. |
| `/api/admin/records` | GET | `records.read` | Filtered internal records. |
| `/api/admin/records` | POST, PATCH | `records.write` | Versioned record writes and validation. |
| `/api/admin/records/:id` | PATCH | `records.write` | Version-checked update. |
| `/api/admin/records/:id` | DELETE | `records.archive` | Archive lifecycle, not arbitrary hard delete. |
| `/api/admin/records/:id/restore` | POST | `records.archive` | Restore archived record. |
| `/api/admin/records/:id/revisions` | GET | `records.read` | Revision history. |
| `/api/admin/records/:id/relations` | GET, POST | GET `records.read`; POST `records.write` | Relation lookup/create. |
| `/api/admin/records/:id/relations/:relationId` | DELETE | `records.write` | Remove relation. |
| `/api/admin/surveys/:id/responses` | GET | `surveys.responses.read` | Survey response data. |
| `/api/admin/localizations`, `/api/admin/localizations/completeness` | GET | `records.read` OR `localization.manage` | Locale/status-filtered translation inventory. |
| `/api/admin/localizations` | POST | `localization.manage` | Create translation entry. |
| `/api/admin/localizations/:id` | PATCH | `localization.manage` | Update translation entry. |
| `/api/admin/reports/export` | GET | `reports.export`; `records.write` additionally required to export private records | CSV/JSON, capped row count, public-only default, private no-store response and audit record. |

### Adapter and security interpretation

- The Next catch-all adapter forwards only `health`, `ready`, `public/*`, `admin/*` and `diaries[/...]` into the shared handler. Other catch-all paths are rejected.
- Runtime method allowlist is GET, HEAD, POST, PATCH, DELETE, OPTIONS; unsupported methods are rejected at the adapter. HEAD behavior and CORS preflight need direct integration tests.
- Request body limit, Node runtime, process-global PostgreSQL pool and no-store default are source-observed; runtime configuration and deployed headers still need verification.
- Public article/record/media reads apply published/visibility/lifecycle constraints. Admin exports default to public-safe columns/data unless the actor also has the required privileged permission.
- The route map is now sufficiently detailed for planning and test-case design. **Runtime permission tests, negative/positive actor fixtures, cache/header tests and deployed configuration verification remain execution evidence**, not completed test results.

## Current PR HEAD follow-up — `5580214b26e3f83b9a154708775f860ccddb13a6`

At this source snapshot, quality workflow [50687258804](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258804) failed at About acceptance step 37 with the same hidden More-menu anchor assertion; Projects Center v2 verification [50687258806](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258806) passed. The detailed API route/method/permission source matrix and route/locale source map are now included in this addendum and the route acceptance matrix. Runtime permission/header tests, cache lifecycle, database query-plan evidence, sitemap failure tests and legacy asset graph remain pending.
