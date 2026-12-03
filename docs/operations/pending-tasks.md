# Pending Tasks
- Updated: 2026-12-03

## P1 — Profile consolidation
- [x] Fix the sitemap normalizer and generated project navigation so they no longer restore the legacy profile path.
- [x] Pass quality CI on final audit branch head (run 47155654246).
- [x] Pass live Production HTTP/SEO/security smoke (run 47155654118).
- [x] Confirm Vercel Preview READY and inspect all four legacy paths resolving to localized homepage canonicals.
- [x] Confirm sitemap source copies are identical and exclude both legacy profile URLs.
- [ ] Obtain owner review and explicit merge approval for PR #80.
- [ ] After authorized deployment, verify direct HTTP 301 responses on Production and inspect legacy URLs in Search Console.

## P2 — SEO
- [ ] Investigate internal discovery and crawl signals for /labs.
- [ ] Inspect representative English, project detail, and photo gallery URLs.
- [ ] Obtain Search Console Page Indexing report for sitewide totals.
- [ ] Recheck sitemap download after deployment.
- [ ] Run authenticated mobile/desktop browser and accessibility acceptance.

## P2 — GitHub governance
- [ ] Classify 21 open PRs as active, superseded, duplicate, or blocked.
- [ ] Review 13 closed-unmerged PRs before archival.
- [ ] Review branch protection: 87 branches listed, no rulesets returned, direct main protection query denied (403).
- [ ] Avoid wholesale merges of old recovery branches.

## P2 — Database and runtime
- [ ] Confirm Production DATABASE_URL target without exposing its value.
- [ ] Identify canonical migration runner and reconcile split directories.
- [ ] Verify backup branch recoverability without restoring it.
- [ ] Exercise production health/API endpoints with non-destructive requests.

## P2 — Render legacy infrastructure
- [ ] Review 15 provisioned M.GH.AL Render services; all are unsuspended with auto-deploy enabled.
- [ ] Confirm no DNS, inbound traffic, or required rollback dependency remains on the public Render URLs.
- [ ] Obtain explicit owner approval before suspending or archiving any service. No Render resource was modified in this audit.
- [ ] Confirm the separate mghal-digital-os service and Debwan Postgres are not part of the portfolio scope.

## P3 — Performance
- [ ] Obtain Lighthouse/lab measurements and field Core Web Vitals.
- [ ] Review frontend console/network errors in authenticated browser.
- [ ] Review route analytics and server logs.

## Explicitly excluded without separate approval
Production deployment/promotion, PR merge, Production migrations/data writes, D1 recreation, new database creation, resource deletion, secret retrieval/rotation, and environment-variable changes.
