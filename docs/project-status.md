# M.GH.AL — Project Status
- Audit date: 2026-12-03
- Baseline: main at `b08744478ee05f6f829d3533bc19f8913c9f20ea`
- Repository: https://github.com/mghalaosimi-web/mghalaosimi-web
- Official site: https://mghalaosimi-web.vercel.app/

## Executive status
The site is deployed on Vercel; its official domain is an alias of a READY production deployment. The latest main-branch GitHub Actions quality workflow succeeded. Search Console confirms the homepage and sampled primary content routes are crawlable and indexed. The submitted sitemap is processed with zero reported errors or warnings.

A live legacy identity route was found: `/profile` and `/en/profile` remain in public HTML, middleware, rewrite rules, and sitemap. Search Console reports both as indexed with self canonicals. This conflicts with the product rule that the homepage is the one official profile. A scoped fix is implemented on branch `fix/seo-consolidate-profile-route-2026-12-03`; it is not merged or deployed to Production. Vercel Preview is READY.

## Provider state
| Area | Observed state | Evidence |
|---|---|---|
| GitHub | Connected; public repository; default branch main | Repository API |
| Branches | 87 listed; none marked protected by branch listing; rulesets empty; direct main protection query denied (403) | Branch/rulesets APIs |
| Issues | 0 open or closed issues returned | GitHub Issues API |
| Pull requests | 80 total: 21 open, 59 closed; 46 merged, 13 closed unmerged | Pull request API |
| Main CI | Latest workflow run succeeded | Run 46079746633 |
| Vercel | Latest production deployment READY; official alias attached | Project/deployment APIs |
| Runtime errors | No clusters in preceding 7 days | Vercel runtime errors |
| Neon | mghal-portfolio-db, PostgreSQL 17, main ready | Neon APIs |
| Migrations | Nine ledger rows on main | Read-only query |
| Cloudflare | Two Workers; no D1 databases; Pages project edunivora | Cloudflare inventory |
| Render | 15 M.GH.AL repository services provisioned, all unsuspended with auto-deploy enabled; sampled latest builds failed | Render service/deploy inventory |
| Production API | `/api/health` and `/api/ready` return 200/database connected; unauthenticated admin projects returns 401 | Vercel live HTTP checks |
| Search Console | Connected property, siteOwner permission | GSC property listing |

## Priority findings
1. Retire duplicate /profile identity routes and remove them from sitemap.
2. Update homepage sitemap lastmod to 2026-11-27, matching latest identity metadata commit.
3. Investigate why /labs, listed in sitemap, remains unknown to Google.
4. Reconcile 21 open PRs and 13 closed-unmerged PRs; do not bulk-close or merge.
5. Confirm Production DATABASE_URL target without exposing its value. The variable exists, but its value was not read.
6. Reconcile migration file placement and document the authoritative runner.
7. Review and retire stale Render services only after explicit owner approval and traffic/dependency checks.

## Validation
The final branch quality workflow passed on commit `ad708c092495808a4865bcbb4cf9ffaa19d7fabd` (run 47155654246); live HTTP/SEO/security smoke passed (run 47155654118). Preview deployment `dpl_D4S6q3u4TFnY7RMyWCVcfHJwwU65` is READY. No Production deployment, PR merge, database migration, data deletion, secret read, or Cloudflare mutation was performed.

See [pending tasks](operations/pending-tasks.md) and [final report](final-report.md).
