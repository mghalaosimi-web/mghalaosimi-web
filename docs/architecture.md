# M.GH.AL — Architecture Audit
- Audit date: 2026-12-03
- Baseline: main at `b08744478ee05f6f829d3533bc19f8913c9f20ea`

## Confirmed architecture
- Web: Next.js 15.5.29, React 19.1.2, TypeScript 5.8.3.
- Hosting: Vercel project mghalaosimi-web, Node.js 24.x.
- Database driver: pg 8.23.1.
- Database: Neon project mghal-portfolio-db, database mghal_portfolio, PostgreSQL 17.
- Backend source/tests: mghal-backend/.
- Bilingual routing: Arabic root and English /en routes.
- Public content combines App Router pages and retained legacy static HTML.

## Vercel
Latest Production deployment dpl_BZEZEKnM8AT6Rg8cvjoofKBvmysU is READY for main commit b08744478ee05f6f829d3533bc19f8913c9f20ea; official domain alias is attached. Project metadata also reports live:false, conflicting with READY deployment and alias evidence; clarify provider semantics rather than assuming outage.

Environment variable names were listed with decryption disabled. DATABASE_URL exists for Production. MGHAL_API_BASE appeared only in Development. DATABASE_URL value was not retrieved, so exact target Neon project is not proven.

## Neon
Portfolio project main branch is READY and contains mghal_portfolio. A READY backup branch phase1-pre-migration-backup-2026-11-21 exists; its database endpoint was not accessible in this inspection. A separate project mghal-digital-os exists and is not assumed to be the website database.

## Cloudflare
Account lists Workers mghal-api and edunivora-guest-metrics; D1 database list is empty; Pages project list contains edunivora only. mghal-api metadata returned no bindings and latest deployment is dated 2026-11-08. No evidence establishes it as a current production dependency of the Vercel site. It was not changed or deleted.

## Render — legacy services
Render inventory found 15 services linked to this portfolio repository. All 15 are currently `not_suspended` and have automatic deployment enabled. Fourteen are attached to old feature/recovery branches; `mghal-official` is a public static site on `main`. The latest `mghal-official` deployment failed for main commit `b08744478ee05f6f829d3533bc19f8913c9f20ea` on 2026-11-27. The latest deployments sampled for `mghal-final-web`, `mghal-final-site`, `mghal-node-api-preview`, and `m.gh.al` also report `build_failed`.

The only Render Postgres instance in the workspace is `debwan-live-db`, associated with another product; no M.GH.AL portfolio database was found on Render. A separate `mghal-digital-os` Render service belongs to the distinct `mghal-digital-os` repository. Vercel Production has no `MGHAL_API_BASE` entry, and Vercel-hosted API health/readiness both report the database connected. This supports the conclusion that Render is not required by the current M.GH.AL Production path.

No Render service was suspended, deleted, or modified. Review public traffic, DNS, historical deployment needs, and owner intent before approving cleanup.

## Constraints
Vercel remains production host; Neon remains primary PostgreSQL provider. No D1 created, no Render dependency added, no database/environment setting changed, and no Production deployment or merge performed.
