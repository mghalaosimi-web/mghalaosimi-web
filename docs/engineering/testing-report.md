# Testing Report
- Audit date: 2026-12-03
- Scope: GitHub Actions quality CI, Production smoke, Vercel Preview, Search Console inspection, repository audits, accessibility, and certificate-link integrity.

## Main baseline
- Main quality workflow: run 46079746633, commit b08744478ee05f6f829d3533bc19f8913c9f20ea, succeeded.

## Audit branch CI history
- Initial quality run 47152510115 failed at test:sitemap: normalize-legacy-html-links.mjs re-added /profile and /en/profile.
- Root cause fixed by removing profile from the normalizer's legacy sitemap list and changing generated project-page navigation to localized home.
- Follow-up quality run 47153129365 passed on commit 36b01438f3ff287f46f9c09d73aa673fef7315b3.
- Application-code head c187adfa26182bdd468631ed3cd119a62bc2130d added Photos to the shared primary navigation; quality run 47159920382 and live smoke run 47159920505 passed.
- Latest application-code head e6e062d1c5b4967160b0d4ca2e39cb3223a8edd0 integrates the confirmed accessibility/certificate fixes from PR #78; quality run 47161623151 and live smoke run 47161623161 both passed.
- The latest quality job completed all substantive steps, including lockfile checks, npm ci, production dependency audits, credential/certificate/profile/design/PWA audits, API runtime tests, security headers, structured data, project-page generation, SEO alternates, sitemap, clean URLs, navigation/search, backend install/audit/lint, TypeScript typecheck, and Next.js production build.

## Credential, image, skill, and accessibility audits
- npm run audit:credentials passed.
- npm run test:certificates passed.
- npm run audit:profile, audit:design, and audit:pwa passed.
- npm run test:accessibility passed inside npm run build.
- npm run test:project-navigation-accessibility passed inside npm run build.
- npm run test:image-optimization passed inside npm run build; output confirms local images optimized, remote credential images preserved, and responsive sizing retained.
- npm run test:contact-inbox, test:navigation, test:search, test:security-headers, test:structured-data, test:seo, test:sitemap, test:clean-urls, test:project-pages, test:engagement-hydration, and test:api-runtime all passed as part of the quality workflow.
- Repository inventory confirms all 12 gallery image paths referenced by app/photos/page.tsx exist.
- Native credentials route contains 26 records: 14 Cisco, 6 Edraak, 1 OpenJS JSNAD, and 5 EMC Shiraa workshops.
- The 11 raw certificate paths pinned to revision 99144d9ad3c56fc205df69df79af323dbc93519a all exist in that commit's Git tree; the stale f71427766ef253271121310e5069e7744e9faa52 references are absent.
- Skills directory has 34 technologies/practices across five domains; it distinguishes learning interests from project-practice labels.

## Live Production checks
- /api/health: HTTP 200, status ok, database connected.
- /api/ready: HTTP 200, ready, database connected.
- /api/admin/projects without credentials: HTTP 401 UNAUTHENTICATED.
- Security headers passed live smoke.
- Production has not received PR #80 changes.

## Vercel Preview checks
- Latest Preview deployment for application-code head e6e062d1c5b4967160b0d4ca2e39cb3223a8edd0: dpl_6NS8BcHHrbCHnUtt2wnirAB2xSKW, READY.
- Arabic /photos returned HTTP 200, correct canonical, RTL document direction, readable dark-theme colors, and 12 image elements with alt attributes.
- English /en/photos returned HTTP 200, correct /en/photos canonical and LTR direction.
- Both locales render the localized Search button label. Language-switch links from /en/photos preserve /photos as the locale-neutral destination.
- Preview homepage contains Photos in the primary navigation.
- Preview sitemap returned HTTP 200, 66 URL locations, contains /photos and /labs, excludes /profile and /en/profile, homepage lastmod 2026-11-27.
- All four legacy profile URL variants resolved to the correct localized homepage canonical in Preview. The fetch integration follows same-origin redirects and exposes final 200; intermediate status/Location were not directly captured. Automated configuration tests assert 301.
- Core Arabic routes /, /about, /skills, /projects, /labs, /research, /credentials, /contact, /photos and sampled English routes returned HTML; no 404 title was detected.

## Google Search Console
- Sitemap: 68 submitted web URLs, 25 image entries, zero processing errors/warnings, last downloaded 2026-11-29.
- Search performance 2026-11-03 to 2026-11-30: 54 clicks, 117 impressions, CTR 46.15%, average position 2.91.
- Homepage, /projects, /credentials, /skills and /en indexed; /profile and /en/profile still indexed with self canonicals.
- /labs and /photos are unknown to Google in Production; Preview changes do not alter this until release.

## Remaining validation
- After owner-authorized merge/deployment, verify direct HTTP 301 responses and re-inspect both legacy profile URLs.
- Reinspect /labs and /photos after the Preview navigation change reaches Production.
- Complete authenticated visual/device/browser acceptance and Core Web Vitals review.
- Obtain the complete Page Indexing report for sitewide totals; connector cannot expose the full report URL list.

No PR merge or Production deployment was performed.
