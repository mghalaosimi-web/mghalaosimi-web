# Code Audit
- Audit date: 2026-12-03
- Baseline: main at `b08744478ee05f6f829d3533bc19f8913c9f20ea`

## Confirmed
Next.js 15.5.29, React 19.1.2, TypeScript 5.8.3. Root scripts include lint, typecheck, comprehensive build, accessibility, SEO, sitemap, clean URL, image optimization, project page, API runtime, and contact inbox checks. App Router includes home, About, Contact, Credentials, Labs, Photos, Projects, Research, Skills, and API/language routes. Backend lives under mghal-backend/.

## Findings
1. Legacy profile slug is explicitly preserved by middleware and Next rewrites.
2. Public profile HTML declares self canonicals and ProfilePage structured data.
3. The sitemap normalizer re-added profile routes during CI, and the project-page generator emitted links to /profile.
4. Migration SQL is split between mghal-backend/migrations/ and mghal-backend/postgres/; ledger has nine applied IDs.
5. GitHub lists 87 branches with none marked protected; no repository rulesets were returned. Direct main branch protection inspection was denied (403), so branch protection cannot be conclusively determined. GitHub returned zero issues and 80 PRs (21 open).
6. Large PR/branch backlog requires ancestry-aware classification.

## Prepared change
Audit branch updates middleware, Vercel redirects, sitemap copies, normalizer, project-page generator, and regression tests to consolidate identity on homepage. It does not delete legacy HTML, alter APIs, modify database code, or change production environment. Final branch quality and live smoke workflows passed; Preview is READY. PR #80 remains open.

## Not verified
No local checkout/build was run through GitHub API; however, the exact code head passed the full GitHub Actions quality workflow and live smoke checks. Full authenticated visual browser, viewport, and route interaction acceptance remains outstanding.
