# Deployment Report
- Audit date: 2026-12-03
- Provider: Vercel
- Project: mghalaosimi-web
- Project ID: prj_ZVjgkEPALtFwhTvdFJ5kseEz5e7s

## Latest Production deployment
- ID: `dpl_6bZW1MMvpsM4fciXG5ZAj9GoCVmk`
- State: READY; target production
- Branch: main
- Commit: `cfd1175e272cefefbc5398f4a60833eb3496be60`
- Official alias: `https://mghalaosimi-web.vercel.app`
- Alias error: none

## CI verification
- GitHub quality workflow: run 47161952794 — success.
- Production live verification: run 47161952653 — success.

## Live smoke
- `/`, `/photos`, `/sitemap.xml`, `/robots.txt`, `/api/health`, and `/api/ready`: HTTP 200.
- API health/readiness report database connected.
- Sitemap contains 66 URLs; legacy profile paths absent; /photos and /labs present.
- Four legacy profile path variants resolve to their localized home canonical. HTTP fetch integration follows redirects and exposes final 200 response, not intermediate status/Location; automated route tests assert permanent redirects.

## Runtime and environment
No runtime error clusters returned for preceding seven days in earlier provider inventory. Environment variable inventory was read with decryption disabled: DATABASE_URL exists for Production; MGHAL_API_BASE appeared only for Development. No secret values read. Exact database target is unverified.

## Render legacy inventory
The Render workspace contains 15 provisioned services tied to this repository. All 15 are unsuspended and have auto-deploy enabled, but the latest deployment of the main-branch mghal-official static site failed on 2026-11-27; four sampled older service deployments also report build_failed. The only Render Postgres database belongs to the separate Debwan product. No evidence shows Render is in the current Production request path. No Render resources were changed.

## Release decision
Production release completed through the approved merge of PR #80. No Production database migration/write, secret retrieval, environment-variable change, DNS change, or resource deletion occurred.
