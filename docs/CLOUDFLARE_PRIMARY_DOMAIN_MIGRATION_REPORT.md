# M.GH.AL — Cloudflare Primary Domain Migration Report

- **Branch:** `seo/cloudflare-origin-migration-2026-12-30`
- **Primary Official Origin:** `https://mghalaosimi.pages.dev`
- **Legacy / Backup Origin:** `https://mghalaosimi-web.vercel.app` (Vercel Rollback Environment)
- **Date:** 2026-12-30

---

## 1. Executive Summary

This migration unifies all canonical URLs, sitemaps, `robots.txt`, Open Graph metadata, JSON-LD structured data, legacy static HTML pages, internal links, and API origin fallbacks onto **`https://mghalaosimi.pages.dev`** as the single official origin, while configuring single-hop **HTTP 301** edge redirects on `mghalaosimi-web.vercel.app` (`vercel.json` host-scoped) and preserving Vercel as an independent rollback environment.

---

## 2. Files Modified on `seo/cloudflare-origin-migration-2026-12-30`

### Core SEO, Metadata, Sitemap & Robots
- `lib/seo.ts` — Canonical origin set to `https://mghalaosimi.pages.dev`
- `lib/structured-data.ts` — JSON-LD `@id` and `url` properties set to `https://mghalaosimi.pages.dev`
- `app/public-sitemap.xml/route.ts` — Dynamic sitemap origin set to `https://mghalaosimi.pages.dev`
- `app/components/PublicDocument.tsx` — Canonical/OG origin updated; `<SpeedInsights />` gated on `process.env.VERCEL === '1'` so Cloudflare Pages does not emit failed `/_vercel/speed-insights/script.js` requests
- `app/opengraph-image.tsx` — Footer domain updated to `mghalaosimi.pages.dev`; removed `runtime='edge'` for OpenNext compatibility
- `app/credentials/CredentialDetailView.tsx` & `app/credentials/CredentialDetailClient.tsx` — Updated canonical/share URLs to `https://mghalaosimi.pages.dev/credentials/...`
- `app/projects/[slug]/ProjectDetailView.tsx` — Updated `siteUrl` to `https://mghalaosimi.pages.dev`
- `app/organizations/[slug]/OrganizationDetailView.tsx` — Updated official website link to `https://mghalaosimi.pages.dev`
- `app/photos/PhotosPageView.tsx` & `app/posts/PostDetailView.tsx` — Updated canonical origin
- `app/google677712d2f2c9457a.html/route.ts` — Serves Google Search Console verification file with `HTTP 200` (preventing Cloudflare Pages `.html` 308 redirect)
- `public/robots.txt` & `robots.txt` — Unified sitemap directives pointing to `https://mghalaosimi.pages.dev/sitemap.xml` and `https://mghalaosimi.pages.dev/public-sitemap.xml`
- `public/sitemap.xml` & `sitemap.xml` — All 154+ URLs updated to `https://mghalaosimi.pages.dev`

### Backend, Runtime, Assets & Legacy HTML
- `lib/mghal-api-runtime.mjs` — Internal runtime fetch URLs and default `ALLOWED_ORIGINS` updated to `https://mghalaosimi.pages.dev`
- `mghal-backend/api-handler.mjs` & `mghal-backend/admin-media.mjs` — Fallback `ALLOWED_ORIGINS` and `PUBLIC_SITE_URL` updated to `https://mghalaosimi.pages.dev`
- `cloudflare/admin-worker.mjs` — `DEFAULT_API_ORIGIN` updated to `https://mghalaosimi.pages.dev`
- `assets/site.js` — Global Person JSON-LD schema updated to `https://mghalaosimi.pages.dev`
- `public/assets/admin.js`, `public/assets/projects/catalog.json`, `public/mghal-contact.vcf` — Updated to `https://mghalaosimi.pages.dev`
- `113` legacy/static `.html` files in `/` and `public/` normalized via `scripts/normalize-legacy-html-links.mjs` (`1722` links, canonicals, hreflangs, JSON-LD updated)
- `vercel.json` — Added host-scoped (`host === "mghalaosimi-web.vercel.app"`) single-hop HTTP 301 redirect map to `https://mghalaosimi.pages.dev`

### Test & Build Scripts
- `scripts/normalize-legacy-html-links.mjs`
- `scripts/test-clean-urls.test.mjs`
- `scripts/test-sitemap.test.mjs`
- `scripts/test-seo-alternates.test.mjs`
- `scripts/test-structured-data.mjs`
- `scripts/test-education-page.mjs`
- `scripts/test-certificate-pages.mjs`
- `scripts/test-diaries.mjs`
- `scripts/test-live-production.mjs`
- `scripts/test-security-rbac-e2e.mjs`
- `scripts/build-admin-static.mjs`

---

## 3. Redirect Map (`Old URL → New Equivalent URL`, HTTP 301)

All rules in `vercel.json` are scoped with `"has": [{ "type": "host", "value": "mghalaosimi-web.vercel.app" }]` so Vercel preview/backup deployment URLs (`*.vercel.app`) remain directly reachable for rollback testing, while `mghalaosimi-web.vercel.app` performs a **single-hop 301** (preserving query parameters) without chains or loops:

| Old URL Pattern (`mghalaosimi-web.vercel.app`) | New Equivalent URL (`mghalaosimi.pages.dev`) | Status |
|---|---|---|
| `/` | `https://mghalaosimi.pages.dev/` | 301 |
| `/en` | `https://mghalaosimi.pages.dev/en` | 301 |
| `/index.html`, `/profile`, `/profile.html` | `https://mghalaosimi.pages.dev/` | 301 |
| `/en/index.html`, `/en/profile`, `/en/profile.html` | `https://mghalaosimi.pages.dev/en` | 301 |
| `/certificates`, `/certificates.html` | `https://mghalaosimi.pages.dev/credentials` | 301 |
| `/en/certificates`, `/en/certificates.html` | `https://mghalaosimi.pages.dev/en/credentials` | 301 |
| `/certificates/:slug` | `https://mghalaosimi.pages.dev/credentials/:slug` | 301 |
| `/en/certificates/:slug` | `https://mghalaosimi.pages.dev/en/credentials/:slug` | 301 |
| `/projects/al-manar-university-schedule-system`, `/projects/almanar-schedule-system`, `/projects/manar-schedule-system` | `https://mghalaosimi.pages.dev/projects/academicos` | 301 |
| `/en/projects/al-manar-university-schedule-system`, `/en/projects/almanar-schedule-system`, `/en/projects/manar-schedule-system` | `https://mghalaosimi.pages.dev/en/projects/academicos` | 301 |
| `/projects/abdulmalik-erp` (and `/en/...`) | `https://mghalaosimi.pages.dev/projects/fixtrack` (and `/en/...`) | 301 |
| `/projects/academic-os2` (and `/en/...`) | `https://mghalaosimi.pages.dev/projects/campusos` (and `/en/...`) | 301 |
| `/projects/ramzei-erp`, `/projects/cryptolab-x` (and `/en/...`) | `https://mghalaosimi.pages.dev/projects` (and `/en/...`) | 301 |
| `/projects/mghal-official-website` (and `/en/...`) | `https://mghalaosimi.pages.dev/` (and `/en`) | 301 |
| `/:path*/index.html` | `https://mghalaosimi.pages.dev/:path*` | 301 |
| `/:path.html` (excluding `google677712d2f2c9457a.html`) | `https://mghalaosimi.pages.dev/:path` | 301 |
| `/:path*` (all other pages, posts, PDFs, assets, query strings) | `https://mghalaosimi.pages.dev/:path*` | 301 |

---

## 4. Analytics & Measurement Status

- **Google Analytics 4 (GA4):** No GA4 `G-*` Measurement ID or `gtag.js` script is configured in the repository. No duplicate GA4 property was created.
- **First-Party Analytics (Neon PostgreSQL `analytics_events`):** Preserved across the domain switch using the same Neon PostgreSQL database (`visitor_start`, `page_view`, `project_view`, `article_view`, `certificate_view`, `contact_click`, `share`, `follow`, `reaction`, `comment_submitted`).
- **Vercel Speed Insights (`@vercel/speed-insights/next`):** Gated on `process.env.VERCEL === '1'` in `app/components/PublicDocument.tsx` so it only loads on Vercel and never causes 404 requests or duplicate beacons on Cloudflare Pages.
- **Historical Data Note:** Historical analytics data from before the migration remains in its original store/property and is not retroactively rewritten to the new hostname.

---

## 5. Google Search Console Checklist (Owner Action Required)

Because direct Google Search Console API/UI access requires the owner's authenticated Google account:
1. **Keep the old property** (`https://mghalaosimi-web.vercel.app/`) — do **not** delete it and do **not** use the URL Removal tool.
2. **Verify new property** (`https://mghalaosimi.pages.dev/`) using the already-live verification route `https://mghalaosimi.pages.dev/google677712d2f2c9457a.html` (`HTTP 200`).
3. **Submit Sitemaps** on the new property:
   - `https://mghalaosimi.pages.dev/sitemap.xml`
   - `https://mghalaosimi.pages.dev/public-sitemap.xml`
4. *(Optional)* Note: Google Search Console's "Change of Address" tool applies to custom domains and does not support `.vercel.app` / `.pages.dev` shared suffixes; 301 redirects + canonicals + sitemaps handle the signal transfer cleanly.

---

## 6. Pending Owner Approvals Before Production Cutover

Per strict safety rules, no Production deployment, Pull Request, or Vercel Alias change was triggered automatically:
1. Approve merging/deploying `seo/cloudflare-origin-migration-2026-12-30` to Cloudflare Pages (`mghalaosimi.pages.dev`).
2. Approve activating the 301 redirect deployment on Vercel (`mghalaosimi-web.vercel.app`) once Vercel Hobby quota/appeal allows or via a fresh edge-only redirect deploy (0 Fluid Active CPU).
