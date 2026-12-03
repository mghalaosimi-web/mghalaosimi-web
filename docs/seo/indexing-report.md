# Google Search Console — Post-release Indexing Report
- Audit date: 2026-12-03
- Exact property: `https://mghalaosimi-web.vercel.app/` (siteOwner)
- Production release: commit `cfd1175e272cefefbc5398f4a60833eb3496be60`
- Vercel Production deployment: `dpl_6bZW1MMvpsM4fciXG5ZAj9GoCVmk` — READY
- Search performance window: 2026-11-03 through 2026-11-30 (finalized data)

## Production release verification
- Official domain serves the new Production deployment.
- `/`, `/photos`, sitemap, robots.txt, `/api/health`, and `/api/ready` returned HTTP 200.
- `/profile` and `/profile.html` resolve to the Arabic homepage canonical.
- `/en/profile` and `/en/profile.html` resolve to the English homepage canonical.
- The HTTP fetch integration follows redirects and reports the final response (200); it did not expose the intermediate status/Location header. The branch's automated route tests assert 301 behavior.
- Production sitemap returns 66 URLs, includes `/photos` and `/labs`, and contains no `/profile` or `/en/profile` URL.
- `robots.txt` allows crawling and points to the official sitemap.

## Google Search Console status after release
The latest GSC data has **not yet caught up with the 2026-12-03 Production release**:
- Sitemap record: last submitted 2026-11-20; last downloaded 2026-11-29; 0 processing errors; 0 warnings.
- GSC still reports the old submitted sitemap totals: 68 web URLs and 25 image entries. This predates the current live sitemap (66 URLs).
- Google URL Inspection for `/` last crawled 2026-12-01.
- `/profile` remains reported as indexed with Google canonical `/profile`, last crawled 2026-12-01.
- `/en/profile` remains reported as indexed with Google canonical `/en/profile`, last crawled 2026-11-21.
- `/photos` and `/labs` remain “URL is unknown to Google”; their fetch/robots/indexing states are unspecified, not blocked or failed.
- A sample detail URL, `/projects/waynah`, also returned “URL is unknown to Google” on 2026-12-03. This is one inspected project URL, not a complete project-route inventory.
- `/en` remains indexed with its localized canonical; last crawl 2026-12-01T21:35:48Z.
- `/credentials`, `/skills`, and `/projects` remain indexed; last crawls are 2026-11-21, 2026-11-21, and 2026-11-20 respectively.
- The inspection of `/en/` reports “Page with redirect”; Google canonical is `/en`, which is the intended localized landing page.

These results are stale relative to the Production deployment. They do **not** mean Google has recrawled the redirects and rejected them. The connector is read-only and does not expose a Request Indexing or Submit Sitemap action; no claim is made that a manual indexing request was sent.

## Organic Search performance
Google Web Search, finalized 2026-11-03 to 2026-11-30:
- 54 clicks; 117 impressions; CTR 46.15%; average position 2.91.
- Homepage: 50 clicks / 100 impressions, CTR 50%, average position 1.87.
- Legacy `/profile`: 5 clicks / 10 impressions, CTR 50%, average position 2.60.
- Mobile: 52 clicks / 95 impressions; desktop: 2 / 21; tablet: 0 / 1.
- Yemen: 53 clicks / 90 impressions; Saudi Arabia: 1 / 4.
- Google exposed only two query rows; anonymized queries mean these are not exhaustive.

## Next actions
1. In Search Console UI, submit the current sitemap URL `https://mghalaosimi-web.vercel.app/sitemap.xml` again if the interface allows, then use URL Inspection → Request Indexing for the homepage, `/photos`, `/labs`, and a representative detail URL such as `/projects/waynah`, then inspect the legacy profile URLs after confirming Googlebot sees the new redirects.
2. Reinspect the four legacy paths after Google recrawls; expected final canonicals are `/` and `/en`.
3. Monitor sitemap Last read and URL Inspection crawl dates; do not report indexing completion until Google returns updated crawl data.
4. Obtain the full Page Indexing report from Search Console UI; the connected API does not expose the complete URL list or sitewide reason counts.
