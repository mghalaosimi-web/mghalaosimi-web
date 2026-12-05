# M.GH.AL SEO & Image Indexing Audit
**Date:** 2026-12-05  
**Repository:** `mghalaosimi-web/mghalaosimi-web`  
**Audited ref:** `main`  
**Report branch:** `audit/seo-indexing-images-2026-12-05`

## Scope and safety
- Read-only review of repository source and Google Search Console data.
- No production files changed; no deployment, database access, sitemap submission, or indexing request was performed.
- URL inspection covers a representative sample of 17 URLs, not all 68 submitted URLs.

## 1. Google Search Console snapshot

### Sitemap
- Sitemap: `https://mghalaosimi-web.vercel.app/sitemap.xml`
- Last submitted: 2026-11-20
- Last downloaded by Google: 2026-11-29
- Submitted web URLs: 68
- Submitted image entries: 25
- Processing errors: 0
- Processing warnings: 0

Note: the sitemap API's `indexed` field for these content rows is not a reliable index count; Google returns zero there. Use URL Inspection for page-level index verdicts and Search Analytics for search visibility.

### Representative URL Inspection (17 URLs)
- 14 returned **Submitted and indexed**.
- 2 returned **Discovered – currently not indexed**:
  - `/photos`
  - `/projects/abdulmalik-erp`
- 1 returned **Page with redirect**:
  - `/en/` redirects/canonicalizes to `/en`.

The 14 indexed sample URLs were: `/`, `/about`, `/projects`, `/skills`, `/research`, `/contact`, `/en`, `/en/about`, `/en/skills`, `/credentials`, `/profile`, `/education`, `/skills.html`, and `/contact.html`.

Important inconsistency: repository `middleware.ts` explicitly 301-redirects legacy `/profile` and `/en/profile` URLs to the homepage/English homepage, and sitemap tests assert these profile URLs are excluded. However, Google URL Inspection currently reports `/profile` as indexed with Google canonical `/profile` and a crawl on 2026-12-01. This may indicate deployed code/config differs from the audited `main` ref, a redirect is not being applied at the edge, or Google's stored result is stale. Verify the live HTTP status and response headers before changing code.

## 2. Search visibility (finalized data: 2026-11-01 through 2026-12-02)

### Web Search
- Clicks: 55
- Impressions: 126
- CTR: 43.65%
- Average position: 3.03

Top pages by impressions:
- Homepage: 106 impressions, 51 clicks, average position 1.89
- About: 14 impressions, 1 click, average position 3.93
- Profile: 10 impressions, 5 clicks, average position 2.60
- English homepage: 9 impressions, 1 click, average position 3.00
- Contact: 8 impressions, 1 click, average position 6.63

Visible query rows included `غالب العصيمي` (1 impression, position 10) and `fixtrack` (1 impression, position 76). Google withholds anonymized/rare queries, so these are not an exhaustive query list.

### Google Images
- Clicks: 4
- Impressions: 75
- CTR: 5.33%
- Average position: 33.91

Visible image-query rows included `mohamed ghaleb`, `mohammed ghaleb`, `waynah`, `غالب العصيمي`, `غالب محمد`, and `محمد غالب`. Search Analytics proves image-search visibility, but does not identify the individual image files that Google indexed.

## 3. Repository findings

### P1 — Verify legacy profile redirect in production
- Source: `middleware.ts` redirects `/profile`, `/profile/`, `/profile.html`, `/en/profile`, `/en/profile/`, and `/en/profile.html`.
- Source: `public/sitemap.xml` excludes standalone profile routes; `scripts/test-sitemap.test.mjs` asserts this.
- Source: `scripts/test-clean-urls.test.mjs` asserts permanent 301 profile redirects in `vercel.json`.
- Conflict: Google reports `/profile` indexed with itself as canonical.
- Action: inspect live response status/Location and deployed commit; do not blindly change canonical or redirects until the deployed behavior is confirmed.

### P1 — Photos page is discovered but not indexed
- Google inspection: `/photos` is discovered but not indexed; no crawl/fetch result is available in the inspection.
- Source: `app/photos/page.tsx` supplies localized title/description, reciprocal alternates, ImageGallery JSON-LD, descriptive bilingual alt text and server-rendered H1.
- Source: `scripts/test-seo-alternates.test.mjs` tests gallery metadata and crawlable footer discovery.
- Action: verify live page returns 200, is internally linked, renders meaningful initial HTML, and has a self-consistent canonical/hreflang pair. Then request indexing manually in Search Console if appropriate.

### P1 — Image sitemap does not match current gallery inventory
- `public/sitemap.xml` lists 12 gallery image URLs under both `/photos` and `/en/photos`, plus the primary homepage image: 25 image entries but only 13 unique image URLs.
- Current `app/photos/page.tsx` `photos` array contains 8 gallery items.
- Four sitemap gallery assets are not present in that current page array: `mghal-professional-poster-02.png`, `mghal-brand-visual-02.png`, `mghal-photo-2026-07-22.jpg`, and `mghal-photo-2026-07-28-a.jpg`.
- These may still be referenced elsewhere; repo-wide usage and live asset status must be checked before removal.
- Action: define the authoritative image inventory, verify each asset returns HTTP 200 with the expected content type, and avoid repeating identical image entries across locale-equivalent pages unless there is a deliberate reason.

### P1 — Project detail URL not indexed
- Google inspection: `/projects/abdulmalik-erp` is discovered but not indexed; inspection lists a referring URL on the legacy host `mghal.vercel.app`.
- Source tests assert generated bilingual project routes, metadata, JSON-LD, image alt attributes and sitemap inclusion.
- Action: inspect the deployed project route, internal links from the official host, canonical, rendered content and legacy-host redirects. Do not assume sitemap inclusion alone guarantees indexing.

### P2 — Legacy .html URLs remain indexed
- Google currently reports `/skills.html` and `/contact.html` as indexed with self canonicals.
- Repository tests expect permanent 301 redirects from legacy .html URLs to clean routes.
- Action: compare live redirect behavior and deployed commit; ensure internal links and canonical tags point only to clean URLs, and retain redirects for legacy URLs.

### Positive controls found
- `robots.txt` allows general crawling and disallows `/admin` and `/api`; it references the official sitemap.
- Sitemap tests assert unique clean URLs, bilingual reciprocal hreflang, 19 bilingual project pairs, photo routes, and exclusion of standalone profile routes.
- SEO tests cover clean canonical/hreflang paths and photo metadata.
- Image optimization test asserts local Next.js images remain optimized and gallery images use responsive sizing.
- The photo page emits ImageGallery structured data and descriptive bilingual image metadata.

## 4. Recommended remediation order
1. Confirm live HTTP status/Location for `/profile`, `/en/profile`, `/skills.html`, and `/contact.html`; compare deployed commit with audited `main`.
2. Verify live `/photos` and `/projects/abdulmalik-erp` response status, canonical, hreflang, initial HTML, internal links and asset loading.
3. Reconcile the 8 current gallery items with the 12 sitemap gallery image URLs; verify all image assets and references before editing.
4. Generate sitemap image entries from one authoritative inventory, with no stale or duplicated entries; preserve the 68-page URL inventory unless evidence supports changes.
5. Run existing tests: `npm run test:seo`, `npm run test:sitemap`, `npm run test:clean-urls`, `npm run test:image-optimization`, `npm run test:photos`, `npm run test:structured-data`, and `npm run test:project-pages`.
6. Re-run representative URL Inspection and Search Analytics after an approved deployment; indexing requests remain a manual Search Console action.

## 5. Explicitly not done
- No source-code fix has been applied.
- No production deployment or Vercel configuration change has been made.
- No request-indexing, sitemap resubmission, URL removal, or Search Console setting change has been made.
- No claim is made that all 68 pages or all individual images have been inspected.
