# Google Indexing Report
- Audit date: 2026-12-03
- Property: `https://mghalaosimi-web.vercel.app/`

## Representative URL inspections
| URL | Verdict | Coverage | Fetch | Robots | Last crawl |
|---|---|---|---|---|---|
| / | PASS | Submitted and indexed | Successful | Allowed | 2026-12-01 |
| /profile | PASS | Submitted and indexed | Successful | Allowed | 2026-12-01 |
| /about | PASS | Submitted and indexed | Successful | Allowed | 2026-11-20 |
| /projects | PASS | Submitted and indexed | Successful | Allowed | 2026-11-20 |
| /credentials | PASS | Submitted and indexed | Successful | Allowed | 2026-11-21 |
| /skills | PASS | Submitted and indexed | Successful | Allowed | 2026-11-21 |
| /research | PASS | Submitted and indexed | Successful | Allowed | 2026-11-21 |
| /labs | NEUTRAL | URL is unknown to Google | Not fetched | Unspecified | — |
| /en/ | PASS | Page with redirect | Successful | Allowed | 2026-12-01 |

This is a sample, not the site's total indexed-page count. The connector did not provide a complete Page Indexing report. Do not extrapolate the sample to all submitted URLs.

## Performance
Finalized Web Search data 2026-11-05 to 2026-11-30: 54 clicks, 117 impressions, 46.15% CTR, average position 2.91. Homepage produced 50 clicks / 100 impressions; legacy /profile produced 5 / 10.

## Interpretation
Homepage and sampled primary routes are indexed. Legacy profile is independently indexed with its own canonical, creating a duplicate identity endpoint. Labs is in sitemap but unknown to Google; this is not evidence of fetch error, noindex, or robots block.

## Remaining
After authorized deployment, reinspect /profile and /en/profile, investigate /labs, inspect representative English/project/photo URLs, and obtain the Page Indexing report directly for sitewide totals.
