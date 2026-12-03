# Google Search Console — Live Indexing Report
- Audit date: 2026-12-03
- Exact property: `https://mghalaosimi-web.vercel.app/` (siteOwner)
- Data source: connected Google Search Console integration; read-only checks
- Search performance window: 2026-11-03 through 2026-11-30 (finalized through 2026-11-30)

## Sitemap status
- Sitemap: `https://mghalaosimi-web.vercel.app/sitemap.xml`
- Submitted: 2026-11-20
- Last downloaded by Google: 2026-11-29
- Processing errors: 0
- Processing warnings: 0
- Submitted content: 68 web URLs and 25 image entries.
- Google currently returns `indexed: 0` in the sitemap content summary; the connector documentation notes Google no longer populates this field meaningfully. Do not interpret it as zero indexed URLs. Use URL Inspection for individual index verdicts.

## Live URL inspections
| URL | Verdict | Google coverage | Fetch | Robots | Google canonical | Last crawl |
|---|---|---|---|---|---|---|
| / | PASS | Submitted and indexed | Successful | Allowed | / | 2026-12-01 |
| /profile | PASS | Submitted and indexed | Successful | Allowed | /profile | 2026-12-01 |
| /en/profile | PASS | Submitted and indexed | Successful | Allowed | /en/profile | 2026-11-21 |
| /about | Not reinspected in this pass | Historical report: indexed | — | — | — | — |
| /projects | PASS | Submitted and indexed | Successful | Allowed | /projects | 2026-11-20 |
| /credentials | PASS | Submitted and indexed | Successful | Allowed | /credentials | 2026-11-21 |
| /skills | PASS | Submitted and indexed | Successful | Allowed | /skills | 2026-11-21 |
| /labs | NEUTRAL | URL is unknown to Google | Not fetched | Unspecified | — | — |
| /photos | NEUTRAL | URL is unknown to Google | Not fetched | Unspecified | — | — |
| /en | PASS | Submitted and indexed | Successful | Allowed | /en | 2026-12-01 |

All indexed inspections returned `INDEXING_ALLOWED`; the homepage rich-results inspection returned PASS. Unknown URLs are not evidence of a 404, robots block, or noindex directive.

## Organic Search performance
Google Web Search, finalized data, 2026-11-03 to 2026-11-30:
- 54 clicks
- 117 impressions
- CTR: 46.15%
- Average position: 2.91

Top landing pages:
- Homepage: 50 clicks / 100 impressions, CTR 50%, average position 1.87.
- Legacy /profile: 5 clicks / 10 impressions, CTR 50%, average position 2.60.
- /about: 1 click / 11 impressions.
- /contact: 1 click / 7 impressions.
- /en/: 1 click / 9 impressions.

Devices:
- Mobile: 52 clicks / 95 impressions.
- Desktop: 2 clicks / 21 impressions.
- Tablet: 0 clicks / 1 impression.

Countries:
- Yemen: 53 clicks / 90 impressions.
- Saudi Arabia: 1 click / 4 impressions.
- Remaining returned countries had impressions but no clicks in this window.

Google exposed only two query rows (`fixtrack` and `غالب العصيمي`); rare queries are anonymized, so this is not a complete query list and must not be summed to infer total traffic.

## Interpretation
1. The official homepage is indexed and is receiving nearly all clicks in this window.
2. The duplicate identity issue remains live in Production: both `/profile` and `/en/profile` are indexed and Google selected each URL as its own canonical. PR #80 prepares 301 redirects and sitemap removal, but it is still unmerged; these changes have not affected Production.
3. `/labs` and `/photos` are currently unknown to Google. This is a discovery/indexing opportunity, not a confirmed fetch failure.
4. The sitemap is processed without errors or warnings. Its submitted URL counts do not establish how many pages are indexed.

## Period comparison limitation
The attempted previous finalized window (2026-10-06 to 2026-11-02) returned no analytics rows. Therefore no reliable percentage increase/decrease is asserted from this connector result.

## Next actions
- Keep PR #80 unmerged until owner review and explicit merge authorization.
- After authorized release, inspect `/profile` and `/en/profile` again; confirm Google canonical consolidates to localized home.
- Improve crawl discovery to `/labs` and `/photos` through relevant internal links, then reinspect.
- Inspect representative project-detail URLs and additional English pages.
- Obtain the full Page Indexing report in Search Console UI for sitewide reason counts; this connector does not expose its full URL list.
