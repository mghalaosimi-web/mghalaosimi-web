# Public Data Access and Cache Design

**Document ID:** MGHAL-PUBLIC-DATA-CACHE-DESIGN-001  
**Version:** 1.0.0  
**Date:** 2026-12-24  
**Status:** PARTIALLY IMPLEMENTED ON MAIN — production verification and operational invalidation remain open  
**Strategy:** `docs/PUBLIC_STATIC_FIRST_ARCHITECTURE_STRATEGY.md`  
**Scope:** Public M.GH.AL Next.js application only

## 1. Decision

Do not introduce cache directives or change public read behavior in this workstream. The repository's current application dependency is Next.js **15.5.29**, while the current Next.js Cache Components documentation describes a newer opt-in model. Applying `'use cache'`, `cacheTag`, or `cacheLife` patterns without first confirming framework-version compatibility and the Phase 0 inventory would be unsafe.

The current source also mixes clearly public published editorial reads with visitor-specific state, comments/reactions, public media visibility, and administrative endpoints behind a shared API dispatcher. A blanket cache around the PostgreSQL runtime or generic API would risk serving personalized/private data or resurrecting content after visibility changes.

This document therefore defines a target contract and migration sequence. It does not claim the public site is cached or that normal visits are already database-free.

## 2. Source evidence inspected

The following repository files were inspected on `main`:

- `docs/PUBLIC_STATIC_FIRST_ARCHITECTURE_STRATEGY.md`
- `package.json`
- `next.config.ts`
- `app/page.tsx`
- `app/layout.tsx`
- `app/loading.tsx`
- `lib/mghal-api-runtime.mjs`
- `mghal-backend/api-handler.mjs`
- `docs/PUBLIC_API_ROUTE_DATA_INVENTORY.md`
- `docs/PUBLIC_DATABASE_QUERY_PLAN_AUDIT.md`
- `scripts/test-public-content-freshness.mjs`

The default branch is `main`. The strategy document contains a historical recorded baseline SHA of `b6998400d189f58c9961172982d598b7290c03bc`. This design PR itself was based on `main` at `aa7798a8453602d7efbfd8345ecd84e9e160fc97`; these provenance points must not be conflated. A read-only Vercel inspection later verified production deployment `dpl_CHr8MSn91zB11qAGEeFDAshppTxh`, state READY, alias `mghalaosimi-web.vercel.app`, deployed application SHA `aa7798a8453602d7efbfd8345ecd84e9e160fc97`. The current `main` subsequently advanced to `af1e7fb2ab047c577ebb9ab181ba2a28639cfb2b` when the separate invalidation-contract foundation PR #216 was merged. Vercel automatically promoted production deployment `dpl_J6pEMmi6qutnrkfPPLDSGrC6ZmJR` at that SHA and assigned the public alias. The merge changed the contract/tests and documentation only; no application runtime code or Static-First behavior changed. Read-only post-deploy smoke checks passed for `/`, `/en`, `/public-sitemap.xml` and `/api/public/articles`; the complete 52-route/performance/axe matrix against this deployment SHA remains pending.

### 2.1 Runtime and framework facts
- `package.json` declares `next: 15.5.29`, `react: 19.1.2`, and `pg: ^8.23.1`.
- `next.config.ts` does not currently enable `cacheComponents`; it contains headers, redirects and rewrites.
- `lib/mghal-api-runtime.mjs` owns a process-global PostgreSQL pool (max 2) and exports direct read helpers for diaries, published articles and sitemap entries.
- The catch-all API dispatcher requires a configured pool before dispatching to the shared backend handler.
- `app/page.tsx` reads `portfolio-locale` through `cookies()` in both metadata generation and page selection. This is a route-level dynamic trigger and a locale/cache-key concern; it is not proof by itself of the full observed latency.
- The existing `scripts/test-public-content-freshness.mjs` asserts diary and post archive routes remain `force-dynamic`, checks published/archive SQL predicates and API `no-store` behavior. These existing tests are constraints to reconcile, not permission to change the routes now.

### 2.2 Phase 0 evidence added after this design snapshot

A separate Phase 0 audit workstream (PR #215, branch `audit/static-first-phase-0-2026-12-24`) captured additional production/build evidence. Its latest recorded branch head at this update is `ecad0846159f7b993f6c7070e3d367838abfbe5d`; the audit remains open and Phase 0 has not been exit-approved.

- Production Playwright: 52 route/viewport observations across 26 localized paths × 2 viewports, all HTTP 200; no recorded navigation errors or horizontal overflow.
- Production axe: 104 initial-state scans across locale/theme/viewport combinations, zero reported violation instances. This is not manual WCAG 2.2 AA certification.
- Corrected cache-header capture: 52/52 App Router HTML responses were private/no-store and Vercel MISS; 121/121 API fetches were no-store and MISS; 110 optimized-image responses were public max-age=0/must-revalidate (107 Vercel HIT, 3 redirects); the sitemap probe returned HTTP 200, public max-age=300, Vercel HIT, Age 122.
- Current production App Router HTML sample therefore had 0/52 shared-cache hits. This is the primary Static-First gap.
- The Next.js 15.5.29 candidate build reports 30 App Router patterns: 5 SSG dynamic-segment patterns and 25 request-time dynamic patterns. Most top-level public routes remain dynamic.
- Source audit found direct `cookies()` use in 22 App Router modules; middleware rewrites most `/en/*` routes to unprefixed routes and sets `portfolio-locale`, which the root layout reads.
- The 14-route bilingual responsive acceptance matrix produced 280 route screenshots plus 20 Labs modal screenshots across 5 viewports.

The detailed route/data matrix, performance baseline, cache evidence, build rendering table and open gates are recorded in PR #215's `docs/PUBLIC_STATIC_FIRST_ROUTE_DATA_MATRIX.md`, `docs/PUBLIC_STATIC_FIRST_PERFORMANCE_BASELINE_2026-12-24.md` and `docs/PUBLIC_STATIC_FIRST_PHASE_0_ARCHITECTURE.md`. These files are not part of this PR until PR #215 is merged. The evidence does not close Phase 0: full transitive route/component tracing, complete CSS/JS/font/media waterfalls, repeated cold/warm cache samples, service-worker comparison, representative INP/CrUX, safe Neon query telemetry and manual interactive accessibility remain open.




## 3. Read-path inventory from inspected source

This is a source-backed partial inventory, not a claim that every route/import has been enumerated. Phase 0 must complete the route-by-route and consumer-by-consumer tracing.

| Data family / helper | Observed source behavior | Candidate future policy | Conditions before caching |
|---|---|---|---|
| Diary list — `getDailyPosts(limit)` | Direct PostgreSQL SELECT; limit clamped to 1..50; excludes rows whose latest archive/restore audit action is archive; newest-first | Potential public managed-content cache by list variant | Verify all visibility/publication rules, every consumer, mutations and archive/hide semantics; never cache unfiltered admin rows |
| Diary detail — `getDailyPostBySlug(slug)` | Validates slug; parameterized lookup; excludes archived rows | Potential per-slug public cache | Confirm that active/non-archived is the complete public-visibility predicate and confirm detail consumers/locales |
| Published article list — `getPublishedArticles(locale, limit)` | Locale constrained to ar/en; SQL requires status Published and non-null published_at; limit clamped | Strong candidate for locale-specific public cache | Verify status transitions, scheduled publication, media visibility and complete consumers |
| Published article detail — `getPublishedArticleBySlug(slug, locale)` | Slug validation; exact locale; status Published; non-null published_at | Strong candidate for locale+slug cache | Verify availableLocales behavior, unpublish/hide transitions, canonical metadata and all consumer routes |
| Sitemap — `getPublicSitemapEntries()` | Parallel article and diary SELECTs; diary query uses archive audit predicate; failure returns empty arrays plus unavailable=true | Derived artifact cache / route revalidation | Must preserve unavailable-vs-empty distinction; include all URL families and removal events |
| Generic `/api/public/:resource` | Explicit public resource table mapping documented in API inventory | Resource-specific policy only | Inspect handler SQL and response headers per resource; do not cache generic dispatcher wholesale |
| Visitor/follower state, follow lists/status, OAuth status | Uses visitor token/session and/or identity state | Dynamic, visitor-scoped, no-store | Never shared cache; isolate from public page shell |
| Comments, reactions, likes, counts | Mixes public reads and visitor-dependent mutation/status | Split public aggregate/list from visitor-specific state; conservatively no-store until proven | Verify identity-dependent response shape, moderation/publication state and mutation semantics |
| Public media | API inventory records public/unlisted and lifecycle checks; observed media response has public max-age 86400 | Only immutable/versioned media objects may use long browser/CDN cache | Verify media replacement/deletion purge behavior and exact visibility predicate; do not cache authorization decisions |
| Contact form and all admin APIs | Writes, private records, authentication and permissions | Dynamic/no-store | Never enter public data cache |

### 3.1 Important safety observations

1. The diary SQL shown in the runtime excludes archived rows but does not visibly include a separate `published` or `visibility` predicate. Do not assume that archive state alone is sufficient to authorize shared public caching.
2. Article SQL explicitly constrains publication status, timestamp and locale. It is a safer candidate, but its lifecycle and all consumers still need tracing.
3. The API inventory records visitor tokens for several apparently public endpoints. Public URL does not mean cache-safe response.
4. The API inventory records `Cache-Control: public, max-age=86400` for public media. CDN purge/version behavior remains unverified; media lifecycle must be tested independently.
5. Sitemap failure currently returns empty arrays and `unavailable: true`. A future cached wrapper must never collapse this into a valid empty sitemap snapshot.
6. Existing freshness tests explicitly preserve dynamic diary/post archives. A caching migration must update those tests only after the product freshness and visibility contract has been proven.

## 4. Target server-only public data layer

Introduce a dedicated module boundary only after Phase 0 confirms the actual ownership and consumers. Suggested structure:

```text
lib/
  public-data/
    index.server.ts          # public, typed facade; server-only
    policies.ts              # data family policy and stable tag builders
    diaries.server.ts        # public-only diary projections
    articles.server.ts       # published-only article projections
    catalogs.server.ts       # stable public catalogs, after audit
    sitemap.server.ts        # derived sitemap read model
    types.ts                 # serializable public DTOs only
```

Rules:

- Every database-facing module must import `server-only` (or use the project's established equivalent) and must never be imported by Client Components.
- Do not export the PostgreSQL pool, credentials, generic SQL execution, admin records, or unfiltered row types from the public facade.
- Expose narrowly scoped functions such as `listPublishedArticles(locale, options)`, not a generic `queryPublicTable(table)`.
- Apply publication/visibility predicates inside the data query, before the result enters any cache.
- Project only fields required by the public UI; keep private/internal fields out of DTOs.
- Normalize and validate locale, slug, page size and supported filters before constructing cache arguments.
- Use the existing pool; no new client, database, cache vendor or paid service.
- Preserve error semantics. A database outage must not be silently represented as a valid empty cached collection.

## 5. Cache key and tag contract

Use explicit, stable, namespaced identifiers. Keys must vary for every output-changing dimension. Do not include visitor identity in public shared cache keys.

### 5.1 Key dimensions

| Dimension | Required when applicable |
|---|---|
| Data family | Always |
| Locale | Every localized article/catalog payload |
| Slug or stable content ID | Detail data |
| Publication/visibility scope | Public-only scope must be explicit and enforced in SQL |
| Page size / cursor / filter | Any list whose result changes with those inputs |
| Schema/DTO version | When serialized output shape changes |

Recommended logical cache key format:

`public:v1:<family>:<locale-or-neutral>:<visibility-scope>:<resource-id-or-list-variant>`

This is a design convention, not a claim that Next.js 15 currently materializes keys in this exact form.

### 5.2 Tag taxonomy

| Tag | Intended scope |
|---|---|
| `public:v1:articles` | All published article index variants |
| `public:v1:articles:ar`, `public:v1:articles:en` | Locale-specific article indexes |
| `public:v1:article:<locale>:<slug>` | One published article detail |
| `public:v1:diaries` | Public diary archive variants |
| `public:v1:diary:<slug-or-id>` | One public diary detail |
| `public:v1:projects`, `public:v1:credentials`, `public:v1:skills`, etc. | Only after each family has a verified public read contract |
| `public:v1:sitemap` | Sitemap derived output |

Tag builders must validate identifiers and enforce the framework's documented tag length limit. Do not derive tags from arbitrary user-provided text without normalization.

### 5.3 Visibility isolation

- Draft, hidden, archived, deleted, scheduled and private rows must not be loaded into public cache functions.
- Do not rely on cache keys alone to enforce visibility. SQL/API authorization and public projection must enforce it before caching.
- A status change from public to non-public invalidates both the detail tag and every aggregate/index/sitemap tag that could contain the record.
- A transition from non-public to public invalidates the same set so the record becomes discoverable.
- Locale variants are independent cache entries and must all be invalidated when shared content changes.

## 6. Next.js compatibility and cache API choice

The inspected project is on Next.js 15.5.29. Current Next.js documentation describes Cache Components APIs such as `'use cache'`, `cacheLife`, and `cacheTag` as requiring the newer opt-in `cacheComponents` configuration. Do not enable that configuration as part of this design-only change.

Before implementation, Phase 0 must verify the installed lockfile-resolved Next.js version and build/runtime support. Then choose exactly one compatible strategy:

1. **Next.js 15-compatible path:** use the stable caching/revalidation primitives supported by the installed version, with explicit per-fetch/data caching and tags where supported; or
2. **Separately approved framework migration:** upgrade to a version that supports Cache Components, add explicit cache configuration, and migrate/test route behavior as its own scoped change.

Do not use `use cache: remote`: it may require a platform cache handler and incur fees, violating the no-new-paid-infrastructure constraint. Do not use unstable APIs merely because they appear in current documentation.

The current official Next.js documentation is useful for future compatibility review:
- Caching overview: https://nextjs.org/docs/app/getting-started/caching
- `cacheTag`: https://nextjs.org/docs/app/api-reference/functions/cacheTag
- `revalidateTag`: https://nextjs.org/docs/app/api-reference/functions/revalidateTag
- Revalidating: https://nextjs.org/docs/app/getting-started/revalidating

These pages describe current documentation behavior and must not be treated as proof that every API is available in this repository's pinned Next.js 15.5.29 dependency.

## 7. Invalidation map

This map is a proposed minimum; Phase 0/Phase 3 must map actual admin mutations and exact routes.

| Content event | Data tags to invalidate | Derived outputs |
|---|---|---|
| Article create/publish | articles global + locale index + locale/slug detail | Home/article summaries, sitemap, canonical/metadata |
| Article edit/title/body/SEO/media | article detail + locale index if card fields change | Home summaries if included, metadata, sitemap lastmod if relevant |
| Article hide/unpublish/archive/delete | article detail + all relevant locale indexes + global articles | Home summaries, sitemap, feeds/search |
| Article restore/republish | Same as publish | Same as publish |
| Diary create/edit | diaries list + diary detail | Home diary preview, sitemap |
| Diary archive/hide/delete | diaries list + diary detail | Home preview, sitemap; verify direct URL returns not-found |
| Diary restore | diaries list + diary detail | Home preview, sitemap |
| Project/credential/photo/research change | Family index + entity detail + any home/related summary tag | Relevant metadata and sitemap only if route is indexable |
| Media replacement | Every dependent entity tag + immutable media URL/version | Image metadata and any pre-rendered pages referencing old media |

Do not connect this map to administration yet. The separate admin app and its Worker are out of scope.

## 8. Freshness, errors and cache behavior

Set per-family freshness SLAs only after the owner and actual publication cadence are known. The initial design target is event-driven invalidation with a bounded TTL safety net; it is not an immediate-propagation guarantee.

- A cacheable public read should be deterministic for its normalized inputs.
- Public editorial content can tolerate stale-while-revalidate only if the agreed SLA permits it.
- Hide/unpublish/delete require stronger treatment than ordinary edits: stale public content must not be re-served beyond the agreed removal SLA.
- If invalidation delivery fails, the write owner must retain a retryable event/intent or use an explicitly documented bounded fallback. Do not silently report propagation success.
- Do not cache transient database failures, connection failures, or `unavailable` states as valid empty content.
- Private, visitor-specific, admin and mutation responses must remain `no-store`.
- Cache headers must be verified from deployed responses; a code-level tag does not prove CDN behavior.

## 9. Phase-gated implementation sequence

### Gate A — Phase 0 evidence required

- Complete route/data matrix for all public routes, locales and nested consumers.
- Confirm production SHA and pinned lockfile framework version.
- Trace every import of each current data helper.
- Confirm publication/visibility predicates for every candidate family.
- Capture cache headers and network/server evidence on cold and warm requests.
- Inspect service worker and CDN behavior.

### Gate B — First safe implementation

- Add server-only facade and DTOs without changing public behavior.
- Move one proven public family at a time behind narrowly scoped functions.
- Add tests proving locale separation, visibility filtering, deterministic key arguments and server-only import boundary.
- Keep dynamic/personalized endpoints unchanged.

### Gate C — Cache enablement

- Add caching only to the family with complete visibility and lifecycle proof.
- Add tags and bounded freshness policy.
- Verify repeated anonymous requests avoid new DB reads using server instrumentation/network evidence.
- Verify AR/EN variants do not collide.
- Verify hidden/draft/archive/delete content cannot be read from stale cache.

### Gate D — Admin invalidation (separate Phase 3)

- Only after the public endpoint contract and admin lifecycle have been separately reviewed.
- Authenticated server-to-server event, allow-listed tags/routes, replay protection, idempotency and retry.
- No change to admin code/deployment/secrets in this workstream.

## 10. Test plan

Add focused tests when implementation begins:

1. **Publication filter:** only records meeting the full public predicate enter the public projection.
2. **Visibility transitions:** hide/unpublish/archive/delete invalidate list, detail, home summary and sitemap variants.
3. **Locale isolation:** Arabic and English data never share cache entries or metadata.
4. **Input normalization:** invalid slug/locale/limit/filter cannot create unbounded or colliding keys.
5. **Private isolation:** visitor tokens, admin sessions and personal status never enter shared cache arguments or responses.
6. **Failure semantics:** DB unavailable is not cached as a valid empty collection.
7. **Media lifecycle:** replaced/hidden/deleted media cannot remain reachable through stale public page data past the agreed SLA.
8. **Navigation:** warm client navigation uses prepared RSC/HTML data without a fresh public DB read for cacheable content.
9. **API headers:** every private/admin/visitor-specific endpoint remains no-store.
10. **Build/runtime:** pinned Next.js version accepts the selected cache APIs and production build validates all routes.

Existing relevant test scripts include:
- `npm run test:public-content-freshness`
- `npm run test:api-runtime`
- `npm run test:public-route-inventory`
- `npm run test:home-streaming`
- `npm run test:seo`
- `npm run test:sitemap`

The PR's GitHub Actions quality workflow (run `51646656172`) completed successfully, including the repository's configured validation, public-content freshness, API-runtime, route, SEO, sitemap and browser acceptance steps. These are repository-level checks on the candidate build; they do not exercise the proposed cache facade, cache keys or invalidation contract because this PR intentionally adds no implementation. The full `npm run build` chain is exercised by the separate Projects Center verification workflow, not by a cache-specific test added here.

## 11. Explicit non-goals and safeguards

- No source-code behavior change in this PR.
- No changes to `mghal-admin` or its Cloudflare Worker.
- No Neon schema, index, migration, data, role, permission or connection change.
- No secret, environment variable, DNS, hosting or access-control changes.
- No new paid service, cache vendor, remote cache or infrastructure.
- No broad caching of `/api/*`, visitor state, comments/reactions, admin data or generic PostgreSQL helpers.
- No blanket `force-static` or removal of `force-dynamic`.
- No claim of measured speedup or zero database requests until demonstrated.

## 12. Conclusion

The safest immediate contribution is an explicit design boundary, not an unverified cache implementation. Published article reads are the strongest initial candidate based on the inspected SQL predicates. Diary reads need a confirmed complete visibility contract before caching. Visitor-dependent state, admin endpoints and mutations remain dynamic/no-store. Sitemap and media require lifecycle-aware invalidation proof.

Proceed to implementation only after Phase 0 establishes complete route/data ownership, current deployment identity, actual cache behavior and the exact Next.js 15-compatible API surface.


## Implementation reconciliation — 2026-12-25

This document's original **DESIGN ONLY** header describes its 2026-12-24 planning snapshot. Subsequent mainline work changed the implementation state:

- PR #219 added `lib/public-data/articles.server.ts`, a server-only shared read-model facade using Next.js `unstable_cache` with 300-second revalidation for published article lists/details and diary lists/details. Cache identity includes normalized locale/slug/limit as applicable; strict DB-unavailable errors are not cached as valid empty data.
- The strict article SQL requires Published status and non-null `published_at`, and constrains locale. Article cover media is joined only when its visibility is public/unlisted and lifecycle is active. Diary reads exclude entries whose latest archive/restore event is archive; no broader diary publication predicate is claimed here.
- PR #220 adds CDN `s-maxage=300` only to exact GET requests for seven allow-listed public catalog resources. It does not cache visitor state, comments/reactions, follower/auth flows, media lifecycle, admin, health or mutations.
- PR #216 supplies a deterministic publish-event contract and fixtures only. An operational authenticated sender/receiver, replay protection, durable retry and end-to-end invalidation are not established.
- Current main SHA is `1370aa132fee04ae4dd49ae3b8ab23e1eb9c9d7c`; latest Vercel production deployment record remains at `e266e94f876e0dcf488870099f719eff496bba2f`. No production deployment for current main was found at inspection time.
- Accordingly, implementation is **PARTIAL ON MAIN; PRODUCTION VERIFICATION AND OPERATIONAL INVALIDATION OPEN**. Do not use the old design status as a claim that caching is absent, and do not claim the new behavior is live until the deployment and cache tests prove it.
