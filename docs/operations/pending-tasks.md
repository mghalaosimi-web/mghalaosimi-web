# Pending Tasks
- Updated: 2026-12-03
- Production release: `cfd1175e272cefefbc5398f4a60833eb3496be60` (Vercel READY)

## P1 — Google recrawl and profile consolidation
- [x] Merge approved SEO and navigation correction (PR #80).
- [x] Verify Production deployment READY and official alias.
- [x] Verify 66-URL Production sitemap excludes /profile and /en/profile, and includes /photos and /labs.
- [x] Verify root, photos, sitemap, robots, health and readiness endpoints return HTTP 200.
- [x] Verify all four legacy profile paths resolve to the correct localized homepage canonical.
- [ ] Submit current sitemap again in Search Console UI if needed.
- [ ] Request indexing for homepage, /photos, /labs, and legacy profile URLs through Search Console UI.
- [ ] Reinspect after Google recrawls; confirm Google-selected canonical is / or /en.
- [ ] Monitor sitemap Last read; GSC still reports last download 2026-11-29, before this release.

## P2 — SEO discovery
- [x] Add /photos to shared primary navigation.
- [x] Verify /photos and /labs appear in the current sitemap.
- [ ] Monitor /photos and /labs discovery; GSC still reports both unknown as of the latest pre-release crawl snapshot.
- [ ] Inspect representative project-detail URLs and additional English routes.
- [ ] Obtain full Page Indexing report from Search Console UI; connected API does not expose complete URL list/counts.
- [ ] Obtain Core Web Vitals and field/lab performance measurements.

## P2 — Credentials and media
- [x] Audit 26 native credential records: 14 Cisco, 6 Edraak, 1 OpenJS JSNAD, 5 EMC Shiraa.
- [x] Confirm 34 skills/practices across five domains and learning-interest disclosures.
- [x] Confirm all 12 gallery paths exist and bilingual alt text is present.
- [ ] Human visual review of gallery/certificate media for duplicates, crop quality, and unintended personal data.
- [ ] Verify issuer-side status for three Cisco records without individual Credly badge images/verification links.

## P2 — GitHub governance
- [ ] Classify open PRs as active, superseded, duplicate, or blocked.
- [ ] Review closed-unmerged PRs before archival.
- [ ] Confirm branch protection; direct main protection query previously denied (403).
- [ ] Avoid wholesale merges of old recovery branches.

## P2 — Database and runtime
- [ ] Confirm Production DATABASE_URL target without exposing its value.
- [ ] Identify canonical migration runner and reconcile split directories.
- [ ] Verify backup branch recoverability without restoring it.
- [ ] Continue non-destructive production API/runtime checks.

## P2 — Render legacy infrastructure
- [ ] Confirm no DNS, inbound traffic, or required rollback dependency remains on public Render URLs.
- [ ] Obtain explicit owner approval before suspending or archiving any legacy service. No Render resource was modified.
- [ ] Confirm separate mghal-digital-os service and Debwan Postgres are not part of portfolio scope.

## P3 — Performance and browser acceptance
- [ ] Review frontend console/network errors in authenticated browser.
- [ ] Perform human visual review of gallery and credential previews.
- [ ] Review route analytics and server logs.

## Explicitly excluded
No Production DB migrations/writes, D1 recreation, new database creation, resource deletion, secret retrieval/rotation, or environment-variable changes without separate approval.
