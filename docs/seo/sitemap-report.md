# Sitemap Report
- Audit date: 2026-12-03
- Files: public/sitemap.xml and root sitemap.xml
- Google property: `https://mghalaosimi-web.vercel.app/`

## Google processing
| Field | Value |
|---|---|
| Sitemap | `https://mghalaosimi-web.vercel.app/sitemap.xml` |
| Last submitted | 2026-11-20 |
| Last downloaded | 2026-11-29 |
| Pending | No |
| Errors / warnings | 0 / 0 |
| Submitted web URLs | 68 |
| Submitted image URLs | 25 |

Google's indexed:0 sitemap field is no longer a meaningful index count; use URL Inspection instead.

## Source audit
Sitemap contains 68 unique official-host URLs, bilingual pairs, 19 bilingual project pairs, legacy static routes, and image entries. It contains no .html locations. It incorrectly includes /profile and /en/profile. Homepage lastmod is 2026-11-19 although latest homepage identity metadata commit is 2026-11-27.

## Prepared correction
Remove both legacy profile URL blocks (68 to 66), keep legacy source HTML files, set root and English homepage lastmod to 2026-11-27, keep sitemap copies byte-identical, and test these conditions.

Change exists only on audit branch. Google has not fetched the proposed sitemap; no sitemap submission or indexing request was made.
