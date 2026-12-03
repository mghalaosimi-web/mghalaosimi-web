# Operations Changelog

## 2026-12-03 — Connected-provider audit and SEO correction
- Inspected GitHub, Vercel, Neon, Cloudflare, Render, and Google Search Console using connected read-only integrations.
- Identified the sitemap normalizer and project-page generator as sources reintroducing legacy profile URLs.
- Prepared PR #80 with localized 301 redirects, sitemap cleanup, navigation correction, and regression tests.
- Quality CI 47155654246 and Production smoke 47155654118 passed on application-code head `ad708c092495808a4865bcbb4cf9ffaa19d7fabd`.
- Refreshed Search Console findings: 54 clicks, 117 impressions, 46.15% CTR, average position 2.91 for 2026-11-03 through 2026-11-30; /profile and /en/profile remain indexed in Production.
- Audited credential, skill, and image inventories: 26 credentials, 34 skills/practices, 12 gallery image files.
- Render inventory: 15 legacy services remain provisioned and auto-deploy enabled; no Render resource changed.
- No PR merge, Production deployment, DB write/migration, secret retrieval, or resource deletion.
