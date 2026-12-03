# Operations Changelog

## 2026-12-03 — Connected-provider audit and SEO correction
- Inspected GitHub, Vercel, Neon, Cloudflare, Render, and Google Search Console using connected read-only integrations.
- Identified the sitemap normalizer and project-page generator as sources reintroducing legacy profile URLs.
- Prepared PR #80 with localized 301 redirects, sitemap cleanup, generated navigation correction, and regression tests.
- Added Photos to the shared primary navigation; Preview Arabic/English gallery routes return HTTP 200 with correct canonicals, and Preview sitemap includes /photos while excluding retired profile URLs.
- Integrated confirmed accessibility and credential-asset fixes from PR #78: locale-neutral language-switch return path, consistent search accessible name, dark-shell contrast, Cisco role semantics, and corrected 11 stale raw certificate asset references.
- Latest quality CI 47161623151 and Production smoke 47161623161 passed on application-code head e6e062d1c5b4967160b0d4ca2e39cb3223a8edd0.
- Latest quality build logs confirm accessibility, project-navigation accessibility, image optimization, and other configured regression scripts passed.
- Refreshed Search Console findings: 54 clicks, 117 impressions, 46.15% CTR, average position 2.91 for 2026-11-03 through 2026-11-30; /profile and /en/profile remain indexed in Production.
- Audited credential, skill, and image inventories: 26 credentials, 34 skills/practices, 12 gallery image files.
- Render inventory: 15 legacy services remain provisioned and auto-deploy enabled; no Render resource changed.
- No PR merge, Production deployment, DB write/migration, secret retrieval, or resource deletion.
