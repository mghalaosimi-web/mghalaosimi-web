# Technical SEO Audit
- Audit date: 2026-12-03
- Search Console property: `https://mghalaosimi-web.vercel.app/`
- Scope: Search Console live URL inspections and Web Search performance, GitHub source, Vercel Preview and Production smoke.

## Current production findings
- Sitemap submitted 2026-11-20, last downloaded 2026-11-29; zero processing errors and warnings.
- Sitemap summary: 68 submitted web URLs and 25 image entries. Google’s `indexed` field is not populated meaningfully; do not treat its returned zero as the site's indexed count.
- Homepage, /projects, /credentials, /skills and /en are individually confirmed indexed in the 2026-12-03 inspection.
- /profile and /en/profile are still individually indexed with self-selected canonicals. This remains a Production issue until PR #80 is merged and deployed.
- /labs and /photos are unknown to Google; neither inspection indicates a fetch error or robots/noindex block.
- The homepage rich-results inspection returned PASS.
- Vercel Production API health/readiness returned HTTP 200 with database connected; unauthenticated admin endpoint returned HTTP 401 as expected.

## Organic performance
Finalized Web Search data, 2026-11-03 to 2026-11-30:
- 54 clicks, 117 impressions, 46.15% CTR, average position 2.91.
- Homepage: 50 clicks / 100 impressions; legacy /profile: 5 / 10.
- Mobile: 52 clicks / 95 impressions; desktop: 2 / 21; tablet: 0 / 1.
- Yemen: 53 clicks / 90 impressions.
- Google anonymized most rare queries; the two returned query rows are not exhaustive.
- Previous finalized comparison window returned no rows, so no period-over-period growth claim is made.

## Preview correction status
Branch `fix/seo-consolidate-profile-route-2026-12-03`, PR #80:
- Adds 301 redirects for `/profile`, `/profile.html`, `/en/profile`, and `/en/profile.html`.
- Removes both profile URLs from the sitemap and prevents the normalizer from reintroducing them.
- Changes generated project-page navigation to localized home.
- Updates root and English homepage sitemap lastmod to 2026-11-27.
- Preview sitemap returned 66 URLs with no legacy profile entries.
- CI quality run 47155654246 and Production live smoke run 47155654118 passed on application-code head `ad708c092495808a4865bcbb4cf9ffaa19d7fabd`. Later PR commits are documentation-only.
- PR #80 remains open and unmerged; Production still has the old indexed legacy routes.

## Limits
The connector does not expose the complete Page Indexing URL list/counts, Core Web Vitals, crawl stats, backlinks, security issues, or manual actions. URL Inspection only establishes the individual URLs inspected.

## Priority
1. Complete review and obtain explicit approval before merge/deployment.
2. After release, verify direct HTTP 301 status and Location headers, then reinspect both legacy profile URLs in Search Console.
3. Improve internal discovery for /labs and /photos.
4. Inspect project detail pages and broader English coverage.
