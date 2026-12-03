# Code Audit

- Audit date: 2026-12-03
- Repository: `mghalaosimi-web/mghalaosimi-web`
- Current main HEAD: `a3dcb74efff66e9157b356d3aebf14955a23428d`
- Current Production application-code release: `a3dcb74efff66e9157b356d3aebf14955a23428d`
- Stack: Next.js 15.5.29, React 19.1.2, TypeScript 5.8.3, PostgreSQL driver `pg`.

## Application and release

The App Router includes homepage, About, Contact, Credentials, Labs, Photos, Projects, Research, Skills, and API/language routes. Homepage is the canonical public identity page; no separate profile page is intended. Legacy profile paths redirect to localized home and are excluded from the sitemap.

PR #80 consolidated homepage identity and navigation. PR #81 refreshed operational/SEO/database documentation and corrected a stale backend locale-path test. PR #82 corrected search route mapping, removed obsolete profile search records, removed private Humanity System and M.GH.AL ESDP records from the root legacy search index, and bumped the PWA cache to v7. All three are merged. Current Production commit is `a3dcb74`.

Production verification:
- Deployment `dpl_E7hYwTkLbztERrW6c6ahxamhEwkh` is READY with the official Vercel alias.
- Main quality workflow `47172734094` succeeded.
- Homepage, photos, sitemap, robots, readiness, search index, and service worker return HTTP 200.
- Sitemap has 66 URLs and no exact legacy profile URL.
- Search index has 25 records and no profile/private markers; PWA cache is `mghal-pwa-v7`.

## Database architecture

- Production hosting/API: Vercel.
- Production DB: Neon project `billowing-snow-49569906`, branch `br-morning-cherry-b9l25msz`, database `mghal_portfolio`.
- Read-only schema: 29 public application tables; migration ledger: 9 applied IDs.
- Backup branch `phase1-pre-migration-backup-2026-11-21` reports READY; no restore drill.
- SQL source remains split between `mghal-backend/migrations/` and `mghal-backend/postgres/`; 0006 is duplicated by filename, and no canonical checked-in runner/source sequence was established. See `docs/database/migration-status.md`.
- Cloudflare D1 is not a Production database and must not be recreated.

## Repository governance

- Current GitHub inventory: 91 branches; 21 open PRs; 62 closed PRs; 49 merged; 13 closed without merge.
- Branch API records report `protected: false`; rulesets endpoint returned empty; direct branch-protection read returned HTTP 403. Effective branch protection is not conclusively verified.
- PR #78 is superseded: its confirmed fixes were incorporated in PR #80. Do not merge separately.
- PR #81 and #82 are merged.
- PR #83 is open: `feat/phase-1-mobile-shell-theme-back-v2`, 4 files, 456 additions/1 deletion. It adds a mobile-only bottom navigation, persistent light/dark theme, and history-aware back control. Its Next.js quality workflow `47173026994` passed. Preview deployment `dpl_AF1rMGunTciQptMGTDKtWCskbsma` remains QUEUED; it is not in Production.
- The Upgrade Plan V2 document explicitly states that implementation is approval-gated. PR #83's description claims shared-layout work is approved, but that approval is not independently established. Keep PR #83 unmerged until the owner resolves this conflict.
- PR #83 code review: fallback back navigation uses `router.push(parentPath)`; after the route changes, the effect marks the fallback as internal history, so the next back action can return to the original nested route. Fix with explicit fallback-history tracking/replace behavior and a regression test. The Photos link is labelled “Stories/اليوميات” while targeting `/photos`; use an accurate Photos label until a diaries route exists. Add Escape/outside-click/focus handling for the More menu.
- PR #72 is an older mobile navigation/touch-target proposal. Do not merge it alongside #83.
- PR #70 remains a Figma/public-page audit proposal; PR #47 remains future-scope Knowledge Hub work.
- PRs #41, #31, #26, #22, #21, #16, #15, #14, #13, #12, #11, #10, #9, #8, #5, and #4 are stale, chained, superseded, or future-scope workstreams. Review individually before closure/archive; do not batch-merge.

## Render legacy infrastructure

Render has 15 services linked to the repository, all unsuspended and auto-deploy enabled. Latest deployment history shows 9 live and 6 build_failed. `mghal-official` tracks `main` and its latest deployment from `a3dcb74` is live at `https://mghal-official.onrender.com`. This is a live secondary deployment surface; actual traffic/DNS/canonical behavior and rollback dependency are not verified. No Render service settings or lifecycle actions were changed.

## Content and media

- Credentials: 26 native records (14 Cisco, 6 Edraak, 1 OpenJS JSNAD, 5 EMC Shiraa).
- Skills: 34 technologies/practices across five domains.
- Gallery: 12 referenced image files exist, have bilingual alt text, and have distinct Git blob SHAs. This does not replace visual review.
- Three Cisco records lack individual Credly badge image/verification fields and need issuer-side checks.
- Current public search index: 25 records, no legacy profile result or private marker.
- Root legacy search index: 15 records, no legacy profile result or private Humanity System/M.GH.AL ESDP marker.

## Remaining verification

- Search Console recrawl, sitemap resubmission, and Request Indexing via UI.
- Owner decision on PR #83 / Upgrade Plan V2 and completion of its review findings.
- Human visual review of gallery/certificate media and issuer-side credential checks.
- Confirm Production `DATABASE_URL` target without reading the value.
- Identify canonical migration runner/checksum policy and plan an isolated restore drill.
- Verify Render DNS/traffic/API/rollback dependencies before any retirement.
- Authenticated browser/mobile acceptance and Core Web Vitals.

No Production DB writes/migrations, secret reads/rotation, environment changes, DNS changes, Render suspension/deletion, D1 provisioning, or force-push occurred.
