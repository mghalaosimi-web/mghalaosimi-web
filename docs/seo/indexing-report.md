# Google Search Console — Post-release Indexing Report

- Audit date: 2026-12-03
- Property: `https://mghalaosimi-web.vercel.app/` (siteOwner)
- Current Production commit: `a3dcb74efff66e9157b356d3aebf14955a23428d`
- Vercel Production deployment: `dpl_E7hYwTkLbztERrW6c6ahxamhEwkh` — READY
- Finalized search performance window: 2026-11-03 through 2026-11-30

## Current Production verification

- Official domain serves the READY deployment.
- `/`, `/photos`, `/sitemap.xml`, `/robots.txt`, `/api/ready`, `/assets/search-index.json`, and `/sw.js` returned HTTP 200.
- `/api/ready`: `status: ready`, `database: connected`.
- Sitemap has exactly 66 URL locations, includes `/photos` and `/labs`, and excludes exact legacy profile paths `/profile`, `/profile.html`, `/en/profile`, `/en/profile.html`.
- Public search index has 25 records and no legacy profile result/private marker. Service worker cache version is `mghal-pwa-v7`.
- Redirect-following fetch returns localized homepage content for `/profile` and `/en/profile`; intermediate redirect headers were not exposed. Automated route tests assert permanent redirects.

## Sitemap status in Google

- Submitted URL: `https://mghalaosimi-web.vercel.app/sitemap.xml`
- Last submitted: 2026-11-20T16:04:22.911Z
- Last downloaded: 2026-11-29T13:20:55.451Z — before current release
- Google reports 68 submitted web URLs and 25 image entries, zero errors, zero warnings.
- Current live sitemap contains 66 URLs; Google has not downloaded this version yet.

## URL inspection results

| URL | Google status | Last crawl | Canonical / note |
|---|---|---|---|
| `/` | Submitted and indexed | 2026-12-01 11:22:15Z | Google canonical is homepage |
| `/profile` | Submitted and indexed | 2026-12-01 23:10:00Z | Old self-canonical; crawl predates redirect release |
| `/en/profile` | Submitted and indexed | 2026-11-21 01:15:09Z | Old self-canonical; crawl predates redirect release |
| `/en` | Indexed | 2026-12-01 21:35:48Z | Localized canonical |
| `/photos` | URL unknown to Google | — | No fetch/robots verdict |
| `/labs` | URL unknown to Google | — | No fetch/robots verdict |
| `/projects/waynah` | URL unknown to Google | — | Sample detail URL only; no fetch/robots verdict |

“Unknown to Google” is not a robots block or fetch failure; inspection returns unspecified states because Google has not inspected those URLs.

## Search performance

Finalized data for 2026-11-03 through 2026-11-30:
- Clicks: 54
- Impressions: 117
- CTR: 46.15%
- Average position: 2.91

Homepage accounted for 50 clicks and 100 impressions (50% CTR, average position 1.87). Mobile accounted for 52 clicks and 95 impressions. Yemen accounted for 53 clicks and 90 impressions. Query rows are incomplete because anonymized queries are omitted.

## Required manual Search Console actions

The connected Search Console integration is read-only. No indexing action has been performed.

1. Submit `https://mghalaosimi-web.vercel.app/sitemap.xml` in the Search Console UI.
2. Request indexing for `/`, `/photos`, `/labs`, and a representative project detail URL such as `/projects/waynah`.
3. Reinspect `/profile` and `/en/profile` after Google recrawls; confirm Google-selected canonical becomes `/` or `/en`.
4. Monitor sitemap Last read and URL Indexing reports after Googlebot processes the new sitemap.

Do not claim reindexing or canonical consolidation until Search Console reports new post-release crawl data.
