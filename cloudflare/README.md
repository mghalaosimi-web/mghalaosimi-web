# M.GH.AL independent administration Worker

## Target architecture

- Public website: remains on its existing host; no public-site files or routes are changed by this Worker migration.
- Administration UI and API: one Cloudflare Worker, **mghal-admin**.
- Database: the existing Neon PostgreSQL Production database, accessed only through Cloudflare Hyperdrive.
- PostgreSQL driver: the repository's existing **pg** dependency (version 8.23.1, above Cloudflare's 8.16.3 minimum).
- No D1, KV, R2, Render, replacement database, schema migration, or database copy.

The Worker serves the static administration assets and executes the existing shared API handler directly. It does not forward API requests to Vercel. Hyperdrive owns connection pooling; the Worker creates and closes one pg.Client per API request.

## Database access policy

A dedicated PostgreSQL login role **mghal_admin_runtime** has been created on the Neon Production main branch for the Cloudflare administration Worker. The live Neon catalog was checked on 2026-12-28: it can CONNECT to mghal_portfolio, has SELECT/INSERT/UPDATE/DELETE on all 49 current public tables, has matching default privileges granted by mghal_owner for future tables and sequences, and is not the database owner.

The role has no superuser, CREATEDB, CREATEROLE, schema CREATE, or table TRUNCATE privileges. It is separate from the public application's mghal_app_runtime credential, so the admin Worker does not reuse the public API login.

The role password is generated and stored in Neon. Retrieve it only through Neon’s secure connection-string workflow and enter it directly into Cloudflare Hyperdrive. Never paste the PostgreSQL password or full connection string into chat or commit it.

The API continues to enforce session authentication, RBAC, validation, audit logging, and public/private projections.

Configure Hyperdrive in the Cloudflare dashboard with:
- Name: mghal-admin-neon-main.
- Neon Production branch main (br-morning-cherry-b9l25msz).
- Direct Neon host: ep-hidden-voice-b9612h6f.c-7.eu-central-1.aws.neon.tech (do not use the -pooler hostname; Hyperdrive provides pooling).
- Port: 5432.
- Database: mghal_portfolio.
- Username: mghal_admin_runtime.
- Password: retrieve securely from Neon; enter only in the Cloudflare Hyperdrive form.
- Query caching disabled.
- Origin connection limit 5.
- TLS required.
- Cloudflare Workers Free includes 100,000 Hyperdrive database statements per day; exceeding the daily limit causes further Hyperdrive operations to fail rather than silently switching to paid usage.

Never put the PostgreSQL password or full connection string in Git, a Worker variable, a browser bundle, or ChatGPT messages. Enter it only in the secure Cloudflare Hyperdrive configuration UI.

## Local/CI build

The Cloudflare project is rooted in this directory. The static build output is generated into cloudflare/public/, which is ignored by Git.

From the repository root:

~~~sh
npm ci
npm install --prefix cloudflare --package-lock=false
MGHAL_ADMIN_OUTPUT_DIR=cloudflare/public MGHAL_ADMIN_API_BASE= npm run build:admin-static
node --test mghal-backend/node/tests/admin-worker-proxy.node-test.mjs
~~~

Then from this directory:

~~~sh
npx cf build
npx cf deploy --prebuilt --dry-run
~~~

The committed Cloudflare config reads the non-secret Hyperdrive configuration ID from MGHAL_ADMIN_HYPERDRIVE_ID. A placeholder is used only for pull-request build validation. Production deployment must use the real ID.

## Required Cloudflare/GitHub settings

Cloudflare Worker bindings:
- ASSETS: generated static asset bundle.
- HYPERDRIVE: the Neon Production Hyperdrive configuration.

Optional Worker secrets/variables:
- REVALIDATE_HMAC_SECRET: same signing secret used by the public site's /api/public/revalidate route. If configured, content invalidation is sent asynchronously and best-effort.
- REVALIDATE_URL: optional HTTPS URL on the same public-site origin; defaults to /api/public/revalidate.
- REVALIDATE_KEY_ID: optional key label; defaults to mghal-admin-worker.
- OWNER_BOOTSTRAP_TOKEN: only needed if a deliberate owner-bootstrap operation is required.
- GOOGLE_AUTH_ENABLED, GOOGLE_CLIENT_ID, GOOGLE_CLIENT_SECRET, GOOGLE_REDIRECT_URI: configure only if Google authentication is intentionally enabled.
- PUBLIC_SITE_URL: canonical public website origin.
- RATE_LIMIT_PER_MINUTE: API rate-limit override; defaults to 120.

GitHub repository settings required by the deploy workflow:
- Secret CLOUDFLARE_API_TOKEN, scoped to the target account with Workers deployment permissions.
- Repository variable MGHAL_ADMIN_HYPERDRIVE_ID, containing the Hyperdrive configuration ID.
- The account ID is already fixed in the workflow and is not a secret.
- The workflow_dispatch input deploy_production defaults to false. Only an explicit manual run with deploy_production=true performs production deployment; pull-request and push checks remain dry-run only.

Do not merge/deploy the production Worker until Hyperdrive is configured and both GitHub settings are present.


## Free-tier CPU-safe authentication

The owner password verifier remains PBKDF2-SHA256 with its existing 210,000-iteration work factor. The administration browser now performs PBKDF2 locally using WebCrypto, then submits a one-time HMAC proof. The Worker verifies that proof against the stored PBKDF2 verifier; it never receives the raw password and does not run the expensive PBKDF2 derivation.

- Challenge responses use the existing site_settings table; no schema migration is required.
- Challenges expire after 60 seconds and are consumed atomically on the first login attempt.
- Unknown and inactive accounts receive the same challenge response shape, using a random salt and fake verifier.
- The Worker sets LOGIN_CHALLENGE_REQUIRED=true, rejecting legacy password submissions so the Worker cannot accidentally execute server-side PBKDF2.
- The existing Vercel API remains backward compatible with password login, while the updated admin browser uses challenge-response against either API runtime.
- Do not reduce the PBKDF2 work factor. The remaining Worker-side HMAC, validation and database path must still pass live CPU and authenticated acceptance checks before production release.

Admin API requests execute directly on Cloudflare Workers through Neon Hyperdrive. Vercel is not an API dependency. Signed public-site cache invalidation is optional and best-effort; leave REVALIDATE_HMAC_SECRET unset while the public Vercel deployment is paused.

## Runtime security and behavior

- Same-origin API requests are accepted only from https://mghal-admin.m-gh-alaosimi.workers.dev.
- Browser cookies are stripped; bearer Authorization is preserved.
- Client IP comes from Cloudflare's CF-Connecting-IP header.
- Methods are allow-listed and request bodies are limited to 2.5 MB.
- API responses use no-store, nosniff, frame denial, strict referrer policy and noindex.
- Database connection failures return sanitized 503 responses; handler failures return sanitized 500 responses.
- CORS preflight does not open a database connection.
- /api/health checks the shared API handler; /api/ready performs a direct PostgreSQL readiness query.
- Public-site cache invalidation is asynchronous and optional. Without REVALIDATE_HMAC_SECRET, the public site's existing bounded cache lifetime applies; admin writes do not depend on Vercel being available.

## Release and rollback

The existing deployed Worker version remains the rollback target until the new build passes:
1. Cloudflare build and dry-run.
2. Hyperdrive connection/readiness.
3. Unauthenticated API requests return 401 where authentication is required.
4. Real owner login and session lifecycle.
5. Read-only dashboard, RBAC denials, CRUD, audit, inbox and media upload acceptance.
6. Static assets, noindex/security headers and 375px/1440px checks.
7. The manual production workflow runs scripts/smoke-admin-production.mjs after deployment; it must verify health, readiness, unauthenticated API protection, robots exclusion and static pages.

Do not run database migrations as part of this Worker release. Do not delete the legacy mghal-api Worker or its stale D1 binding as part of this change.
