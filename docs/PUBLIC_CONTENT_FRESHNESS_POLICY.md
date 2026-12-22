# Public content freshness and cache policy

## Freshness guarantees

| Content | Read path | Visibility rule | Freshness contract |
|---|---|---|---|
| Diaries archive and story rail | `getDailyPosts(limit)` from the dynamic server page | Latest archive/restore audit action must not be `archive`; the public diary model is currently immediate-publication, not a draft workflow | Read from PostgreSQL on each request; a committed create/edit/archive/restore appears on the next uncached request |
| Diary detail | `getDailyPostBySlug(slug)` | Parameterized slug lookup and same archive/restore visibility rule | Read from PostgreSQL on each request; archived records return no public detail |
| Posts archive | `getPublishedArticles(locale, limit)` | `status = Published`, non-null `published_at`, exact `ar` or `en` locale | Read from PostgreSQL on each request; publication/unpublication and locale edits apply on the next request |
| Post detail and metadata | `getPublishedArticleBySlug(slug, locale)` | Same published-only and locale constraints | Request-time read; unavailable locale variants are not advertised as hreflang alternatives |

## Cache policy

- Diaries and Posts pages remain `force-dynamic`; do not add static generation or ISR without a separate proof of invalidation.
- Database-backed page reads do not use a Next.js `fetch` cache. Backend API responses default to `Cache-Control: no-store`.
- Keep public content API payloads bounded; the read helpers clamp list limits to 50.
- Dynamic sitemap is a separate public artifact with a five-minute shared cache and stale-while-revalidate window. Database failure returns 503/no-store/Retry-After instead of a successful empty sitemap.
- Never shared-cache authenticated admin responses or private contact messages.

## Failure behavior

- Diary list read failures currently degrade to an empty list; diary detail failures degrade to not-found. This is not a freshness guarantee and should be visible in operational logs.
- Published post read failures currently degrade to an empty list/not-found.
- Do not silently convert database errors into cached empty content. If observability or user messaging changes are required, add them with failure-injection tests.

## Limits and evidence still required

- The current daily_posts model has archive/restore lifecycle events but no locale column or reviewed translation fields. English views therefore suppress Arabic-script records until reviewed English copy exists; see PE-042.
- This is source-level evidence. Production read-after-write checks, database query-plan/latency evidence, and CDN/browser response headers remain pending.
- No database schema, migration, TTL or production data was changed by this policy.
