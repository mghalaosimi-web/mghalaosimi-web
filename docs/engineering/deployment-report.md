# Deployment Report

- Audit date: 2026-12-03
- Provider: Vercel
- Project: `mghalaosimi-web`
- Project ID: `prj_ZVjgkEPALtFwhTvdFJ5kseEz5e7s`

## Latest Production deployment

- ID: `dpl_E7hYwTkLbztERrW6c6ahxamhEwkh`
- State: READY; target production
- Branch: `main`
- Commit: `a3dcb74efff66e9157b356d3aebf14955a23428d`
- Official alias: `https://mghalaosimi-web.vercel.app`
- Alias error: none

## CI verification

- Main Next.js quality workflow: run `47172734094` — success.
- PR #81 checks: Next.js quality `47172379317`, Backend CI `47172379285`, Node API CI `47172379278` — all success.
- PR #82 checks: Next.js quality `47172304431`, Backend CI `47172304713` — both success.
- PR #83 Next.js quality: `47173026994` — success; its preview deployment remains queued and is not Production.

## Live smoke

- `/`, `/photos`, `/sitemap.xml`, `/robots.txt`, `/api/ready`, `/assets/search-index.json`, and `/sw.js`: HTTP 200.
- `/api/ready` reports `status: ready` and `database: connected`.
- Sitemap contains exactly 66 URLs; no exact legacy profile paths; `/photos` and `/labs` are present.
- Public search index contains 25 records with no legacy profile result or private project marker.
- Service worker reports `mghal-pwa-v7`.
- Legacy `/profile` and `/en/profile` fetches return the localized homepage body after redirect-following. Intermediate redirect headers were not exposed by the fetch integration; automated route tests assert permanent redirect behavior.

## Render legacy inventory

The Render workspace still has 15 services tied to this repository, all unsuspended and auto-deploy enabled. Latest deployment history shows 9 live and 6 build_failed. The `mghal-official` static service tracks `main`; its latest deployment from commit `a3dcb74` is live at `https://mghal-official.onrender.com`. This is a secondary legacy deployment surface. Actual inbound traffic, DNS use, and rollback dependencies have not been verified. The root legacy search index was cleaned in the same commit; direct external body retrieval from the Render URL was unavailable. No Render service settings or lifecycle actions were changed.

## Runtime and environment

- Neon readiness is healthy; Production database reports connected.
- Read-only schema inspection: 29 public application tables and 9 applied migration ledger rows.
- Backup branch `phase1-pre-migration-backup-2026-11-21` reports READY; no restore was attempted.
- Production `DATABASE_URL` exists in Vercel environment-name inventory; value was not read and exact target remains unverified.
- No secrets were read and no environment variables were changed.

## Release decision

The approved SEO/search fixes are merged and deployed. PR #83 remains unmerged and un-deployed pending resolution of the explicit Upgrade Plan V2 approval gate and code-review findings. No Production DB migration/write, DNS change, Render resource modification, or deletion occurred.
