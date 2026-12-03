# Testing Report
- Audit date: 2026-12-03
- Scope: CI history and package test commands; no local checkout/build executed through GitHub API.

## Main baseline
Latest main workflow: M.GH.AL Next.js quality checks, run 46079746633, commit b08744478ee05f6f829d3533bc19f8913c9f20ea, branch main, completed successfully.

Root build runs profile audit, accessibility, project-navigation accessibility, credential/design audits, contact inbox, PWA, navigation/search, security headers, structured data, SEO alternates, sitemap, clean URLs, image optimization, project pages, engagement hydration, API runtime tests, and Next build.

## Proposed branch
Modified: middleware, vercel.json, both sitemap copies, public English homepage, sitemap normalizer, project-page generator, and five route/SEO/project-page tests. First PR CI run 47152510115 failed at test:sitemap because normalize-legacy-html-links.mjs re-added /profile and /en/profile. The independent live HTTP/SEO/security smoke test 47152510142 passed. Follow-up commit `36b01438f3ff287f46f9c09d73aa673fef7315b3` removes profile from the normalizer and project-page generator. Quality workflow run 47153129365 passed every step, including npm audit, SEO/Sitemap/Clean URL/Project Page tests, backend lint, TypeScript typecheck, and Next.js build. Live Production HTTP/SEO/security smoke run 47153129368 passed. Vercel Preview deployment `dpl_EieBiwBx6QYZwHbigvmn68dbvSmb` is READY for this commit.

## Required gates
1. GitHub Actions on exact PR head.
2. Pass clean URL, sitemap, and SEO alternate tests.
3. Pass lint, typecheck, full build, API runtime tests.
4. Verify 301 for /profile, /profile.html, /en/profile, /en/profile.html.
5. Verify locale and query preservation.
6. Verify sitemap copies match and contain 66 URLs.
7. Confirm no internal navigation or sitemap entry points to retired paths.

No PR merge or Production deployment authorized.
