# Technical SEO Audit
- Audit date: 2026-12-03
- Search Console property: https://mghalaosimi-web.vercel.app/

## Current Production findings
- Sitemap submitted 2026-11-20, last downloaded 2026-11-29; zero processing errors and warnings.
- Sitemap summary: 68 submitted web URLs and 25 image entries. Google's indexed field is not meaningfully populated; do not treat zero as the site's indexed count.
- Homepage, /projects, /credentials, /skills and /en are individually confirmed indexed.
- /profile and /en/profile remain indexed with self-selected canonicals. This remains a Production issue until PR #80 is merged and deployed.
- /labs and /photos are unknown to Google; neither inspection indicates fetch failure or robots/noindex block.
- Homepage rich-results inspection returned PASS.
- Production API health/readiness returned HTTP 200 with database connected; unauthenticated admin endpoint returned HTTP 401 as expected.

## Organic performance
Finalized Web Search data, 2026-11-03 to 2026-11-30: 54 clicks, 117 impressions, 46.15% CTR, average position 2.91.
- Homepage: 50 clicks / 100 impressions; legacy /profile: 5 / 10.
- Mobile: 52 clicks / 95 impressions; desktop: 2 / 21; tablet: 0 / 1.
- Yemen: 53 clicks / 90 impressions.
- Google anonymized most rare queries. The two returned query rows are not exhaustive.
- Previous finalized comparison window returned no rows; no period-over-period growth claim is made.

## Preview correction status
Branch fix/seo-consolidate-profile-route-2026-12-03, PR #80:
- Adds 301 redirects for /profile, /profile.html, /en/profile, and /en/profile.html.
- Removes both profile URLs from the sitemap and prevents the normalizer from reintroducing them.
- Changes generated project-page navigation to localized home.
- Adds Photos to the shared primary navigation to improve internal discovery.
- Updates root and English homepage sitemap lastmod to 2026-11-27.
- Latest application-code commit c187adfa26182bdd468631ed3cd119a62bc2130d passed quality CI 47159920382 and live smoke 47159920505.
- Vercel Preview dpl_4uLFqKPMQ19UoyeKxKcNWbY9YbCt is READY. Preview homepage and /photos return HTTP 200; /photos canonical is correct; sitemap has 66 URLs, includes /photos and /labs, excludes /profile and /en/profile.
- PR #80 remains open and unmerged; Production still has the old indexed legacy routes.

## Limits
The connector does not expose complete Page Indexing URL counts, Core Web Vitals, crawl stats, backlinks, security issues, or manual actions.

## Priority
1. Complete review and obtain explicit approval before merge/deployment.
2. After release, verify direct HTTP 301 status and Location headers, then reinspect both legacy profile URLs.
3. Reinspect /labs and /photos after the new navigation is live.
4. Inspect project detail pages and broader English coverage.
