# Deployment Report
- Audit date: 2026-12-03
- Provider: Vercel
- Project: mghalaosimi-web
- Project ID: prj_ZVjgkEPALtFwhTvdFJ5kseEz5e7s

## Latest Production deployment
- ID: dpl_BZEZEKnM8AT6Rg8cvjoofKBvmysU
- State: READY; target production
- Branch: main
- Commit: b08744478ee05f6f829d3533bc19f8913c9f20ea
- Alias: mghalaosimi-web.vercel.app
- Alias error: none

Project metadata also reports live:false, conflicting with READY deployment and alias evidence. Clarify provider semantics; do not assume outage.

## Runtime and environment
No runtime error clusters returned for preceding seven days. Environment variable inventory read with decryption disabled: DATABASE_URL exists for Production; MGHAL_API_BASE appeared only for Development. No secret values read. Exact database target is unverified.

## Render legacy inventory
The Render workspace contains 15 provisioned services tied to this repository. All 15 are unsuspended and have auto-deploy enabled, but the latest deployment of the main-branch `mghal-official` static site failed on 2026-11-27; four sampled older service deployments also report `build_failed`. The only Render Postgres database belongs to the separate Debwan product. No evidence shows Render is in the current Production request path: the official site is on Vercel, Production `MGHAL_API_BASE` is absent from the environment-name inventory, and the Vercel API reports PostgreSQL connected. No Render resources were changed.

## Release decision
No Production deployment was created or promoted. The branch generated a Vercel Preview automatically. Final quality CI run 47155654246 and live smoke run 47155654118 passed. PR #80 remains open and requires owner review/merge authorization. No Production merge or deployment was performed.
