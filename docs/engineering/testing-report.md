# Testing Report

- Audit date: 2026-12-03
- Current main / Production commit: `a3dcb74efff66e9157b356d3aebf14955a23428d`
- Production deployment: `dpl_E7hYwTkLbztERrW6c6ahxamhEwkh` — READY.

## CI

- Main Next.js quality: run `47172734094` — success.
- PR #81: Next.js quality `47172379317`, Backend CI `47172379285`, Node API CI `47172379278` — all success.
- PR #82: Next.js quality `47172304431`, Backend CI `47172304713` — both success.
- PR #83: Next.js quality `47173026994` — success; preview is queued, not Production.
- PR #84 documentation reconciliation: Next.js quality run `47174052956` — success.
- The stale backend test expecting `encodeURIComponent(pathname)` was corrected to assert the current `encodeURIComponent(localePathname)` behavior.

## Live Production checks — 2026-12-03

HTTP 200:
- `/`
- `/photos`
- `/sitemap.xml`
- `/robots.txt`
- `/api/ready`
- `/assets/search-index.json`
- `/sw.js`

The readiness body reports `status: ready` and `database: connected`. Robots allows crawling and advertises the official sitemap. The sitemap has exactly 66 URL locations, includes `/photos` and `/labs`, and excludes exact legacy profile URLs. The public search index contains 25 records, with no profile result or private project marker. The service worker reports `mghal-pwa-v7`.

The redirect-following fetch returns the localized homepage body for `/profile` and `/en/profile`. It does not expose intermediate status/Location headers; automated route tests assert permanent redirect behavior.

## Search Console

Property: `https://mghalaosimi-web.vercel.app/`.

- Sitemap last submitted 2026-11-20; last downloaded 2026-11-29T13:20:55Z, before the current release.
- Google reports the old submitted sitemap totals as 68 web URLs and 25 image entries, with zero errors and warnings. Current live sitemap has 66 URLs.
- Homepage remains indexed; last crawl 2026-12-01T11:22:15Z.
- `/profile` remains indexed with old self-canonical; last crawl 2026-12-01T23:10:00Z.
- `/en/profile` remains indexed with old self-canonical; last crawl 2026-11-21T01:15:09Z.
- `/photos`, `/labs`, and sample `/projects/waynah` are unknown to Google. Their inspection has unspecified fetch/robots/indexing states, not a blocked verdict.
- No sitemap resubmission or Request Indexing was performed; connected Search Console integration is read-only.

Finalized Web Search performance for 2026-11-03 through 2026-11-30: 54 clicks, 117 impressions, CTR 46.15%, average position 2.91.

## Neon read-only inspection

- Production public application tables: 29.
- `public._mghal_migrations`: nine applied ledger rows, IDs 0001–0009.
- Backup branch `phase1-pre-migration-backup-2026-11-21` reports READY. No restore was attempted.
- No Production SQL write, migration, or data mutation was performed.

## Render legacy services

- 15 services linked to the repository, all unsuspended and auto-deploy enabled.
- Latest deployment history: 9 live, 6 build_failed.
- `mghal-official` static service tracks main and latest deployment from `a3dcb74` is live.
- Root legacy search index is cleaned in the same release; external direct body retrieval for Render URL was unavailable through the connected fetch path.

## Outstanding tests

- PR #83 needs back-fallback loop regression, accurate Photos label, and keyboard/outside-click/focus behavior before approval.
- No authenticated interactive browser/mobile viewport or full console/network acceptance was available.
- Core Web Vitals field data and current lab performance profile were not obtained.
- Human visual review of gallery/certificate media and issuer verification for three Cisco records remain open.
- Render traffic/DNS/dependency/rollback status remains unverified.

No secrets were read, no environment variables were changed, and no Production database writes/migrations occurred.
