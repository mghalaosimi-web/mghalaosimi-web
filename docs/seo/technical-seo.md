# Technical SEO Inventory
- Audit date: 2026-12-03
- Scope: homepage, middleware, Next routing, robots.txt, sitemap, representative URL inspections.

## Crawl controls
- robots.txt allows all agents and references official sitemap.
- Inspected homepage and primary routes are indexable and fetch successfully.
- Sitemap uses official host, clean paths, bilingual alternates, and image entries.
- Vercel redirects legacy .html routes to clean URLs.
- Homepage JSON-LD graph contains Person, ProfilePage, and WebSite entities.

## Canonical issue
Homepage is intended as the single profile URL. Legacy public/profile.html and public/en/profile.html declare self canonicals and ProfilePage structured data. Middleware and Next rewrites serve clean /profile and /en/profile; sitemap includes both; Google indexed both.

Audit branch adds 301 redirects and removes those URLs from sitemap. Source files are retained.

## Performance and accessibility
Package scripts include accessibility, design, image optimization, PWA, SEO, navigation, and API runtime tests. Search Console Core Web Vitals unavailable. Vercel runtime error aggregation found no clusters in the last seven days. No Lighthouse or field-performance score is claimed.

## Limits
Mobile Usability inspection commonly returns VERDICT_UNSPECIFIED; old report is retired. Complete orphan-page/backlink inventories unavailable. Full authenticated visual browser checks across every route and viewport remain outstanding.
