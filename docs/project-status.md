# M.GH.AL — Project Status

- Audit date: 2026-12-03
- Current main / Production code commit: `a3dcb74efff66e9157b356d3aebf14955a23428d`
- Repository: https://github.com/mghalaosimi-web/mghalaosimi-web
- Official site: https://mghalaosimi-web.vercel.app/

## Executive status

GitHub inventory after PR #84: 93 branches, 21 open PRs, 63 closed PRs (50 merged, 13 closed without merge).

The current application release is deployed to Vercel Production and READY. Deployment `dpl_E7hYwTkLbztERrW6c6ahxamhEwkh` has the official alias attached and no alias error. Main quality workflow run `47172734094` succeeded.

The homepage is the single official profile. Legacy Arabic and English profile URLs resolve to localized home. Search indexes no longer advertise a separate profile result; private Humanity System and M.GH.AL ESDP records were removed from the root legacy search index. The PWA cache is `mghal-pwa-v7`.

## Provider state

| Area | Current state | Evidence |
|---|---|---|
| GitHub | PR #80, #81, #82, #84 merged; PR #83 remains open | Current PR inventory |
| Main CI | Success on current commit | Run 47172734094 |
| Vercel | Production READY, official alias attached | `dpl_E7hYwTkLbztERrW6c6ahxamhEwkh` |
| Live routes | Homepage, photos, sitemap, robots, readiness return HTTP 200 | Vercel live fetch |
| Sitemap | 66 URLs; no legacy profile URLs; /photos and /labs included | Production sitemap |
| Search index | 25 public records; no profile result/private marker | Production asset |
| Service worker | `mghal-pwa-v7` | Production `/sw.js` |
| Neon | 29 public tables; 9 applied migration ledger rows; backup branch READY | Read-only SQL and Neon branch inspection |
| Render | 15 services; 9 latest deployments live and 6 failed; main static mirror live | Render deployment inventory |

## Search Console

- Sitemap last downloaded 2026-11-29, before the current release.
- `/profile` and `/en/profile` remain indexed with old self-canonicals because Google last crawled them before the redirects.
- `/photos`, `/labs`, and inspected `/projects/waynah` are unknown to Google; no robots/fetch failure was reported.
- Search Console connector is read-only. Sitemap resubmission and Request Indexing require Search Console UI.
- Finalized performance 2026-11-03 to 2026-11-30: 54 clicks, 117 impressions, CTR 46.15%, average position 2.91.

## Phase 1 and approval gate

PR #83 adds a mobile-only navigation shell, theme switch, and history-aware back control. Its Next.js quality workflow passed, but its Preview deployment remains queued. The current Upgrade Plan V2 document explicitly requires owner approval before broader implementation; PR #83's claimed shared-layout approval has not been independently established. A potential back-navigation loop and label/accessibility gaps need resolution before merge.

## Outstanding work

1. Submit the current sitemap and request indexing in Search Console UI; monitor Google recrawl and canonical consolidation.
2. Resolve PR #83's approval gate and code-review findings.
3. Identify the authoritative Neon migration runner/checksum policy; confirm Production database target without exposing its value.
4. Verify Render DNS, traffic, API dependency, and rollback reliance before requesting approval to retire legacy services.
5. Complete visual gallery/certificate review and issuer verification for three Cisco records.
6. Complete authenticated browser/mobile acceptance and Core Web Vitals review.

No Production database writes/migrations, secret retrieval, environment-variable changes, DNS changes, Render service configuration changes, or resource deletion occurred.
