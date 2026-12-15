# Sitemap Report
- Audit date: 2026-12-15
- Source commit reviewed: `bc5a0e1a628c4a805c952b9a3c5f5919de6b1813`
- Files: `sitemap.xml`, `public/sitemap.xml`, `scripts/test-sitemap.test.mjs`, `scripts/test-seo-alternates.test.mjs`
- Production host: `https://mghalaosimi-web.vercel.app`

## Findings
- The two sitemap files were byte-identical and contained 95 unique URL locations before this change.
- The organization directory and both organization detail routes were absent from the sitemap, despite being live bilingual routes.
- Production fetches returned HTTP 200 for the Arabic and English directory and a representative Arabic/English organization detail route.
- `app/organizations/page.tsx` uses `localizedAlternates('/organizations', ...)`; detail metadata uses the same resolver with the organization slug. The shared resolver produces reciprocal Arabic/English canonicals and an Arabic x-default.
- The organization registry content was last committed on 2026-12-13 (`ec99e4d737c82afaf4ab8f08327cfecdbf35bc6f`). This is the evidence used for the directory and detail sitemap lastmod values; no deployment date was substituted.
- Existing lastmod dates for all other URLs were preserved. No legacy routes were deleted or re-canonicalized.

## Proposed correction
Add six locations: Arabic and English variants of the organization directory and the two organization detail pages. Each locale pair includes reciprocal hreflang entries and an Arabic x-default. Set those six lastmod values to `2026-12-13`, based on the verified content-registry commit. Preserve byte-identical sitemap copies and test uniqueness, valid calendar dates, route coverage, and canonical alternates.

## External systems
No Google Search Console settings, sitemap submission, or indexing requests were changed or made. Production verification covered HTTP status and server-rendered locale markup; Google recrawl/indexing is not asserted.

## Review status
This report describes the proposed branch change. CI and PR review are required before merge or production publication.
