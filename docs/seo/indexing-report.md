# Google Search Console — Live Indexing Report
- Audit date: 2026-12-03
- Exact property: https://mghalaosimi-web.vercel.app/ (siteOwner)
- Search performance window: 2026-11-03 through 2026-11-30 (finalized)

## Sitemap status
- Sitemap submitted 2026-11-20; last downloaded 2026-11-29.
- Processing errors: 0; warnings: 0.
- Submitted content: 68 web URLs and 25 image entries.
- Google returns indexed: 0 in the sitemap summary, but the connector documentation says this field is no longer meaningfully populated. Do not interpret it as zero indexed URLs.

## Live Production URL inspections
| URL | Verdict | Coverage | Fetch | Robots | Google canonical | Last crawl |
|---|---|---|---|---|---|---|
| / | PASS | Submitted and indexed | Successful | Allowed | / | 2026-12-01 |
| /profile | PASS | Submitted and indexed | Successful | Allowed | /profile | 2026-12-01 |
| /en/profile | PASS | Submitted and indexed | Successful | Allowed | /en/profile | 2026-11-21 |
| /projects | PASS | Submitted and indexed | Successful | Allowed | /projects | 2026-11-20 |
| /credentials | PASS | Submitted and indexed | Successful | Allowed | /credentials | 2026-11-21 |
| /skills | PASS | Submitted and indexed | Successful | Allowed | /skills | 2026-11-21 |
| /labs | NEUTRAL | URL is unknown to Google | Not fetched | Unspecified | — | — |
| /photos | NEUTRAL | URL is unknown to Google | Not fetched | Unspecified | — | — |
| /en | PASS | Submitted and indexed | Successful | Allowed | /en | 2026-12-01 |

All indexed inspections returned INDEXING_ALLOWED; homepage rich-results inspection returned PASS. Unknown URLs are not evidence of 404, robots block, or noindex.

## Organic Search performance
Google Web Search, finalized data, 2026-11-03 to 2026-11-30:
- 54 clicks; 117 impressions; CTR 46.15%; average position 2.91.
- Homepage: 50 clicks / 100 impressions, CTR 50%, average position 1.87.
- Legacy /profile: 5 clicks / 10 impressions, CTR 50%, average position 2.60.
- /about: 1 click / 11 impressions; /contact: 1 / 7; /en/: 1 / 9.
- Mobile: 52 clicks / 95 impressions; desktop: 2 / 21; tablet: 0 / 1.
- Yemen: 53 clicks / 90 impressions; Saudi Arabia: 1 / 4.
- Google exposed only two query rows (fixtrack and غالب العصيمي); rare queries are anonymized, so this is not a complete query list.

## Preview discovery update
Application-code commit c187adfa26182bdd468631ed3cd119a62bc2130d adds Photos to the shared primary navigation in both locales. Its Vercel Preview is READY:
- Homepage returned HTTP 200 and rendered the Arabic Photos navigation link.
- Preview /photos returned HTTP 200, RTL HTML, canonical https://mghalaosimi-web.vercel.app/photos, and 12 image elements with alt text.
- Preview sitemap returned HTTP 200 with 66 URLs; /photos and /labs are present; /profile and /en/profile are absent.
- Preview does not affect Production until PR #80 is merged and deployed.

## Interpretation and next actions
- Homepage is indexed and receives nearly all clicks in this window.
- Duplicate identity remains live in Production: /profile and /en/profile are indexed with self-canonicals. PR #80 prepares 301 redirects and sitemap removal, but is unmerged.
- /labs and /photos are unknown to Google. Photos navigation is now present in Preview; reinspect after release.
- Previous finalized comparison window (2026-10-06 to 2026-11-02) returned no rows; no growth claim is made.
- After authorized release, inspect legacy profile URLs, /labs, /photos, representative project details, and English routes.
- Obtain the full Page Indexing report in Search Console UI; the connector does not expose its complete URL list.
