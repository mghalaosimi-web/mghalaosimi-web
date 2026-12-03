# M.GH.AL — Production Release and Audit Report

- Audit date: 2026-12-03
- Current main / Production code commit: `a3dcb74efff66e9157b356d3aebf14955a23428d`
- Official site: https://mghalaosimi-web.vercel.app
- PR #80: SEO/profile consolidation — merged
- PR #81: operational documentation + stale backend test correction — merged
- PR #82: search-index/profile/privacy correction — merged
- Current Vercel Production deployment: `dpl_E7hYwTkLbztERrW6c6ahxamhEwkh` — READY, official alias attached
- Main quality workflow: run `47172734094` — success

## Release outcome

The homepage remains the single official profile. Legacy Arabic and English profile routes resolve to their localized home. The current search route map now directs Arabic legacy profile entries to `/` and English legacy entries to `/en`. The duplicate profile search result was removed from both search indexes. Private Humanity System and M.GH.AL ESDP records were removed from the root legacy search index. The PWA cache version is now `mghal-pwa-v7`.

## Live Production checks

On the current READY deployment:
- `/`, `/photos`, `/sitemap.xml`, `/robots.txt`, `/api/ready`, and the public search-index and service-worker assets returned HTTP 200.
- `/api/ready` returned `status: ready` and `database: connected`.
- Sitemap contains exactly 66 URL locations; it includes `/photos` and `/labs`, and has no exact `/profile`, `/profile.html`, `/en/profile`, or `/en/profile.html` locations.
- Search index at `/assets/search-index.json` contains 25 records and no legacy profile result or private project marker.
- Service worker reports `mghal-pwa-v7`.
- `/profile` and `/en/profile` return the localized homepage content after redirect-following fetch. The fetch integration does not expose intermediate status/Location headers; automated route tests assert permanent redirects.
- Main Next.js quality workflow passed on commit `a3dcb74`.

## Google Search Console — recrawl still pending

- Sitemap last submitted: 2026-11-20.
- Sitemap last downloaded: 2026-11-29, before the current release; zero errors and zero warnings.
- Google still reports `/profile` and `/en/profile` indexed with old self-canonicals; last crawls were 2026-12-01 and 2026-11-21, both before the redirect release.
- `/photos`, `/labs`, and the inspected sample `/projects/waynah` remain unknown to Google. No robots or fetch failure was reported for these unknown URLs.
- Current live sitemap has 66 URLs; GSC's old submitted sitemap report still shows 68 web URLs and 25 image entries.
- Search Console integration is read-only. No sitemap resubmission or Request Indexing action was sent.
- Finalized performance window 2026-11-03 through 2026-11-30: 54 clicks, 117 impressions, CTR 46.15%, average position 2.91.

## GitHub governance and Phase 1 proposal

- Current inventory: 91 branches; 21 open PRs; 62 closed PRs; 49 merged; 13 closed without merge.
- PR #83 proposes a mobile navigation/theme/back shell. Its Next.js quality workflow passed, but its Preview deployment remains queued and it is not merged or in Production.
- The new `docs/MGHAL_UPGRADE_PLAN_V2.md` states the broader plan is approval-gated. PR #83's claim that shared-layout work is approved conflicts with that document; owner approval is not independently established.
- PR #83 review found a possible back-navigation loop: fallback uses `router.push(parentPath)`, then the pathname effect marks that fallback as internal history, so a subsequent back action may return to the original nested page. Its Photos destination is labelled “Stories/اليوميات” despite targeting `/photos`; keyboard Escape/outside-click/focus behavior for the More menu also needs review.
- PR #72 is an older mobile navigation proposal; do not merge both #72 and #83.

## Database, media, and legacy infrastructure

- Neon Production: 29 public application tables and 9 applied migration ledger rows. Backup branch `phase1-pre-migration-backup-2026-11-21` reports READY; no restore test was performed. No DB writes or migrations were executed.
- Migration SQL remains split between `mghal-backend/migrations/` and `mghal-backend/postgres/`; 0006 is duplicated by filename and a canonical checked-in runner was not established.
- Credentials: 26 native records (14 Cisco, 6 Edraak, 1 OpenJS JSNAD, 5 EMC Shiraa). Skills: 34 technologies/practices across five domains.
- Gallery: 12 files exist with bilingual alt text and distinct Git blob SHAs; human visual review remains open.
- Three Cisco records still need issuer-side verification because individual Credly badge image/verification fields are absent.
- Render: 15 services remain provisioned, unsuspended, and auto-deploy enabled; latest deployment history shows 9 live and 6 build_failed. `mghal-official` is a live static site tracking `main`; its latest deployment is commit `a3dcb74`. No Render settings or lifecycle actions were changed.
- The root legacy search index was cleaned in the same commit, but direct external content retrieval from the Render URL was unavailable through the connected fetch path; deployment state is confirmed live, not a separate content-body fetch.
- No secrets were read, no environment variables or DNS were changed, and no resource was suspended or deleted.

## Remaining owner actions

1. In Search Console UI, submit `https://mghalaosimi-web.vercel.app/sitemap.xml` and request indexing for `/`, `/photos`, `/labs`, and a representative project detail; reinspect both legacy profile URLs after Google recrawls.
2. Resolve the PR #83 / Upgrade Plan V2 approval conflict; fix its back fallback loop and accessibility/label issues before any merge.
3. Identify the authoritative PostgreSQL migration runner and checksum policy; do not replay baseline SQL.
4. Confirm the Production `DATABASE_URL` target without exposing its value.
5. Verify Render DNS, inbound traffic, API references, and rollback dependencies before requesting explicit approval to retire its live mirror/services.
6. Complete human visual media review and issuer-side Cisco credential verification.
7. Complete authenticated browser/mobile acceptance and Core Web Vitals review.

No Production DB migration/write, secret retrieval/rotation, environment-variable change, DNS change, Render suspension/deletion, D1 provisioning, or force-push occurred.
