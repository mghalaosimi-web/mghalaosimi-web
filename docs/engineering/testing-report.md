# Testing Report
- Audit date: 2026-12-03
- Scope: CI history, package test commands, production API smoke, and Vercel Preview route checks.

## Main baseline
Latest main workflow: M.GH.AL Next.js quality checks, run 46079746633, commit b08744478ee05f6f829d3533bc19f8913c9f20ea, branch main, completed successfully.

## Audit branch CI history
- Initial quality run 47152510115 failed at test:sitemap because normalize-legacy-html-links.mjs re-added /profile and /en/profile.
- Root cause fixed by removing profile from the normalizer's legacy sitemap list and changing the project-page generator navigation to the localized homepage.
- Follow-up quality run 47153129365 passed on commit 36b01438f3ff287f46f9c09d73aa673fef7315b3.
- Application-code head `ad708c092495808a4865bcbb4cf9ffaa19d7fabd` passed quality run 47155654246; live smoke run 47155654118 also passed. Subsequent PR-head commits only update audit documentation; no application code changed after the tested application-code head.
- Latest Vercel Preview deployment `dpl_D4S6q3u4TFnY7RMyWCVcfHJwwU65` is READY.

## Final quality workflow
All steps passed, including lockfile checks, npm ci, production dependency audit, credential audit, certificate/profile/design/PWA audits, API runtime tests, security-header and structured-data tests, project-page generation, legacy URL normalization, SEO alternates, sitemap, clean URLs, project pages, navigation/search, backend install/audit/lint, TypeScript typecheck, and Next.js build.

## Live checks
- Production `/api/health`: HTTP 200, status ok, database connected.
- Production `/api/ready`: HTTP 200, ready, database connected.
- Production `/api/admin/projects` without credentials: HTTP 401 UNAUTHENTICATED.
- Preview sitemap: HTTP 200, 66 URL locations, no /profile or /en/profile, root and /en lastmod 2026-11-27.
- Preview /profile and /profile.html resolve to homepage canonical; English variants resolve to /en canonical. The Vercel fetch tool follows same-origin redirects and exposes the final 200 response, not the intermediate redirect status. Vercel config and automated tests assert 301.
- Core Arabic routes /, /about, /skills, /projects, /labs, /research, /credentials, /contact, /photos and sampled English routes returned HTML with page titles and H1s; no 404 title was detected.

## Remaining validation
- After authorized merge/deployment, inspect the direct HTTP 301 status and Location headers on Production.
- Reinspect legacy URLs and the updated sitemap in Google Search Console.
- Complete authenticated visual/device/browser acceptance and Core Web Vitals review; those are not covered by these CI runs.

No PR merge or Production deployment is authorized by this report.
