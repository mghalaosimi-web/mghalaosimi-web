# M.GH.AL — Audit Delivery Report
- Date: 2026-12-03
- Baseline: main / b08744478ee05f6f829d3533bc19f8913c9f20ea
- Fix branch: fix/seo-consolidate-profile-route-2026-12-03
- Final branch head: `502b137851c8235c3e1523b683dc2111b9a9a55e8`
- Application-code head validated by CI: `ad708c092495808a4865bcbb4cf9ffaa19d7fabd`
- Subsequent PR commits only update audit documentation; no application code changed after the validated code head.
- PR: #80 (open, unmerged, mergeable)

## Delivery status
Initial connected-provider audit and scoped corrective change set. Not a final Production release. The correction is on a separate branch; CI passed and PR review/merge approval remain required.

## Original state
GitHub repository and Vercel project connected. Latest Production deployment READY and official alias attached. Main CI succeeded. Neon portfolio main branch READY with nine migration rows. Cloudflare has two Workers, no D1 databases, and one unrelated Pages project. Render has 15 provisioned portfolio services, all unsuspended with auto-deploy enabled; sampled latest deployments failed, and no Render Postgres database belongs to M.GH.AL. Search Console sitemap processing reports zero errors/warnings.

## Confirmed findings
- /profile and /en/profile remain separately indexable and self-canonicalized.
- Both legacy paths are listed in sitemap.
- Homepage sitemap lastmod trails latest identity metadata commit.
- /labs is listed in sitemap but unknown to Google.
- Vercel Production DATABASE_URL variable exists; value intentionally not read.
- Migration SQL split between backend directories.
- GitHub inventory: 80 PRs (21 open, 59 closed; 46 merged, 13 closed-unmerged), 87 branches, zero issues. No rulesets were returned; direct main branch protection query was denied (403), so protection status is not fully verified.

## Root cause: the CI sitemap normalizer automatically appended legacy static page URLs, including profile, and the project-page generator emitted navigation links to that route. The first CI run exposed this regression; the follow-up removes profile from the normalizer's legacy sitemap list and changes generated project navigation to the homepage.

Corrective changes prepared
301 redirects for legacy profile paths; middleware guard; removal of two sitemap entries; homepage lastmod correction; regression tests; engineering and operational documentation.

## Validation
Main CI run 46079746633 succeeded. Search Console confirms homepage and sampled primary routes indexed; Labs unknown; legacy profile indexed. Vercel error aggregation returned no clusters in preceding seven days. Final branch quality CI run 47155654246 passed all steps on commit `ad708c092495808a4865bcbb4cf9ffaa19d7fabd`; live smoke run 47155654118 passed. Application-code Preview `dpl_D4S6q3u4TFnY7RMyWCVcfHJwwU65` is READY. The final commit is documentation-only and its Preview deployment was still building at the final status check. Preview requests for all four legacy profile paths resolved to the correct localized homepage canonical. The tool follows same-origin redirects, so direct intermediate HTTP status is not asserted. No local lint/build executed in this connector-only pass.

## Safety
No PR merged. No Production deployment created/promoted. Fifteen legacy Render services remain provisioned and require owner-approved cleanup; none were changed. No Neon writes or migrations. No Cloudflare or Render resources created/deleted/modified. No secret values read.

## Conclusion
The Production API health and readiness endpoints both returned HTTP 200 with database connected; an unauthenticated admin-projects request returned HTTP 401. Security headers were present. The application is deployed and sampled primary pages are indexed. The principal confirmed SEO inconsistency is the separately indexed legacy profile route. The targeted fix passed CI and is ready for owner review. PR #80 remains open; explicit merge and Production deployment authorization are still required before it can affect Production.

See [pending tasks](operations/pending-tasks.md).
