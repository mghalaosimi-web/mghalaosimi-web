# Bugs and Fixes Register
- Audit date: 2026-12-03

| ID | Priority | Finding | Evidence | Action | Status |
|---|---|---|---|---|---|
| SEO-001 | P1 | Legacy /profile and /en/profile independently indexable | GSC indexed with self canonicals; legacy source/routing found | 301 to localized home, remove sitemap entries, remove profile from normalizer, update generated nav, add tests | Root cause fixed; final quality CI and live smoke passed; PR #80 open, Production unchanged |
| SEO-002 | P2 | Homepage sitemap lastmod stale | Identity commit 2026-11-27; sitemap says 2026-11-19 | Set root and English lastmod to 2026-11-27 | Branch implementation; Preview sitemap verified; Production Google has not fetched it |
| SEO-003 | P2 | /labs unknown to Google | URL Inspection; sitemap lists route | Review crawlable links and reinspect | Open |
| OPS-001 | P2 | Vercel project reports live:false with READY deployment and alias | Project/deployment APIs | Clarify provider semantics | Open |
| OPS-002 | P2 | 21 open and 13 closed-unmerged PRs | GitHub PR API | Classify; no bulk actions | Open |
| DB-001 | P2 | Migration SQL split across two directories | Repository tree and Neon ledger | Identify authoritative runner and reconcile layout | Open |
| GOV-001 | P2 | Branch listing marks none protected; no rulesets returned; direct main protection query denied (403) | GitHub branches/rulesets API | Confirm protection settings through repository admin | Open |
| OPS-003 | P2 | 15 Render services for the portfolio remain provisioned, unsuspended, and auto-deploy enabled; sampled recent deploys failed | Render workspace/service/deploy APIs | Owner-approved suspension/archive after traffic, DNS, and dependency checks | Open |

No production or database changes were performed.
