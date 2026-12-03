# Pending Tasks
- Updated: 2026-12-03

## P1 — Profile consolidation
- [ ] Wait for GitHub Actions on fix/seo-consolidate-profile-route-2026-12-03.
- [ ] Fix CI failures and rerun on final PR head.
- [ ] Review PR diff and verify all four legacy URL redirects.
- [ ] Confirm sitemap copies match and contain 66 URLs.
- [ ] Obtain owner review and merge approval.
- [ ] After authorized deployment, verify production redirects and inspect legacy URLs in Search Console.

## P2 — SEO
- [ ] Investigate internal discovery and crawl signals for /labs.
- [ ] Inspect representative English, project detail, and photo gallery URLs.
- [ ] Obtain Search Console Page Indexing report for sitewide totals.
- [ ] Recheck sitemap download after deployment.
- [ ] Run authenticated mobile/desktop browser and accessibility acceptance.

## P2 — GitHub governance
- [ ] Classify 20 open PRs as active, superseded, duplicate, or blocked.
- [ ] Review 13 closed-unmerged PRs before archival.
- [ ] Review branch rulesets; branch API marked none of 86 branches protected.
- [ ] Avoid wholesale merges of old recovery branches.

## P2 — Database and runtime
- [ ] Confirm Production DATABASE_URL target without exposing its value.
- [ ] Identify canonical migration runner and reconcile split directories.
- [ ] Verify backup branch recoverability without restoring it.
- [ ] Exercise production health/API endpoints with non-destructive requests.

## P3 — Performance
- [ ] Obtain Lighthouse/lab measurements and field Core Web Vitals.
- [ ] Review frontend console/network errors in authenticated browser.
- [ ] Review route analytics and server logs.

## Explicitly excluded without separate approval
Production deployment/promotion, PR merge, Production migrations/data writes, D1 recreation, new database creation, resource deletion, secret retrieval/rotation, and environment-variable changes.
