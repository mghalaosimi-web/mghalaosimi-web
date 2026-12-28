# M.GH.AL — Cloudflare Preview Implementation Status

**Updated:** 2026-12-28  
**Repository:** `mghalaosimi-web/mghalaosimi-web`  
**Branch:** `feat/cloudflare-workers-free-preview-2026-12-28`  
**Base:** `main@76f0719f4281e4ebc97dcc442376d1d6dd7b35be`

## Implemented in this isolated branch

- Added `wrangler.jsonc` for a dedicated local preview worker named `mghal-public-site-preview`.
- Set `workers_dev: false` and declared no routes, custom domains, production environment, secrets, or external Cloudflare resources; the only service binding is the Worker self-reference required by OpenNext.
- Configured only the generated OpenNext worker and its static assets, with Worker-first routing so Next.js middleware and rewrites remain in control.
- Added the `WORKER_SELF_REFERENCE` service binding required by the OpenNext Worker architecture. It references only the preview worker name; it does not create a Cloudflare resource by itself.
- Added `.open-next/` to `.gitignore`.
- Added `public/_headers` to cache fingerprinted `/_next/static/*` files for one year with `immutable`; the local Worker test verifies this response header.
- Added a branch-scoped GitHub Actions workflow that installs the existing lockfile, builds the Next.js application through OpenNext, starts Wrangler in local mode, and checks a static asset, the Open Graph PNG route, and a Next.js not-found response. It has read-only repository permissions and contains no deploy/upload command or Cloudflare authentication.
- Added `open-next.config.ts` using `defineCloudflareConfig()` with no R2/KV/D1/Hyperdrive override.
- Removed the explicit `runtime = 'edge'` declaration from `app/opengraph-image.tsx`, as required by the OpenNext Cloudflare guide. The image implementation and its content were otherwise preserved; the local `workerd` smoke test confirmed that the route still renders a valid PNG.
- The CI installs exact-version preview tooling into the ephemeral runner with `npm install --no-save --package-lock=false`; it does not change `package.json` or `package-lock.json`.

## Version compatibility decision

The repository currently pins Next.js `15.5.29`.

- OpenNext Cloudflare `1.20.16` raised its supported Next.js floor to `15.5.29`.
- OpenNext Cloudflare `1.20.20` includes subsequent fixes, including a middleware cookie handling fix relevant to this repository.
- OpenNext Cloudflare `1.21.1` raised the Next.js floor to `15.5.31`; therefore it must not be selected for the current `15.5.29` lockfile.
- The preview workflow pins `@opennextjs/cloudflare@1.20.20` and `wrangler@4.177.0` without upgrading Next.js or React.

This is a compatibility-based preview pin, not a claim that the adapter is the newest release.

## Validation scope

The workflow is designed to prove:

1. The existing repository build completes under the OpenNext adapter.
2. The generated Worker starts under Wrangler's local `workerd` runtime.
3. A static public asset is served.
4. Immutable Next.js static assets return the expected one-year cache header.
5. The Open Graph route returns a valid PNG.
6. An unknown route returns the expected Next.js 404 response.

The OpenNext build and all listed local runtime smoke checks, including immutable static-asset cache headers, passed in GitHub Actions run [52365836842](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/52365836842). This is not a full production acceptance result: it does not test Neon connectivity, production API proxying, writes, cache isolation, Next.js image optimization, Free-plan CPU limits, or the complete Playwright acceptance matrix.

### Reproduce the local proof

From the repository root on this branch:

```bash
npm ci
npm install --no-save --package-lock=false --no-audit --no-fund @opennextjs/cloudflare@1.20.20 wrangler@4.177.0
npx opennextjs-cloudflare build
npx wrangler dev --local --ip 127.0.0.1 --port 8787
```

The local preview uses no Cloudflare login, remote resource, production secret, or deployment command.

## Release blockers that remain

### API ownership is not yet separated

`app/api/[...path]/route.ts` still imports and executes `handleMghalApiRequest` from `lib/mghal-api-runtime.mjs`. Deploying the Next.js worker unchanged would execute the API handler inside the new public-site Worker. The local proof intentionally does not send API requests and does not resolve this architecture boundary.

Before any remotely reachable preview or production release, implement and test a fixed-origin `/api/*` proxy to the existing API origin, with safe preview behavior that cannot send mutation requests to production. Do not proxy to the public Cloudflare hostname and do not weaken CORS, CSRF, authentication, RBAC, or no-store rules. Do not alter the separate `mghal-api` or `mghal-admin` Workers.

The backend source confirms this is not a transparent hostname swap:

- `mghal-backend/api-handler.mjs` defaults `ALLOWED_ORIGINS` to `https://mghalaosimi-web.vercel.app` and rejects a request whose `Origin` is not in the allowlist with `ORIGIN_DENIED` (403).
- Google sign-in uses `PUBLIC_SITE_URL` and `GOOGLE_REDIRECT_URI`; the callback redirects back to `PUBLIC_SITE_URL`. These values and the Google OAuth authorized redirect URI must be aligned with the final public hostname before authentication can work from Cloudflare.
- The API contains write endpoints for content, contact messages, comments, follows, reactions, and admin operations. A preview proxy must fail closed for mutations rather than forwarding them to production.
- Rewriting `Origin` to the Vercel origin without first validating the browser's original same-origin request would weaken the origin boundary. Any proxy must validate the original host/origin, preserve authorization and rate limiting, and return `Cache-Control: no-store` where required.

The canonical hostname decision is known (`mghalaosimi-web.vercel.app`), but that Vercel-owned hostname cannot be attached to Cloudflare Workers as a Custom Domain. API allowlists and OAuth redirect settings must therefore remain unchanged unless a separate, explicitly approved hostname architecture is selected. No Vercel environment variables or Google OAuth settings were changed.

### Neon / pg is not yet proven in workerd

The public read models call `pg` through `lib/mghal-api-runtime.mjs`. The Worker build and local route smoke do not prove TLS, socket reuse, concurrency, cleanup, or read-only Neon query behavior. No `DATABASE_URL` or production secret is embedded in CI. A dedicated safe test environment and explicit authorization are required before testing database access.

### Static-First remains independently open

The authoritative `docs/engineering/AUTONOMOUS_COMPLETION_MASTER_REGISTER.md` on `main@aae3d24c` records Static-First `SF-P0..P4` as `PARTIALLY_IMPLEMENTED`, `SF-P1-002` and `SF-P5-001` as `NOT_STARTED`. Specifically, `SF-P0-001` still needs full transitive tracing, repeated cold/warm cache tests, service-worker comparison, INP/CrUX and query telemetry; `SF-P1-001` still has 22 modules calling `cookies()` and 25/30 route patterns dynamic; `SF-P2-001` lacks several DAL modules and runtime cache/isolation tests; `SF-P3-001` has no runtime HMAC receiver, idempotency store or post-commit hook; `SF-P4-001` has outstanding query refactors and audit tooling. The Cloudflare work does not close or replace those gates.

## Explicitly unchanged

- `main` and all production branches.
- Vercel projects, deployments, environment variables, aliases, and build settings.
- The `mghal-admin` and `mghal-api` Workers.
- Neon schema, data, credentials, and migrations.
- DNS, custom domains, canonical URLs, sitemap submissions, and GSC.
- Cloudflare account resources, bindings, billing, and plan.
- Google Drive; it remains deferred to the final phase.

## Current disposition

**OpenNext build and local Worker smoke checks: passed.**  
**First build attempt (run 52364609811):** failed before Next.js compilation because `open-next.config.ts` was missing. The config was added and the runner install was corrected.

**Second build attempt (run 52364850304):** application tests and the Next.js 15.5.29 production build passed, including generation of 218 static pages. OpenNext stopped while bundling because `app/opengraph-image.tsx` explicitly selected the unsupported Edge runtime.

**Third build attempt (run 52365300489): succeeded.** Next.js generated 218 static pages; OpenNext generated `.open-next/worker.js`; Wrangler started the local `workerd` runtime; and the robots, Open Graph PNG, and not-found smoke checks passed.

**Fourth verification run (run 52365836842): succeeded.** It repeated the build/runtime checks and additionally verified the immutable static-asset cache header from `public/_headers`.

- `/robots.txt`: HTTP 200 and expected `User-agent` content.
- `/_next/static/*`: immutable `Cache-Control: public, max-age=31536000, immutable` response header.
- `/opengraph-image`: HTTP 200 with a valid PNG signature after removing the explicit Edge runtime declaration.
- An unknown route: expected Next.js HTTP 404.

The GitHub Actions job and workflow run both completed successfully. This is a local Worker build/runtime proof only; it is not a remote Cloudflare deployment.  
**Remote preview: not deployed.**  
**Production migration: not authorized or performed.**

The next technical gates are API ownership separation, safe Neon/`pg` compatibility, cache persistence and invalidation, full Playwright acceptance, and Free-plan CPU/bundle-size measurements. Do not expose or deploy this Worker until those gates are resolved and a separate deployment approval is given.


## Workers Free capacity gate

Cloudflare's official limits page, updated 2026-12-22, lists the Workers Free plan with:

- 100,000 Worker requests per day across the account.
- 10 ms CPU time per HTTP request.
- 128 MB memory per Worker isolate.
- 50 subrequests per invocation.
- 64 MiB maximum Worker upload size.

The 10 ms CPU budget is the most important runtime risk for this Next.js application. Database network wait time is not counted as CPU time, but rendering, middleware, serialization, compression and application code are. SSR routes may exceed 10 ms and must be measured in the local/remote preview evidence before choosing Free for production. Do not assume that the request allowance alone guarantees a suitable free deployment.

Official source: https://developers.cloudflare.com/workers/platform/limits/ (checked 2026-12-28).


## Canonical hostname constraint — confirmed 2026-12-28

The previously selected canonical public hostname is `mghalaosimi-web.vercel.app`. Preserve it; do not replace it with `workers.dev`, `mghal.vercel.app`, or another hostname without a new explicit decision.

Cloudflare Workers Custom Domains require an active Cloudflare zone and a hostname in a zone the account owns. Cloudflare explicitly states that a Custom Domain cannot be created on a zone the user does not own. The `vercel.app` hostname belongs to Vercel's domain zone, not a zone controlled by this project. A Worker cannot therefore take over `mghalaosimi-web.vercel.app` as its production origin through Cloudflare Custom Domains or DNS routes.

Official Cloudflare documentation:
- Custom Domains requirements: https://developers.cloudflare.com/workers/configuration/routing/custom-domains/
- Vercel-to-Workers migration: https://developers.cloudflare.com/workers/static-assets/migration-guides/vercel-to-workers/

Implications:
- The existing canonical URL can remain on Vercel, but that does not constitute moving its origin to Cloudflare Workers.
- A Worker deployed to `workers.dev` would have a different hostname and would not preserve the established canonical URL; it is suitable only as a separately approved preview endpoint.
- Moving the production origin to Cloudflare while retaining a single canonical hostname requires a domain/zone controlled by the user and attached to Cloudflare. No such domain change or DNS action is authorized in this task.
- Do not try to proxy the Vercel hostname through a Worker by changing Vercel configuration; Vercel changes are explicitly out of scope.
- Keep the current Vercel canonical hostname and production service untouched. Continue only branch-local work that does not assume a new public hostname.

**Decision:** the current canonical hostname is known; the blocker is platform ownership of the hostname, not missing user information. Production hostname cutover is technically unavailable under the current constraints.

### Cloudflare zone inventory check — read-only

On 2026-12-28, the connected Cloudflare account's Zones API was queried twice: once for active zones and once without a status filter. Both returned zero zones. No domain zone is currently available in this account to attach a Worker Custom Domain or route. This check was read-only; no zone, DNS record, subscription, or account setting was created or changed.
