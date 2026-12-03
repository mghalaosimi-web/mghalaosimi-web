# Bugs and Fixes Register
- Audit date: 2026-12-03

| ID | Priority | Finding | Evidence | Action | Status |
|---|---|---|---|---|---|
| SEO-001 | P1 | Legacy /profile and /en/profile independently indexable | GSC indexed with self canonicals; legacy source/routing found | 301 to localized home, remove sitemap entries, remove profile from normalizer, update generated nav, add tests | Initial CI exposed a sitemap re-add regression; root cause fixed in follow-up commit, CI rerun pending |
| SEO-002 | P2 | Homepage sitemap lastmod stale | Identity commit 2026-11-27; sitemap says 2026-11-19 | Set root and English lastmod to 2026-11-27 | Branch implementation; not fetched by Google |
| SEO-003 | P2 | /labs unknown to Google | URL Inspection; sitemap lists route | Review crawlable links and reinspect | Open |
| OPS-001 | P2 | Vercel project reports live:false with READY deployment and alias | Project/deployment APIs | Clarify provider semantics | Open |
| OPS-002 | P2 | 20 open and 13 closed-unmerged PRs | GitHub PR API | Classify; no bulk actions | Open |
| DB-001 | P2 | Migration SQL split across two directories | Repository tree and Neon ledger | Identify authoritative runner and reconcile layout | Open |
| GOV-001 | P2 | No branch marked protected among 87 | GitHub branches API | Review rulesets and CI requirements | Open |
| OPS-003 | P2 | 15 Render services for the portfolio remain provisioned, unsuspended, and auto-deploy enabled; sampled recent deploys failed | Render workspace/service/deploy APIs | Owner-approved suspension/archive after traffic, DNS, and dependency checks | Open |

No production or database changes were performed.
