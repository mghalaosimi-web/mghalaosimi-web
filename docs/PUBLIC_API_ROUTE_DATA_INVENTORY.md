# Public API Route, Method and Data-Source Inventory

**Purpose:** Source-backed inventory for PE-025 and PE-030.  
**Scope:** Read-only analysis of `app/api/[...path]/route.ts`, `lib/mghal-api-runtime.mjs`, `mghal-backend/api-handler.mjs`, `admin-records.mjs`, `admin-media.mjs`, and `admin-reports.mjs`.  
**Important:** This document is not a penetration test, runtime authorization proof, or database schema certification. It does not authorize changes to the admin application, permissions, secrets, or database.

## 1. Request path

1. Next.js catch-all route `app/api/[...path]/route.ts` exports GET, HEAD, POST, PATCH, DELETE and OPTIONS to a shared dispatcher.
2. `lib/mghal-api-runtime.mjs` maps only `health`, `ready`, `public/*`, `admin/*`, `diaries` and `diaries/*` into the backend handler. Other paths return JSON 404.
3. The runtime requires a configured PostgreSQL pool before dispatch, converts the request to the backend API path, and supplies the PostgreSQL adapter as `env.DB`.
4. `mghal-backend/api-handler.mjs` enforces origin policy, request rate limits, authentication/permission checks and route-specific behavior.
5. Admin records, media and reports are delegated to separate handlers before the remaining route branches.

## 2. Method surface

| Method | Next catch-all | Backend intent / observed usage | Required verification |
|---|---|---|---|
| GET | Exported | Health/readiness, public listings/details, authenticated admin reads | Unknown path 404; private route anonymous 401; permission 403 |
| HEAD | Exported | Passed through shared backend dispatch; no independent HEAD-specific route branch was established in this inventory | Verify safe bodyless semantics and parity with GET headers/status |
| POST | Exported | Bootstrap/login, create/update workflows, visitor/follower actions, contact, comments, reactions, diaries create/lifecycle | Verify every route's accepted body, auth and CSRF/origin boundary |
| PATCH | Exported | Diary update, admin resource/user/contact/follower/comment changes, records/media update | Verify permission-specific positive/negative cases |
| DELETE | Exported | Public follow/unfollow, follower unsubscribe, reactions and selected admin deletion/archive flows | Verify no unintended destructive path and permission checks |
| OPTIONS | Exported | Backend CORS/preflight handling | Verify allowed origins/methods/headers and denied-origin behavior |

## 3. Public endpoint families observed in source

| Endpoint family | Methods observed | Identity / gate | Source / data |
|---|---|---|---|
| `/api/health`, `/api/ready` | GET | No admin identity; readiness is GET-only | PostgreSQL connectivity/readiness helper |
| `/api/public/projects/:slug/follow` | POST, DELETE | Valid visitor token; blocked visitors denied | `follower_project_follows`, `followers` |
| `/api/public/project-follows` | GET | Visitor token; invalid/unknown visitor yields empty list | `follower_project_follows` |
| `/api/diaries` | GET | Public active/non-archived diary listing | `daily_posts`, archive state from `audit_logs` |
| `/api/diaries/:uuid/like` | POST | Public; only non-archived diary is eligible | `daily_posts` |
| `/api/public/auth/google/config` | GET | Public configuration state only | Server-side OAuth configuration flags |
| `/api/public/auth/google/start` | POST | Visitor token; OAuth must be enabled/configured | `oauth_transactions`, Google OAuth |
| `/api/public/auth/google/callback` | GET | OAuth state transaction + verified provider profile | Google token/userinfo, `followers`, `follower_identities`, sessions |
| `/api/public/auth/google/status` | POST | Visitor token | `followers`, `follower_identities` |
| `/api/public/visitors` | POST | Creates/resolves visitor session | `followers`, `analytics_events` |
| `/api/public/followers/count` | GET | Public aggregate counts | `followers` |
| `/api/public/followers/status` | POST | Visitor token | `followers` |
| `/api/public/followers/guest`, `/api/public/followers` | POST, DELETE | Visitor token; explicit consent for named follow; blocked visitors denied | `followers` |
| `/api/public/events` | POST | Valid visitor session and allow-listed event type | `analytics_events` |
| `/api/public/articles`, `/api/public/articles/:slug` | GET | Published-only query filter | `articles` |
| `/api/public/comments` | GET, POST | GET returns published article comments; POST requires visitor session and published article | `comments`, `articles`, `followers` |
| `/api/public/site-reactions` | GET, POST, DELETE | Visitor token for mutation; target restricted to `mghal-home` | `analytics_events` |
| `/api/public/reactions` | GET | Published article/project target; optional visitor context | `reactions`, `articles`, `projects` |
| `/api/public/media/:id` | GET | Visibility public/unlisted, lifecycle active, and linked to a published public entity | `media`, `media_admin_metadata`, published entity tables |
| `/api/public/:resource` | GET | Public allow-listed resource table mapping | `identity_profiles`, `education`, `skills`, `technologies`, `projects`, `certificates`, `achievements` |
| `/api/contact` | POST | Valid payload, consent, honeypot and rate-limit checks | `contact_messages`, rate-limit settings |

## 4. Admin endpoint families observed in source

All `/api/admin/*` routes are classified as admin before dispatch and require an authenticated active admin session except the explicitly separated bootstrap/login setup routes. Individual handlers apply permission checks.

| Family | Handler | Permission/source evidence |
|---|---|---|
| `/api/admin/bootstrap/status`, `bootstrap`, `bootstrap/rotate` | Main API handler | One-time setup exceptions; protected by server bootstrap token, one-owner invariant and rotation checks |
| `/api/admin/auth/login`, `auth/logout` | Main API handler | Login payload/password checks and rate limit; logout revokes current session |
| `/api/admin/diaries`, `diaries/:uuid`, `diaries/:uuid/archive|restore`, `diaries/:uuid/revisions` | Main API handler | `content.read` / `content.write`; `daily_posts`, `audit_logs` |
| `/api/admin/users`, `users/:id`, `users/:id/role` | Main API handler | `users.manage`, owner-only role change guard; `admin_users`, roles and audit logs |
| `/api/admin/:resource` | Main API handler | Resource allow-list; `content.read`, `content.write`, `content.delete`; resource table map and audit logs |
| `/api/admin/records/*`, `surveys/*`, `localizations/*` | `admin-records.mjs` | `records.read/write/archive`, `surveys.responses.read`, `localization.manage` |
| `/api/admin/media/*` | `admin-media.mjs` | `content.read`, `media.manage`; media metadata and archive/revision flows |
| `/api/admin/dashboard`, `followers`, `analytics`, `contact-messages`, `comments` | Main API handler | `analytics.read`, `followers.read/manage`, `contact_messages.read/manage`, `comments.read/moderate` |
| Report/export routes | `admin-reports.mjs` | `reports.export`; some exports also check `records.write` |

The generic resource handler uses an explicit table/column/field allow-list. The admin records/media/report modules are separate dispatch surfaces and must be included in any full permission matrix.

## 5. Source-level risk observations

1. The Next.js route exports HEAD and OPTIONS, but this inventory has not established complete backend semantics for every path/method combination. Add explicit 404/405 and response-header tests.
2. Runtime pool creation occurs before backend route dispatch; unconfigured database currently returns 503 even for a route that might otherwise be an unknown-path 404. Confirm this is the intended operational contract.
3. Public media responses use `Cache-Control: public, max-age=86400`; visibility/lifecycle checks are present in the query, but cache invalidation and CDN behavior remain unverified (PE-037).
4. Sitemap helper catches query errors and returns empty article/diary arrays; distinguish dependency failure from a genuinely empty dataset (PE-039).
5. Generic admin records and delegated handlers need exhaustive role × permission × method tests. Source checks alone do not prove correct role assignments or deployed behavior.
6. CORS/origin checks and browser-origin behavior require deployed verification. Do not treat CORS as a substitute for authorization.

## 6. Verification matrix still required

| Scenario | Expected outcome | State |
|---|---|---|
| Unknown path, database configured | JSON 404 | Source behavior observed; runtime test required |
| Unknown path, database unavailable | Current runtime may return 503 before handler 404 | Behavior noted; product decision/test required |
| Admin endpoint, anonymous | 401 | Source behavior observed; runtime matrix required |
| Admin endpoint, authenticated without permission | 403 | Source behavior observed; per-role matrix required |
| Admin endpoint, authorized role | 2xx or route-specific validation response | Per-family positive test required |
| Unsupported method | 405 or explicit route-specific rejection | Complete path × method matrix required |
| Bootstrap first use / already used / invalid token | Controlled 201 / 409 / 403 outcomes | Isolated tests exist in scope; production-state test prohibited |
| Public/private/unlisted media lifecycle | Only active, eligible public/unlisted media served | Lifecycle + CDN test pending |
| CORS allowed and denied origins | Correct preflight/allow headers and denial | Deployed origin matrix pending |
| Response cache policy | Public data only cacheable; private/admin no-store | Per-route header matrix pending |

## 7. Safe scope and acceptance

- No API handler, admin product, auth mechanism, permission assignment, secret, database schema or migration was changed by this inventory.
- PE-025 and PE-030 are **IMPLEMENTED — source-level route/method/data-source inventory captured**.
- PE-036 remains **READY / runtime verification pending**. This inventory does not promote it to Verified.
- PE-037 and PE-039 remain open pending cache lifecycle and failure-injection evidence.
