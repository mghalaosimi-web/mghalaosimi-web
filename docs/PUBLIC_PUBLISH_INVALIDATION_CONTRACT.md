# Public Publish-to-Site Invalidation Contract

**Document ID:** MGHAL-PUBLISH-INVALIDATION-001  
**Version:** 1.0.0  
**Date:** 2026-12-24  
**Status:** Design and public-side contract fixtures only — integration not enabled  
**Base:** `main` at `aa7798a8453602d7efbfd8345ecd84e9e160fc97`

## 1. Executive finding

The current public application has no discovered authenticated admin-to-public invalidation endpoint and no calls to Next.js `revalidateTag` or `revalidatePath` in the indexed source. The current implementation therefore cannot prove event-driven cache invalidation after an admin mutation.

Current verified public behavior:

- `app/diaries/page.tsx` is `force-dynamic` and calls `getDailyPosts(50)`.
- Diary detail and metadata both read PostgreSQL through `getDailyPostBySlug`.
- `app/posts` archive/detail use the published-article helpers; the freshness policy records these pages as request-time dynamic.
- `lib/mghal-api-runtime.mjs` performs direct PostgreSQL reads for diaries, published articles, and dynamic sitemap entries; the read helpers do not attach Next.js cache tags.
- `app/public-sitemap.xml/route.ts` is `force-dynamic`, declares `revalidate = 300`, and emits `Cache-Control: public, max-age=300, s-maxage=300, stale-while-revalidate=600`. On source evidence, sitemap freshness can lag an origin mutation; this is not event-driven invalidation.
- `public/sw.js` uses network-first for navigations and only stale-while-revalidates the search-index JSON and static assets. It does not explicitly cache API paths. The older cached HTML path allow-list is still present and should be reviewed separately against current Next routes.
- Existing public API responses default to `no-store` according to `docs/PUBLIC_CONTENT_FRESHNESS_POLICY.md`.

No public invalidation endpoint, event authentication, event replay store, durable delivery queue, or admin mutation-to-public event binding was identified by this source audit. This is a bounded source review, not proof about an uninspected external Worker deployment.

## 2. Lifecycle coverage matrix

The following is the target event coverage. The public application must invalidate only after the canonical mutation has committed successfully.

| Mutation | Required public read-model effects | Sitemap / metadata |
|---|---|---|
| create | family archive/index; detail if immediately public; home/feed summaries when consumed | Add URL only if public and indexable |
| edit | family archive; detail; locale variants; any home/feed cards | Refresh title, description, OG and lastmod |
| publish | archive/index; detail; locale alternates; relevant homepage/feed projections | Add eligible URL and alternates |
| hide / unpublish | remove from archive, detail, search/feed and cached projections | Remove URL and alternates; no stale resurrection |
| restore | restore eligible archive/detail/projections | Re-add only if public and indexable |
| archive | remove from public lists and detail where policy requires | Remove URL |
| delete | purge every derived representation; deleted detail must resolve not-found | Remove URL |
| reorder | invalidate ordered archive and every list/summary using that ordering | Usually no URL membership change |
| media replacement | invalidate referencing detail/list cards and media metadata; use versioned immutable media URL where possible | Refresh image metadata/OG where applicable |

For a mutation affecting multiple locale records, the event must identify all affected locale variants. Do not infer an English variant exists merely because an Arabic record exists.

## 3. Proposed event envelope (version 1)

The sender is the separately deployed admin system after commit. The receiver is a narrowly scoped public Next.js Route Handler. This document defines the contract only; no live endpoint or shared secret is created here.

```json
{
  "schemaVersion": 1,
  "eventId": "01JGF6T6W6E5QW8Z2M5K4J3H9P",
  "occurredAt": "2026-12-24T18:50:00.000Z",
  "action": "publish",
  "resource": {
    "type": "article",
    "id": "opaque-canonical-id",
    "slug": "approved-article-slug",
    "locales": ["ar", "en"]
  },
  "revision": "monotonic-or-opaque-revision",
  "visibility": "public",
  "idempotencyKey": "admin-event-unique-key"
}
```

Rules:

- `eventId` and `idempotencyKey` are required, opaque, bounded strings. Retries reuse the same values.
- `occurredAt` is UTC ISO-8601 and must fall inside a short acceptance window (recommended ±5 minutes).
- `action` must be one of the exact lifecycle values in the contract fixture.
- `resource.type` must be allow-listed; IDs and slugs are validated as data, never interpolated into SQL or arbitrary paths.
- `locales` is a unique subset of `ar` and `en`; empty locale arrays are allowed only for explicitly locale-independent families. In v1, `media` is the only locale-independent resource type; article, diary, project, credential, research, photo, skill, organization and site-profile events must include at least one affected locale.
- No content body, private metadata, user data, arbitrary tags, arbitrary route paths, raw SQL, credentials or media bytes are accepted.
- Payload size limit: 8 KiB. Reject unknown schema versions and unknown fields.
- Public visibility must be explicit. A hide/unpublish/archive/delete event must invalidate even if the current visibility is private or absent.

## 4. Authentication, replay protection and idempotency

Recommended server-to-server authentication:

1. Serialize the exact request body as UTF-8.
2. Sign `<timestamp>.<rawBody>` using HMAC-SHA-256 with a dedicated secret shared only by the admin server and public server.
3. Send timestamp, key identifier and signature in headers; compare signatures in constant time.
4. Reject missing/invalid signatures, stale timestamps, unsupported key IDs, oversized bodies and invalid payloads before any invalidation.
5. Enforce rate limits and a strict allow-list of event types/families.
6. Persist processed event IDs or idempotency keys in a durable store before acknowledging completion. A repeated event with the same key and payload hash returns the recorded outcome; the same key with a different payload hash is a conflict.
7. Keep secrets out of client bundles, logs, source control and response bodies. Rotation must support a bounded overlap of old/new key IDs.

The public-side endpoint must not trust a caller-supplied tag or path. It derives all tags and route paths from validated resource type, slug, locale and action using a closed mapping.

## 5. Derived invalidation map

Candidate tag namespace (activate only when corresponding public reads actually carry these tags):

- `public:articles`, `public:articles:ar`, `public:articles:en`
- `public:article:<validated-slug>:<locale>`
- `public:diaries`, `public:diary:<validated-slug>`
- `public:catalog:<family>`, `public:media:<validated-media-id>`
- `public:sitemap`, `public:search-index`

Candidate route set is derived server-side, never accepted from the event:

- Article: `/posts`, `/en/posts`, and `/posts/<slug>`, `/en/posts/<slug>` only for locales actually present.
- Diary: `/diaries`, `/en/diaries` and `/diaries/<slug>`; do not create English detail availability when no reviewed English content exists.
- Catalog families: exact archive/detail/home routes documented in the route-data matrix after the family is confirmed.

Invalidate both shared data tags and concrete route paths where both are used. A route-only invalidation does not invalidate a shared data entry used by another route; a tag-only invalidation does not necessarily refresh every route's metadata or sitemap.

The current Next.js dependency is 15.5.29. Confirm the installed API signature before implementation; do not copy Next.js 16-only cache examples into this project. Official references:
- https://nextjs.org/docs/15/app/api-reference/functions/revalidateTag
- https://nextjs.org/docs/15/app/api-reference/functions/revalidatePath

## 6. Delivery, retry and ordering

A successful content write and cache invalidation are not atomic. The admin sender must therefore use its existing durable delivery mechanism if one is available, or explicitly implement a durable outbox in its own separately reviewed scope. This public-only task does not create or modify admin tables, Worker code or secrets.

Recommended delivery policy:

- Retry transient network/5xx/timeout failures with exponential backoff and jitter (for example 1s, 5s, 20s, 60s, 5m; cap attempts and retain a dead-letter/manual replay state).
- Treat 2xx as accepted only when the receiver confirms the event ID and invalidation outcome. A queued-but-not-yet-applied event must report `queued`, not `completed`.
- Do not retry permanent 4xx validation/authentication failures without correcting the event or credentials.
- Preserve per-resource revision ordering. A delayed older event must not restore a previous visibility state after a newer hide/delete event. Re-fetch canonical current state before revalidation when ordering cannot be guaranteed.
- Replaying an event must be safe and produce the same derived tag/path set.
- A failed invalidation after commit must remain visible as pending/failed; never report a fully propagated publish merely because the database write succeeded.

## 7. Freshness targets and current bounds

Proposed acceptance targets after end-to-end integration:

| Surface | Target after successful commit |
|---|---:|
| Public archive/detail/content cache | ≤60 seconds |
| Hide/unpublish/archive/delete removal | ≤60 seconds |
| Sitemap and search discovery artifacts | ≤5 minutes |
| Retry visibility / operational alert | first failure immediately recorded; unresolved >5 minutes alerted |

These are targets, not current guarantees. Current sitemap response headers advertise 300 seconds max-age and 600 seconds stale-while-revalidate. Until the header policy and actual CDN behavior are changed and verified, the conservative externally observable stale bound may exceed five minutes. Do not claim the proposed SLA is met before production header/cache tests prove it.

## 8. Observability

Record structured fields only (no content bodies, secrets or private values):

- event ID, idempotency key hash, action, resource type, opaque resource ID, revision
- received/validated/processed timestamps, outcome, attempt number
- derived tag and route counts (not arbitrary caller values)
- authentication result category, latency, failure code and retry state

Expose aggregate operational signals through existing approved observability only: accepted, rejected, duplicate, queued, succeeded, failed, retry age, and event-to-public-freshness latency. Never expose the endpoint's secret or detailed auth failure internals to anonymous callers.

## 9. Public-side acceptance tests required before enabling integration

1. Valid signed event accepted; invalid signature and stale timestamp rejected.
2. Oversized, unknown-field, unknown-version, invalid-slug, unsupported-family and unsupported-action payloads rejected.
3. Same event/key and same payload is idempotent; same key with different payload is rejected.
4. Event payload cannot choose arbitrary tags, paths, locale variants or URL origins.
5. Publish refreshes archive, detail, home/feed projections and metadata for actual locales.
6. Hide/unpublish/archive/delete remove the resource from archive, detail, search index, metadata, sitemap and all relevant cached projections.
7. Restore re-adds only currently public/eligible content.
8. Reorder refreshes list order but does not invent URL membership changes.
9. Media replacement refreshes references and metadata without exposing private media.
10. Retry after timeout is safe; an older revision cannot reverse a newer visibility state.
11. Database commit failure emits no invalidation event; invalidation failure after commit remains queued/visible.
12. CDN and browser/service-worker tests prove the public output meets the measured freshness target.

## 10. Current implementation decision

No endpoint or event binding is implemented in this PR. The repository evidence does not establish a safe, current admin-to-public sender contract or an approved durable replay store, and the task explicitly excludes modifying the admin application, its secrets, or database schema. Adding a public endpoint now would either create an unusable endpoint or require inventing credentials and sender behavior.

The original PR quality workflow (run `51647033009`) did not invoke `scripts/test-public-invalidation-contract.mjs`. A dedicated package script and CI step were subsequently added; the new quality run `51652600914` executed step 14, “Verify public publish invalidation contract fixtures”, and that step completed successfully. This verifies only the local event-envelope fixture tests. Passing this test is not evidence that HMAC, replay protection, durable idempotency or end-to-end invalidation is implemented.

Next integration steps, in separate approved work:
1. Confirm actual production admin API contract and post-commit event point through an authorized read-only admin audit.
2. Select existing durable idempotency/outbox facility or approve a separate admin-side delivery design.
3. Implement public receiver, signature verification, bounded allow-lists and derived tag/path mapping.
4. Add cache tags to audited public read functions and confirm Next.js 15.5.29 semantics.
5. Add integration tests with a mock sender and safe test content.
6. Verify production cache/CDN/SW behavior and update freshness policy from observed evidence.

No production records, admin resources, database schema, migration, secret, DNS, permission, or deployment were changed in this audit.


## v1 validator hardening (follow-up to merged PR #216)

- `media` is the only v1 locale-independent resource family and may use `locales: []`. All other resource types require at least one affected locale.
- `occurredAt` uses canonical UTC ISO-8601 with millisecond precision (`YYYY-MM-DDTHH:mm:ss.sssZ`). The validator round-trips the timestamp to reject impossible calendar dates and non-canonical forms.
- These checks validate the envelope only. They do not provide sender authentication, replay storage, delivery retries or operational cache invalidation.
