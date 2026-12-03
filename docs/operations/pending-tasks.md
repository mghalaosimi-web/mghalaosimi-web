# Pending Tasks

- Updated: 2026-12-03
- Production application-code release: `cfd1175e272cefefbc5398f4a60833eb3496be60` (Vercel READY).
- Latest main HEAD: `3db774cff2c6ae01d6eb4ac09be91a9855e556a4` (documentation-only change).

## Upgrade proposal gate

- [ ] Review and explicitly approve or reject `docs/MGHAL_UPGRADE_PLAN_V2.md` before implementing diaries or credential-detail routes. Current canonical remains `/credentials`; `/certificates` is a legacy redirect.

## P1 — Google recrawl and profile consolidation

- [x] Merge approved SEO and navigation correction (PR #80).
- [x] Verify Production deployment READY and official alias.
- [x] Verify 66-URL Production sitemap excludes `/profile` and `/en/profile`, and includes `/photos` and `/labs`.
- [x] Verify root, photos, sitemap, robots, and readiness endpoints return HTTP 200.
- [x] Verify all four legacy profile path variants resolve to the correct localized homepage canonical in release checks.
- [ ] Submit `https://mghalaosimi-web.vercel.app/sitemap.xml` again in Search Console UI.
- [ ] Request indexing for `/`, `/photos`, and `/labs` through Search Console UI after confirming the current release is live.
- [ ] Reinspect legacy profile URLs after Google recrawls; confirm Google-selected canonical becomes `/` or `/en`.
- [ ] Monitor sitemap Last read; Search Console last downloaded it on 2026-11-29, before the release.
- [ ] Check Search Console again after the next Googlebot crawl.

## P2 — SEO discovery and performance

- [x] Add `/photos` to shared primary navigation.
- [x] Verify `/photos` and `/labs` appear in the current sitemap.
- [ ] Monitor discovery; Search Console currently reports both URLs as unknown to Google.
- [ ] Inspect representative project-detail URLs and additional English routes.
- [ ] Obtain the full Page Indexing report from Search Console UI; connected API does not expose its complete URL list.
- [ ] Obtain Core Web Vitals and field/lab performance measurements.

## P2 — Credentials and media

- [x] Audit 26 native credential records: 14 Cisco, 6 Edraak, 1 OpenJS JSNAD, 5 EMC Shiraa.
- [x] Confirm 34 skills/practices across five domains and learning-interest disclosures.
- [x] Confirm all 12 gallery paths exist and have bilingual alt text.
- [x] Confirm the 12 gallery paths have distinct Git blob SHAs (no exact byte-identical duplicates).
- [ ] Human visual review of gallery/certificate media for near-duplicates, crop quality, legibility, and unintended personal data.
- [ ] Verify issuer-side status for three Cisco records without individual Credly badge images/verification links.

## P2 — GitHub governance

- [x] Classify all 20 open PRs; see `docs/engineering/code-audit.md`.
- [x] Confirm PR #78's confirmed fixes are integrated in merged PR #80; do not merge #78 separately.
- [ ] Review 13 closed-unmerged PRs before any archival/branch cleanup.
- [ ] Confirm effective branch protection; all 87 branch API records show `protected: false`, rulesets list is empty, but direct branch-protection read returned 403.
- [ ] Rebase/review PR #72 mobile touch-target proposal if still desired.
- [ ] Review PR #70 Figma audit and PR #47 Knowledge Hub plan as separate future-scope work.
- [ ] Do not batch-merge or bulk-delete old branches.

## P2 — Database and runtime

- [x] Confirm Production readiness endpoint reports database connected.
- [x] Read the live Neon schema and migration ledger without mutation: 29 public tables and 9 applied ledger rows.
- [x] Confirm the backup branch exists and currently reports READY; no restore was attempted.
- [ ] Confirm the Production `DATABASE_URL` target without reading or exposing its value.
- [ ] Identify the operational migration runner and checksum policy; reconcile the split `mghal-backend/migrations/` and `mghal-backend/postgres/` directories only through a reviewed plan.
- [ ] Perform a restore drill on a separate disposable branch only after explicit approval and a written recovery plan.

## P2 — Render legacy infrastructure

- [x] Inventory 15 Render services linked to the M.GH.AL repository.
- [x] Inspect the latest deployment status for all 15 services: 9 are `live`, 6 are `build_failed`.
- [x] Identify `mghal-official` as a live static deployment tracking `main`, with auto-deploy enabled and URL `https://mghal-official.onrender.com`.
- [ ] Confirm no DNS, inbound traffic, external API dependency, or required rollback dependency remains on Render URLs.
- [ ] Obtain explicit owner approval before disabling auto-deploy, suspending, archiving, or deleting any legacy service. All 15 inventoried services were unsuspended and auto-deploy enabled; no Render resource was modified.
- [x] Distinguish the separate Debwan services/database and the separate Neon `mghal-digital-os` project from the M.GH.AL portfolio scope.

## P3 — Browser and human acceptance

- [ ] Review frontend console/network errors in an authenticated browser session.
- [ ] Perform human visual review of gallery and certificate previews.
- [ ] Review route analytics and server logs.
- [ ] Complete keyboard, screen-reader, mobile viewport, and Core Web Vitals acceptance on the live release.

## Explicitly excluded

No Production DB migrations/writes, D1 recreation, new database creation, resource deletion/suspension, secret retrieval/rotation, environment-variable changes, or DNS changes without separate explicit approval. Search Console indexing actions remain manual because the connected integration is read-only.
