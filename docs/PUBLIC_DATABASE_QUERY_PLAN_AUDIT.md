# Read-only diary query-plan audit

**Observed:** 2026-12-21  
**Database:** Neon PostgreSQL 17, production/default branch, database `mghal_portfolio`  
**Scope:** read-only catalog inspection, row counts and `EXPLAIN ANALYZE` of SELECT statements. No schema, index, data or migration changes were made.

## Current data and storage snapshot

| Measurement | Observed |
|---|---:|
| `daily_posts` rows | 19 |
| `audit_logs` rows | 0 |
| Diary archive/restore audit events | 0 |
| Story rows | 19 |
| Reel rows | 0 |
| `daily_posts` table | 16 kB |
| `daily_posts` indexes | 128 kB |
| `daily_posts` total | 144 kB |
| `audit_logs` table | 0 bytes |
| `audit_logs` indexes | 24 kB |

## Index inventory

- `daily_posts_slug_key`: unique B-tree on `slug`.
- `idx_daily_posts_created_at`: B-tree on `created_at DESC`.
- `idx_daily_posts_tag_created`: B-tree on `(tag, created_at DESC)`.
- `idx_daily_posts_reels_created`: partial B-tree on `created_at DESC WHERE is_reel = true`.
- `idx_daily_posts_project_stories`: partial B-tree on `(project_slug, created_at DESC) WHERE is_story = true`.
- `idx_daily_posts_project_reels`: partial B-tree on `(project_slug, created_at DESC) WHERE is_reel = true`.
- `audit_logs` has its primary key and `idx_audit_created(created_at DESC)`; no composite index currently covers the diary lifecycle lookup by `resource_type`, `resource_id`, action and descending event order.

## Measured plans

### Diary archive/story feed

Executed the current parameterized read shape with a 50-row limit and correlated archive/restore lookup.

- Planner used `idx_daily_posts_created_at` for the outer diary scan.
- Returned 19 rows.
- Correlated lifecycle subplan ran 19 times; because `audit_logs` is currently empty, its sequential scan returned zero rows on each loop.
- Execution time: **0.624 ms** in this single observed run.
- Shared blocks: 6 hits and 1 read.

### Diary detail

Executed the current parameterized slug lookup against the real slug `project-story-cryptolab-x`.

- Planner used `daily_posts_slug_key`.
- Returned one row.
- Lifecycle subplan ran once and used a sequential scan of the currently empty `audit_logs`.
- Execution time: **0.050 ms** in this single observed run.
- Shared blocks: 2 hits, 0 reads.

## Assessment and recommendation

- The current workload is small and the observed timings are low; there is no evidence to justify changing the query or creating an index now.
- The correlated lifecycle lookup is the growth risk: its audit-table scan is repeated once per diary row. Current empty audit data makes the plan look cheap and does not prove scalability.
- Re-measure after meaningful diary/audit growth. If the lookup becomes material, evaluate (on an isolated Neon branch and through the approved migration process only) a partial composite index beginning with `resource_type, resource_id` and ordered by `created_at DESC, id DESC`, restricted to `action IN ('archive','restore')`.
- Do not add the index or alter the query based on this 19-row snapshot alone.

## Evidence limits

This is one cold/warm mixed lab observation, not a statistically stable latency benchmark. No production load was generated, no index was created, and no data was modified. Repeated runs, larger representative data and load-level p95/p99 measurements remain outstanding.
