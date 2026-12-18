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

Expected address after successful deployment (not reserved or live until Cloudflare confirms it):

`https://mghal-admin.m-gh-alaosimi.workers.dev`

## Required API-origin change before functional acceptance

The Vercel API currently defaults to allowing the official public website origin. After the Worker name and URL are confirmed, add that exact HTTPS origin to the Vercel Production `ALLOWED_ORIGINS` variable while preserving the public website origin. Do not use a wildcard. This is a production configuration change and must be separately reviewed before it is applied.

The browser keeps the admin bearer session in sessionStorage on the independent admin origin. Authentication, role checks, input validation, audit writes, and all database operations remain server-side in the existing Vercel API.

## Release gates

1. Static build acceptance test passes.
2. Worker assets and routes return expected status and headers.
3. Browser login and bootstrap status can reach the API only after exact-origin CORS is configured.
4. Read-only dashboard and each admin module are tested.
5. CRUD, RBAC, session expiry/logout, contact inbox, and media upload are tested against an isolated database branch before Production write-path acceptance.
6. The old Vercel-hosted `/admin` path is not removed or redirected until the independent host passes acceptance.
7. Render is not used as a runtime or deployment dependency. Historical Render references in audit records remain historical evidence.

No production setting, database, existing deployment, or Render service is changed by this branch.
