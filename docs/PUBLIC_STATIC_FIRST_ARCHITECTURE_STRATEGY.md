# M.GH.AL Public Website — Static-First Data Delivery Strategy

**Document ID:** MGHAL-PUBLIC-STATIC-FIRST-001  
**Version:** 1.0.0  
**Status:** APPROVED STRATEGY / IMPLEMENTATION NOT STARTED  
**Created:** 2026-12-24  
**Repository:** `mghalaosimi-web/mghalaosimi-web`  
**Baseline commit:** `b6998400d189f58c9961172982d598b7290c03bc`  
**Scope:** Public M.GH.AL website only. The separate `mghal-admin` Cloudflare Worker is explicitly out of scope.

> **Core decision:** PostgreSQL remains the authoritative source of truth for managed content, but public visitors should normally receive pre-rendered or safely cached page data. A normal visit or page navigation must not trigger a fresh database query for every piece of public content.

This is a delivery-architecture strategy, not a claim that the work has been implemented. Existing routes, data sources, publishing flows and Next.js capabilities must be re-inventoried against the baseline before code changes.

---

## 1. Executive objective

Move the public website to a **Static-First, Database-on-Change** model:

1. Build or cache public pages and content before a visitor requests them.
2. Serve the prepared output from the Next.js/Vercel delivery layer and CDN.
3. Keep the database as the canonical store used by the administration workflow and trusted server-side processes.
4. When an authorized administrator publishes, edits, hides, restores or deletes content, persist the change first, then invalidate/rebuild only the affected public data and routes.
5. Fetch directly from the database at request time only for data that genuinely must be live, personalized, private, security-sensitive or user-interactive.

The objective is to remove database latency from the critical path of ordinary public page views and navigation wherever the content lifecycle permits it.

## 2. Non-negotiable architecture principles

- **Database is canonical; static output is a derived read model.** Never create a second manually maintained source of truth.
- **Static-first is not static-only.** Do not force live, private or personalized features into shared static output.
- **Publish means visible; draft/hidden means not publicly visible.** Drafts and unpublished records must never leak into generated output or a shared cache.
- **Write first, invalidate second.** A successful admin mutation must be committed before any public cache is invalidated.
- **No stale resurrection.** A hide, unpublish, archive or delete action must remove content from every relevant public route/cache, not merely from the database query result.
- **No blanket caching.** Every data family gets an explicit visibility, freshness, cache-key and invalidation policy.
- **No database query on navigation when a prepared public representation is valid.** Client navigation may request a cached RSC/HTML payload, but it should not cause an avoidable database round trip.
- **Keep server-only boundaries.** Database credentials, admin sessions, authorization decisions and private records never enter browser bundles or public caches.
- **Preserve SEO, accessibility, bilingual behavior, dark/light themes and existing public URLs.**
- **No paid services or new infrastructure by default.** Prefer existing Next.js, Vercel and Neon capabilities; measure resource usage before considering anything else.
- **No schema or migration changes in this strategy.** Any such change requires a separately scoped and explicitly approved task.
- **The admin application remains separate.** Do not move it to Vercel/Render, modify its deployment, or weaken its security boundary.

## 3. Target request and publishing flows

### 3.1 Normal visitor request

```text
Visitor
  -> CDN / Vercel delivery
  -> pre-rendered HTML or cached route/RSC payload
  -> browser renders the page
  -> optional live/personalized islands request their own data
  -> no database query for ordinary static public content
```

### 3.2 Administrator publishes a change

```text
Admin UI (separate Cloudflare Worker)
  -> authenticated and authorized mutation
  -> validate and commit change to Neon PostgreSQL
  -> determine affected content tags/routes/locales
  -> send authenticated, replay-safe invalidation event
  -> public Next.js application validates the event
  -> revalidate affected data tags and route paths
  -> next visitor receives regenerated/cached current content
```

The exact admin-to-public invalidation transport is **not yet selected**. It must be designed from the real admin deployment and existing API contracts. Candidate: a narrowly scoped server-to-server signed request to a protected Next.js revalidation endpoint. It must use a secret stored only server-side, request timestamp/nonce or equivalent replay protection, strict payload validation, rate limiting, idempotency and an allow-list of tags/routes. Never expose the signing secret to browser code. Do not assume the admin Worker can call Next.js revalidation until this integration is proven.

If reliable event delivery cannot be established immediately, use a safe bounded revalidation fallback for the affected content family. Document the maximum stale window. Do not silently claim immediate updates when only time-based ISR is configured.

## 4. Data classification and delivery policy

Every database/API-backed data family must be inventoried and assigned one of these classes:

| Class | Examples | Public delivery policy | Database request on normal visit? |
|---|---|---|---|
| A — Stable public editorial | About text, skills, technology catalog, public profile details | Static generation/build-time data; invalidate on authorized edit | No |
| B — Managed public catalog | Projects, credentials, education, achievements, research records, public photos | Cached server data + static/ISR routes; invalidate on publish/edit/hide/delete | No, if cache is valid |
| C — Public frequently changing | Published posts, diaries, public comments/counts where freshness matters | Independently cached/deferred section or narrowly scoped live request with documented freshness SLA | Not for unrelated page content |
| D — Live interaction | Likes, reactions, visitor state, follow state, comment submission, forms | Request on interaction or for a small live widget; isolate from static page shell | Only when feature is used/needed |
| E — Private/admin | Admin dashboard, drafts, user records, private messages, moderation, permissions | Authenticated, dynamic, no-store; never shared-cache | Yes, under authorization |
| F — External/third-party | Credly or other external data feeds | Snapshot on controlled sync or bounded server refresh; store provenance and last-sync time | No third-party call per visitor |

This classification is provisional. Each route and data family must be traced in source before its final classification is accepted.

## 5. Route and content inventory — required before implementation

Create a single inventory covering **every public route**, nested route, locale, dynamic slug and redirect. At minimum inspect the known site areas:

- Home
- About
- Skills
- Projects and project details
- Labs
- Research
- Credentials/certificates and credential details
- Photos and photo details
- Diaries and diary details
- Posts/articles and article details
- Contact
- Any additional route found in the actual App Router tree

For each route record:

1. Path, locale, canonical URL and indexability.
2. Server Components, Client Components and shared shell dependencies.
3. Every database/API/external request and its call site.
4. Whether data is public, private, personalized or user-interactive.
5. Current rendering mode and dynamic triggers (cookies, headers, search params, `force-dynamic`, no-store, request-time APIs).
6. Query count, duration, payload size and duplicate/waterfall behavior where measurable.
7. Current cache headers, Next.js cache policy, CDN behavior and service-worker involvement.
8. Data owner, update frequency, freshness requirement and publish/hide/delete lifecycle.
9. Proposed cache tags, route paths, locale variation and invalidation event.
10. Fallback/error behavior if Neon or an external service is unavailable.

Do not classify a route as static merely because its visible page looks editorial. Trace all imports and nested components first.

## 6. Rendering and caching architecture

### 6.1 Public pages

- Prefer Server Components and server-side data access; keep Client Components as small interactive islands.
- Use static generation for content that is stable and independent of request-specific cookies/headers.
- Use Next.js cached data/ISR for managed public content whose updates can trigger reliable invalidation.
- Keep unrelated live sections behind independent Suspense boundaries so one slow feature cannot block the page shell or primary content.
- Use route prefetching where it helps navigation, but do not treat prefetch as a substitute for server/cache optimization.
- Avoid making the root layout dynamic for a value that can be represented by a URL segment or another static-safe mechanism.

### 6.2 Locale handling

The current source inspection found that the homepage reads the `portfolio-locale` cookie before choosing Arabic or English content, and the root layout also reads request cookies. This is a candidate source of request-time rendering and must be included in the audit.

Evaluate a URL-addressable locale architecture (for example, Arabic default routes and explicit `/en` routes) so locale becomes a stable route input rather than a request cookie dependency. This is a **migration decision**, not an instruction to delete the cookie today. Preserve existing URLs, redirects, canonical/hreflang metadata, language switch behavior, RTL/LTR, and any saved preference. Introduce redirects/compatibility only after route and SEO tests exist.

### 6.3 Cache key and tag design

Define a documented tag taxonomy before adding cache calls. Candidate examples (final names must follow actual data ownership):

- `public:profile`
- `public:skills`
- `public:projects`
- `public:project:<slug>`
- `public:credentials`
- `public:research`
- `public:photos`
- `public:diaries`
- `public:diary:<id>`
- `public:articles:<locale>`
- `public:article:<slug>:<locale>`

Cache keys must include every output-changing dimension such as locale, visibility, slug and approved filters. Never key a shared public cache on a visitor identity. Never cache admin or private responses in shared caches.

### 6.4 Freshness and invalidation

For each family define:

- Maximum acceptable staleness (freshness SLA).
- Which admin actions change it: create, edit, publish, unpublish, hide, restore, archive, delete, reorder, media replace.
- The exact tags and route paths invalidated by each action.
- Whether parent indexes, detail pages, home summaries, sitemap, feeds and metadata are affected.
- What happens if invalidation fails after the database commit.
- Retry/idempotency and observability behavior.
- Safe fallback TTL if event delivery is delayed or lost.

**Critical:** a database write and a cache invalidation are not one atomic transaction. The implementation must handle the gap. At minimum, record an invalidation intent/outbox or another durable retry mechanism where supported by the existing admin architecture; otherwise use a clearly documented retry strategy and bounded TTL. Do not report a publish as fully propagated until the invalidation outcome is known or safely queued.

## 7. API and database access policy

- Public read paths should use shared server-side cached data access where safe, not independently issue the same query from multiple components.
- Fetch independent data concurrently where there is no dependency; remove serial waterfalls.
- Batch related reads and eliminate N+1 patterns.
- Select only fields required by the public view; paginate large collections.
- Keep counts and interaction state separate from the main content payload.
- Use a small live API request only for data that genuinely changes frequently or depends on the current visitor.
- Keep all write operations behind existing authorization, validation, CSRF/origin and rate-limit controls.
- Do not expose Neon credentials or direct database access to the browser.
- Do not change database schema, roles, permissions, migration ledger or data retention as part of cache implementation without a separate approved scope.
- Inspect query plans read-only before proposing index work.

## 8. User interactions and dynamic islands

Static pages must remain functional. Isolate dynamic behavior into focused components:

- Like/reaction controls: fetch or mutate only when needed; update local optimistic state carefully and reconcile server response.
- Follow/visitor state: small request, no personalization of the entire page.
- Comments: public article content can be cached; comment list and submission follow a separately defined freshness policy.
- Contact forms: submit through protected API; never embed private form state in cached HTML.
- Analytics/tracking: do not block page rendering; respect existing privacy and consent requirements.
- Search/filter: use static catalog data when practical; query server only for large or rapidly changing result sets.

A failure in a dynamic island must not blank the whole route.

## 9. Service worker and browser cache

Audit `/sw.js` and all current service-worker rules before changing them.

- Cache versioned static assets aggressively where safe.
- Do not cache authenticated/admin APIs, drafts, private responses or personalized visitor data in a shared cache.
- Avoid stale HTML/RSC/API payloads after a publish or deployment.
- Define cache invalidation/versioning for service-worker-controlled content.
- Verify offline behavior separately from online navigation performance.
- Do not add a new service worker or cache layer unless the current one is understood and tests cover it.

## 10. Phased execution plan

### Phase 0 — Baseline and safeguards
- Confirm current `main` SHA and production deployment SHA.
- Enumerate all public routes and all database/API calls.
- Capture cold/warm production baselines: TTFB, FCP, LCP, INP, CLS, request waterfall, query timings, payload sizes.
- Record route rendering classification and dynamic triggers.
- Inspect current admin publish/hide/update flows without modifying them.
- Inventory service-worker and CDN behavior.
- Deliver route/data matrix and current-state architecture diagram.

**Exit gate:** no unclassified public data source or route on the critical path; baseline evidence is reproducible.

### Phase 1 — Static shell and critical path
- Make the public shell and stable page content independent of unnecessary request-time database reads.
- Fix root loading UI to be theme-aware and content-shaped; treat this as UX protection, not a speed fix.
- Remove duplicate requests and serial fetch waterfalls.
- Keep nonessential dynamic islands independent.
- Resolve locale architecture decision with SEO compatibility plan.
- Confirm first meaningful content is server-rendered or served from a prepared route.

**Exit gate:** representative public routes render useful primary content without waiting for unrelated database calls.

### Phase 2 — Shared cached data layer
- Implement one audited server-only data access layer for public reads.
- Add explicit cache policies and tags by data family.
- Static-generate stable pages and ISR/cache managed public catalogs where safe.
- Keep private/admin APIs and visitor-specific responses dynamic and no-store.
- Verify cache key separation across Arabic/English and visibility states.

**Exit gate:** repeated anonymous visits and client navigations reuse prepared public data; no public route leaks hidden/draft content.

### Phase 3 — Publish-to-site invalidation
- Design and implement the authenticated admin-to-public invalidation contract.
- Wire create/edit/publish/hide/restore/archive/delete/reorder/media replacement events to affected tags/routes.
- Add durable retry/idempotency and logs/metrics for invalidation outcomes.
- Verify that successful publish appears within the agreed freshness SLA and unpublish/hide removes content within the same SLA.
- Verify sitemap, metadata, indexes and detail pages are refreshed consistently.

**Exit gate:** every supported admin content lifecycle action has an end-to-end test proving database commit, invalidation, and public visibility result.

### Phase 4 — Data/API optimization
- Remove N+1 patterns and duplicate reads.
- Batch independent reads and parallelize safe independent operations.
- Reduce payloads and paginate large datasets.
- Tune queries/indexes only with measured evidence and separate approval where schema changes are involved.
- Add timeouts and resilient fallbacks without disguising failures as empty content.

**Exit gate:** measured reduction in request count/query count and no regression in data correctness.

### Phase 5 — Verification, rollout and monitoring
- Run lint, typecheck, production build, all repository gates and Playwright E2E.
- Test all public routes in Arabic/English, dark/light, mobile/desktop and cold/warm cache.
- Test admin publish lifecycle end-to-end in a safe environment.
- Verify headers, cache tags, no-store private responses, service-worker behavior, sitemap/canonical/hreflang and accessibility.
- Compare before/after measurements under identical conditions.
- Roll out incrementally; retain rollback path and avoid unnecessary deployment retries.

**Exit gate:** all acceptance criteria pass, production deployment matches the approved commit, and live smoke tests confirm correct current content.

## 11. Performance and correctness acceptance criteria

These are targets, not current measurements:

### Visitor experience
- Primary page content is visible without waiting for unrelated database-backed sections.
- Normal anonymous navigation between cacheable public routes does not trigger fresh Neon reads for already prepared public content.
- No full-page blank wait caused by a noncritical query.
- Cache hit behavior is demonstrated with network/server evidence, not inferred from visual appearance.
- LCP ≤ 2.5 s, INP ≤ 200 ms and CLS ≤ 0.1 at the 75th percentile when sufficient field data exists; lab metrics are reported separately.
- Mobile constrained-network behavior is tested.

### Content correctness
- Published content appears within its documented freshness SLA.
- Hidden, draft, archived or deleted content is not exposed through pages, APIs, metadata, sitemap, search or cached responses.
- Arabic/English output and metadata remain correct.
- No visitor-specific data appears in shared cache.
- Admin and private APIs remain authenticated, authorized and no-store.

### Engineering quality
- No new schema/migration or paid infrastructure introduced without separate approval.
- No unbounded queries or avoidable N+1 request patterns.
- All cache invalidation paths are tested, including failure/retry.
- Existing Playwright coverage is extended rather than replaced.
- Before/after evidence records exact commit, deployment, route, locale, theme, viewport, network and cache state.

## 12. Required implementation artifacts

1. `PUBLIC_STATIC_FIRST_ROUTE_DATA_MATRIX.md` — all public routes and data dependencies.
2. `PUBLIC_CACHE_POLICY_AND_TAGS.md` — data classes, cache keys, tags, TTL/freshness and invalidation mapping.
3. `ADMIN_TO_PUBLIC_REVALIDATION_CONTRACT.md` — signed event contract, replay protection, retries and failure handling.
4. `PUBLIC_DATA_ACCESS_LAYER_DESIGN.md` — server-only data layer and per-family functions.
5. `PUBLIC_PERFORMANCE_BEFORE_AFTER_REPORT.md` — reproducible baseline and final measurements.
6. Playwright tests for cache behavior, locale/theme, public visibility and publish lifecycle.

## 13. Explicit exclusions and safety boundaries

- No work on the separate `mghal-admin` application or its Cloudflare Worker deployment as part of public-site implementation.
- No Render/Vercel hosting migration for admin.
- No database schema, migration, destructive data operation, role/permission change, credential rotation, secret disclosure, DNS/domain change or infrastructure deletion.
- No blanket `force-static`, removal of `force-dynamic`, or cache policy applied without route-level dependency analysis.
- No caching of admin, authenticated, private, draft or visitor-personalized responses.
- No claims that the site is “instant” or that Core Web Vitals targets are met without measured evidence.
- No new paid product or resource by default.

## 14. Relationship to existing documents

This strategy extends rather than replaces the existing performance and architecture records:

- `PUBLIC_EXPERIENCE_PERFORMANCE_PLAN.md`
- `PUBLIC_EXPERIENCE_PERFORMANCE_MEASUREMENT_PLAN.md`
- `PUBLIC_EXPERIENCE_ARCHITECTURE_INVENTORY.md`
- `PUBLIC_API_ROUTE_DATA_INVENTORY.md`
- `PUBLIC_DATABASE_QUERY_PLAN_AUDIT.md`
- `VERCEL_NEON_ARCHITECTURE.md`

If an existing document conflicts with this strategy, do not silently overwrite it. Reconcile the evidence and update the relevant record with an explicit dated decision.

## 15. Decision record

**Approved architectural direction:** Static-First public delivery with Neon as the canonical content store and event-driven, targeted revalidation after admin changes.

**Not yet approved/implemented:** specific cache TTLs, final tag names, locale route migration, admin-to-public event transport, query/index changes, and any production rollout. These require Phase 0 evidence and their respective safety gates.

**Implementation rule:** execute the phases in order; do not skip the route/data inventory or publish invalidation design. The desired outcome is fast initial loads and fast navigation without losing administrative control, content freshness, privacy, or correctness.
