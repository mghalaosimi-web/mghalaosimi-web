# Pending Tasks

- Updated: 2026-12-03
- Current main / Production commit: `a3dcb74efff66e9157b356d3aebf14955a23428d`
- Vercel Production deployment: `dpl_E7hYwTkLbztERrW6c6ahxamhEwkh` — READY.

## P1 — Google recrawl and indexing

- [x] Merge PR #80 profile consolidation.
- [x] Merge PR #82 search route/index privacy fix.
- [x] Merge PR #84 final-state documentation reconciliation.
- [x] Verify Production READY, official alias, and readiness database connection.
- [x] Verify 66-URL sitemap excludes exact legacy profile routes and includes Photos/Labs.
- [x] Verify public search index contains 25 records with no legacy profile result/private marker.
- [x] Verify PWA service worker cache version v7.
- [ ] Submit `https://mghalaosimi-web.vercel.app/sitemap.xml` in Search Console UI.
- [ ] Request indexing for `/`, `/photos`, `/labs`, and a representative project detail.
- [ ] Reinspect `/profile` and `/en/profile` after Google recrawls; confirm selected canonicals become localized home.
- [ ] Monitor sitemap Last read; Google last downloaded it on 2026-11-29, before the current release.
- [ ] Check URL Indexing report after next Googlebot crawl.

## P2 — Search discovery and performance

- [x] Add Photos to shared primary navigation.
- [x] Verify Photos and Labs in sitemap.
- [x] Remove stale profile result from public and root legacy search indexes.
- [ ] Monitor Photos/Labs discovery; they remain unknown to Google.
- [ ] Inspect additional project-detail and English routes.
- [ ] Obtain Core Web Vitals and field/lab performance measurements.

## P2 — Credentials and media

- [x] Audit 26 native credential records: 14 Cisco, 6 Edraak, 1 OpenJS JSNAD, 5 EMC Shiraa.
- [x] Confirm 34 skills/practices across five domains.
- [x] Confirm 12 gallery files exist, have bilingual alt text, and distinct Git blob SHAs.
- [ ] Human visual review of gallery/certificate media for near-duplicates, crop quality, legibility, and unintended personal data.
- [ ] Verify issuer-side status for three Cisco records without individual Credly badge image/verification fields.

## P2 — GitHub governance and Phase 1

- [x] Merge PR #81 operational documentation and backend test correction.
- [x] Merge PR #82 search/profile/privacy correction.
- [x] Reconcile open PR inventory: 21 open, 62 closed, 49 merged, 13 closed-unmerged; 91 branches.
- [ ] Resolve the approval conflict for PR #83 versus `docs/MGHAL_UPGRADE_PLAN_V2.md`.
- [ ] Fix PR #83 back fallback history loop; correct Photos label; add Escape/outside-click/focus handling and regression tests.
- [ ] Only then consider merging PR #83; its Preview deployment is still queued and it is not Production.
- [ ] Do not merge older PR #72 alongside PR #83.
- [ ] Review PR #70 Figma audit and PR #47 Knowledge Hub plan separately.
- [ ] Review 13 closed-unmerged PRs before archival/branch cleanup.
- [ ] Confirm effective branch protection; branch API reports `protected: false`, rulesets list is empty, direct branch-protection read returned 403.

## P2 — Database and runtime

- [x] Confirm Production readiness reports database connected.
- [x] Read live Neon schema and migration ledger without mutation: 29 public tables and 9 applied ledger rows.
- [x] Confirm backup branch exists and reports READY; no restore was attempted.
- [ ] Confirm Production `DATABASE_URL` target without reading or exposing its value.
- [ ] Identify operational migration runner/checksum policy; reconcile split SQL directories only through a reviewed plan.
- [ ] Perform restore drill on a separate disposable branch only after explicit approval and a written recovery plan.

## P2 — Render legacy infrastructure

- [x] Inventory 15 Render services tied to the repository.
- [x] Inspect latest deployments: 9 live, 6 build_failed.
- [x] Confirm `mghal-official` tracks main and latest deployment from `a3dcb74` is live.
- [x] Clean root legacy search index of private project records and stale profile result in the current release.
- [ ] Confirm DNS, inbound traffic, external API dependency, and rollback reliance for Render URLs.
- [ ] Obtain explicit owner approval before disabling auto-deploy, suspending, archiving, or deleting any legacy service. All 15 services remain unsuspended and auto-deploy enabled.
- [ ] Direct external content retrieval for Render URL was unavailable; verify the live mirror with an authorized browser if needed.

## P3 — Browser and human acceptance

- [ ] Review frontend console/network errors in an authenticated browser.
- [ ] Perform human visual review of gallery and certificate previews.
- [ ] Complete keyboard, screen-reader, mobile viewport, and Core Web Vitals acceptance.
- [ ] Review route analytics and server logs.

## Explicitly excluded

No Production DB migrations/writes, D1 recreation, new DB creation, secret retrieval/rotation, environment-variable changes, DNS changes, Render service configuration changes, resource suspension/deletion, PR #83 merge, or Phase 2 implementation without explicit owner approval. Search Console indexing actions remain manual because the connected integration is read-only.
