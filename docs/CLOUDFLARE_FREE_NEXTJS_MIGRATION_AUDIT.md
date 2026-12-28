# Cloudflare Free Plan — M.GH.AL Next.js Migration Audit

**Date:** 2026-12-28  
**Repository:** mghalaosimi-web/mghalaosimi-web  
**Audit base:** feat/public-experience-two-day-plan-2026-12-20 @ d82785b87181a17108d344e6fc29f26b452b22cb  
**Status:** Read-only architecture audit; no runtime, deployment, DNS, database, or provider changes.

## 1. Decision

Use **Cloudflare Workers Free as the target runtime for the existing Next.js application**, subject to an isolated compatibility proof. Do not attempt to convert the whole site to a static export.

For an existing Next.js 15 application, the documented maintenance path is the **OpenNext Cloudflare adapter**. Cloudflare's current guide lists App Router, Route Handlers, React Server Components, SSG, SSR, ISR, Middleware, and streaming as supported. Cloudflare currently recommends vinext for new applications, but OpenNext remains the documented path for maintaining an existing Next.js application.

This is a target architecture decision, **not a claim that the application has already been ported or tested on Workers**.

## 2. Repository facts verified

| Area | Verified source evidence | Consequence |
|---|---|---|
| Framework | package.json: Next.js 15.5.29, React 19.1.2, Node types ^22 | Existing Next.js application, not a static-only site |
| Root route | app/page.tsx imports cookies from next/headers; metadata depends on portfolio-locale | Request-aware rendering; incompatible with a blanket static export |
| About route | app/about/page.tsx reads cookies and search parameters | Runtime-dependent route |
| API catch-all | app/api/[...path]/route.ts declares runtime = nodejs and dynamic = force-dynamic | API is currently part of the Next.js deployment |
| Database runtime | lib/mghal-api-runtime.mjs imports Pool from pg and reads DATABASE_URL | Direct PostgreSQL access exists inside the current application runtime |
| Posts detail | app/posts/[slug]/page.tsx declares dynamic = force-dynamic and imports database functions directly | Dynamic content must retain a server-side data path |
| Locale | middleware.ts reads locale cookies and redirects/re-writes requests | Middleware behavior must be preserved and tested |
| Next config | next.config.ts defines headers, redirects and rewrites, including /admin | Hosting behavior must be translated or handled at the Worker routing layer |
| Cloudflare adapter | No wrangler.toml, wrangler.jsonc, or open-next.config.ts was present on the audited branch | Cloudflare application deployment has not been configured in this branch |
| Admin assets | public/admin/index.html and public/admin/messages/index.html exist | Static admin assets are present, but their Worker is outside this migration |

Dynamic route inventory includes project, diary, credential, organization, and post detail routes. Some have generateStaticParams; that alone does not make them static because several also read cookies, query dynamic data, or explicitly opt into dynamic rendering.

## 3. Required separation boundary

The public Next.js runtime may move to Cloudflare only if the existing API remains an **independent service**.

The current repository has an important coupling that must be removed before that boundary is safe:

- app/api/[...path]/route.ts currently executes handleMghalApiRequest in the Next.js Node runtime.
- lib/mghal-api-runtime.mjs owns a pg pool and reads Neon connection configuration.
- Server-rendered pages and components import data functions from that module directly (for example, the posts detail route).

Therefore, deploying the current app unchanged to Cloudflare would also move the current API Route Handler and its database execution into the new Worker. That would violate the requirement to keep the API independent.

### Required target request flow

1. Browser requests the public site from the Cloudflare-hosted Next.js application.
2. Next.js server components obtain dynamic content through the existing independent API over HTTPS; they must not import the PostgreSQL runtime.
3. Browser requests to same-origin /api/* are forwarded by a narrowly scoped Cloudflare routing/proxy layer to the existing API origin.
4. The existing API continues to own authentication, authorization, validation, database operations, and Neon connectivity.
5. The proxy must preserve methods, query strings, request bodies, relevant headers, status codes, and cache policy. It must not expose secrets or turn into an open proxy.

Before implementing this flow, inventory every API endpoint used by browser code and server components, verify that each required endpoint already exists, and add or adapt endpoints only within the separately authorized API scope. Do not silently replace the API with the legacy mghal-api Worker.

## 4. PostgreSQL / Neon compatibility

Cloudflare Workers now documents outbound TCP sockets and direct connections to PostgreSQL-compatible databases using node-postgres. Hyperdrive is recommended for pooling and lower connection setup latency, but it is not the only documented connection method.

However, the current application must **not** be assumed compatible merely because TCP sockets exist:

- Cloudflare marks parts of Node TLS support as partial.
- A long-lived global pg.Pool has different lifecycle characteristics in Workers than in a conventional Node server.
- Cloudflare recommends Hyperdrive for production PostgreSQL connectivity; Hyperdrive is excluded by the owner's no-new-resource constraint.
- The desired architecture keeps Neon access in the independent API, so the new public Next.js Worker should not need a Neon connection at all.

**Acceptance rule:** the new public Worker must have no DATABASE_URL, no pg pool initialization, and no direct database connection. Neon remains behind the existing API.

## 5. Why Firebase Hosting Spark is not the primary runtime

Firebase Hosting Spark is a valid no-card static hosting option for a static site. It provides a Firebase subdomain, SSL, CDN, and a published no-cost quota. It does not run this application's current Next.js server runtime.

The audited app uses request cookies, middleware, dynamic Route Handlers, server-side database functions, and request-time content. A static export would either fail or require substantial feature changes and data-flow replacement. Therefore Firebase Hosting Spark is not selected as the primary runtime for the current full application. It may be reconsidered later for a deliberately separated static microsite or immutable assets, but it is not required for the Cloudflare migration.

No Firebase project is created and no Google billing account is linked as part of this work.

## 6. Implementation phases

### Phase A — API boundary inventory (next)

- Map every browser-side /api/* request.
- Map every server-side import from lib/mghal-api-runtime.mjs and related database modules.
- Map public, admin, authentication, contact, diary, post, media, sitemap, and health endpoints by method and authorization requirement.
- Identify API endpoints that can serve the existing server-rendered pages without weakening cache or authorization behavior.
- Produce a route-to-upstream matrix and fail-closed tests.

### Phase B — Isolated Cloudflare adapter branch

- Add only the OpenNext adapter and Wrangler configuration required for a preview build.
- Keep the current Node.js runtime for Next.js application code.
- Do not add D1, R2, KV, Durable Objects, Hyperdrive, paid resources, or new databases.
- Do not add production secrets or copy environment values into source control.
- Configure a non-production preview path and keep the existing Vercel deployment untouched.
- Do not create a Cloudflare deployment until the owner separately approves the exact preview action.

### Phase C — Decouple the public frontend from the API runtime

- Replace direct server-component database imports with calls to verified existing API endpoints.
- Remove or convert the Next.js API catch-all only after the independent API proxy is proven and tests cover all routes.
- Preserve /api/* same-origin browser behavior through a fixed-origin HTTPS proxy; no user-controlled upstream host.
- Preserve CORS, CSRF, auth, RBAC, no-store, and public-cache allowlists.
- Keep the admin application and mghal-admin Worker unchanged.

### Phase D — Runtime compatibility and acceptance

Run in an isolated local/preview environment:

- OpenNext build and Worker preview.
- Arabic and English locale behavior, cookie redirects, canonical and alternate links.
- All public routes, dynamic slugs, 404s, metadata, sitemap, robots, and redirects.
- API method × route × role tests, CORS/CSRF, authentication, RBAC, and no-store behavior.
- Contact form, media lifecycle, diaries, posts, credentials, projects, and admin route boundary.
- Playwright mobile/desktop (320–1440px), dark/light, RTL/LTR, keyboard and accessibility checks.
- Performance measurements: LCP, INP, CLS, TTFB, transferred bytes and request waterfalls.
- Failure tests for unavailable API, database outage, invalid upstream response, and quota exhaustion.

### Phase E — Owner-controlled release gate

Only after all prior evidence passes, present the exact Cloudflare resource, free-plan limits, expected request volume, rollback procedure, and DNS impact for explicit approval. No production deployment or DNS change is authorized by this audit.

## 7. Non-negotiable boundaries

- Cloudflare Free plan only; no paid upgrade, card, billing, or new paid resource.
- No Vercel deployment creation, deletion, or configuration changes.
- No change to mghal-admin or mghal-api Workers.
- No change to Neon schema, data, credentials, connection settings, or migrations.
- No D1, Hyperdrive, R2, KV, Durable Objects, or new database.
- No DNS, custom-domain, GSC, sitemap submission, or SEO canonical changes.
- No secrets in Git, logs, reports, or client bundles.
- No merge to the active branch and no production deployment without a separate approval.
- Google Drive is outside this phase and is intentionally deferred.

## 8. Official technical references

- Cloudflare OpenNext adapter and supported Next.js features: https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- Cloudflare Next.js deployment guidance: https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- Cloudflare Node.js compatibility: https://developers.cloudflare.com/workers/runtime-apis/nodejs/
- Cloudflare TCP sockets: https://developers.cloudflare.com/workers/runtime-apis/tcp-sockets/
- Cloudflare database connectivity and PostgreSQL drivers: https://developers.cloudflare.com/workers/databases/connecting-to-databases/
- Firebase Hosting quotas and Spark behavior: https://firebase.google.com/docs/hosting/usage-quotas-pricing

## 9. Audit conclusion

**Static Firebase export: rejected for the complete current application.**  
**Cloudflare Workers Free + OpenNext: selected as the candidate full-stack runtime.**  
**API independence: mandatory refactor gate before deployment.**  
**Current production state: unchanged.**
