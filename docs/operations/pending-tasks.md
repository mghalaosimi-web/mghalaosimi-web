# Pending Tasks
- Updated: 2026-12-03

## P1 — Profile consolidation
- [x] Fix sitemap normalizer and generated project navigation so they no longer restore the legacy profile path.
- [x] Pass quality CI on latest application-code head (run 47159920382).
- [x] Pass live Production HTTP/SEO/security smoke (run 47159920505).
- [x] Confirm Preview sitemap has 66 URLs and excludes /profile and /en/profile.
- [x] Inspect Production Search Console: /profile and /en/profile remain indexed with self-canonicals.
- [ ] Obtain owner review and explicit merge authorization for PR #80.
- [ ] After authorized deployment, verify direct HTTP 301 responses and re-inspect legacy URLs in Search Console.

## P2 — SEO discovery and indexing
- [x] Refresh sitemap status: 68 submitted web URLs, 25 image entries, zero processing errors/warnings, last downloaded 2026-11-29.
- [x] Refresh finalized Search performance (2026-11-03 to 2026-11-30): 54 clicks, 117 impressions, 46.15% CTR, average position 2.91.
- [x] Inspect /, /profile, /en/profile, /labs, /photos, /credentials, /skills, /projects, and /en.
- [x] Add /photos to shared primary navigation and verify in Preview; /photos returns HTTP 200 with correct canonical and sitemap inclusion.
- [ ] After Production release, reinspect /labs and /photos and assess whether Google discovers/crawls them.
- [ ] Inspect representative project-detail URLs and additional English routes.
- [ ] Obtain full Page Indexing report from Search Console UI; connector does not expose complete report URL lists/counts.

## P2 — Credentials and media
- [x] Audit 26 native credential records: 14 Cisco, 6 Edraak, 1 OpenJS JSNAD, 5 EMC Shiraa.
- [x] Confirm 34 skills/practices across five domains and learning-interest disclosures.
- [x] Confirm all 12 gallery paths exist and bilingual alt text is present.
- [ ] Human visual review of gallery/certificate media for duplicates, crop quality, and unintended personal data.
- [ ] Verify issuer-side status for three Cisco records without individual Credly badge images/verification links.

## P2 — GitHub governance
- [ ] Classify 21 open PRs as active, superseded, duplicate, or blocked.
- [ ] Review 13 closed-unmerged PRs before archival.
- [ ] Confirm branch protection: 87 branches listed; no rulesets returned; direct main protection query denied (403).
- [ ] Avoid wholesale merges of old recovery branches.

## P2 — Database and runtime
- [ ] Confirm Production DATABASE_URL target without exposing its value.
- [ ] Identify canonical migration runner and reconcile split directories.
- [ ] Verify backup branch recoverability without restoring it.
- [ ] Exercise production health/API endpoints with non-destructive requests.

## P2 — Render legacy infrastructure
- [ ] Review 15 provisioned M.GH.AL Render services; all are unsuspended with auto-deploy enabled.
- [ ] Confirm no DNS, inbound traffic, or required rollback dependency remains on public Render URLs.
- [ ] Obtain explicit owner approval before suspending or archiving any service. No Render resource was modified.
- [ ] Confirm separate mghal-digital-os service and Debwan Postgres are not part of portfolio scope.

## P3 — Performance and browser acceptance
- [ ] Obtain Lighthouse/lab measurements and field Core Web Vitals.
- [ ] Review frontend console/network errors in authenticated browser.
- [ ] Review route analytics and server logs.

## Explicitly excluded without separate approval
Production deployment/promotion, PR merge, Production migrations/data writes, D1 recreation, new database creation, resource deletion, secret retrieval/rotation, and environment-variable changes.
