# M.GH.AL independent admin host

## Approved deployment boundary

- Public website: existing Vercel Next.js application.
- API: existing Vercel Node.js API runtime.
- Database: existing Neon PostgreSQL database; no copy, migration, or replacement.
- Admin interface: static-only Cloudflare Worker Static Assets deployment.
- Worker responsibility: serve the admin HTML/CSS/JS and security headers only. It must not connect to Neon, host API routes, or introduce D1/KV/R2.
- No paid domain, paid plan, payment card, or custom DNS zone is required. The account's existing Workers subdomain is used.

## Build

Run:

```sh
npm run build:admin-static
```

The output is written to `.cloudflare/admin-dist`. The API origin defaults to `https://mghalaosimi-web.vercel.app` and can be overridden with `MGHAL_ADMIN_API_BASE`, which must be an HTTPS origin without a path.

The build copies only the admin HTML, admin CSS/JS, and shared design tokens. It does not copy the rest of the public website or any environment file. It rewrites the contact-inbox route to the independent host's `/messages/` path and configures both admin clients to call the existing Vercel API.

## Worker deployment contract

Deploy `cloudflare/admin-worker.mjs` with an `ASSETS` binding configured for the generated output directory. Use asset-first routing (do not set `run_worker_first`): Cloudflare serves matched static assets directly, while the Worker handles only unmatched paths and returns 404 for API paths. Pass the generated `_headers` file contents as `assets.config._headers` in the Worker upload metadata and exclude `_headers` itself from the asset manifest (it is deployment configuration, not a public file). This applies noindex and browser security headers without invoking Worker code for every asset request. The static asset upload must use the Cloudflare Workers Static Assets upload-session flow; the completion JWT belongs only in upload metadata and must never be committed.

## Confirmed deployment — 2026-12-18

- Worker: `mghal-admin`.
- Live workers.dev hostname configured and enabled: `https://mghal-admin.m-gh-alaosimi.workers.dev`.
- Static assets deployed: 7 files (`index.html`, inbox page, two admin JavaScript files, two stylesheets, and `robots.txt`).
- `ASSETS` binding is attached; `_headers` is supplied through asset configuration, not uploaded as a public asset.
- Worker preview URLs are disabled.
- The Worker returns 404 for `/api` and `/api/*`; API and database operations remain on Vercel and Neon.



## API-origin configuration

The exact Worker origin has been added to the Vercel Production `ALLOWED_ORIGINS` variable while preserving `https://mghalaosimi-web.vercel.app`. The allow-list contains only those two HTTPS origins; no wildcard is used. A successful Vercel Production redeployment (`dpl_HvtZSV3rwaSTVSWPxQNGXSjhuU9c`) built from the last known-good main commit and is READY with the updated environment configuration.

The browser keeps the admin bearer session in sessionStorage on the independent admin origin. Authentication, role checks, input validation, audit writes, and all database operations remain server-side in the existing Vercel API.

## Release gates and remaining acceptance

1. Static admin build and the full repository build passed in GitHub Actions.
2. Worker deployment and its 7-file asset manifest are confirmed by Cloudflare API metadata.
3. The Worker hostname is enabled and previews are disabled; browser-level response/header verification remains to be completed.
4. Production CORS is configured for the exact Worker origin and the Vercel redeployment is READY.
5. Browser login, bootstrap, read-only dashboard, CRUD, RBAC, session expiry/logout, contact inbox, and media upload still require authenticated acceptance.
6. Verify all write paths against an isolated database branch before Production write-path acceptance.
7. The old Vercel-hosted `/admin` path remains available; do not remove or redirect it until the independent host passes the remaining acceptance gates.
8. Render is not an active runtime or API dependency. The legacy Development-only `MGHAL_API_BASE` value now points to the official Vercel origin and the active runtime does not read it. Render services themselves were not modified; the user will remove them separately.


## Current deployment — 2026-12-18 22:37 UTC (version 8)

- Worker: `mghal-admin`
- Public host: `https://mghal-admin.m-gh-alaosimi.workers.dev`
- Version ID: `d82e5fed-b342-44c7-9a6c-27eaa3bf6fb7` (version 8)
- Deployment ID: `655067f1-62f9-43f7-9acf-98f329a71a24`
- Traffic: 100% to version 8.
- Static assets: 7 files, rebuilt from the mainline admin HTML, messages page, JS, CSS, and design tokens.
- Source: merged PR #180, commit `6623a821fc1fd9812925206e00671d5edee34eb9`.
- The Worker still serves static assets only. The admin clients call the existing Vercel API origin; Neon remains the only active application database.
- Read-only API checks returned health `ok` with the database connected. Owner bootstrap status reported an existing owner and no rotation requirement. No credentials or bootstrap secrets were entered or changed.
- Authenticated browser acceptance (login, CRUD, RBAC, session expiry/logout, inbox and media upload) remains pending; do not treat public health checks as proof of authenticated acceptance.
- Cloudflare Worker logs and traces remain disabled; preview URLs remain disabled.

## Legacy D1 binding observation

A separate legacy Worker named `mghal-api` still reports a D1 binding, but the account's D1 database listing is empty. The current `mghal-admin` Worker does not use that Worker; its admin API calls go to Vercel. Do not recreate D1. Do not remove or disable the legacy Worker/binding until its possible external consumers have been checked and the owner explicitly approves cleanup.
