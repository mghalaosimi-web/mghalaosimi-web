# M.GH.AL Public Experience — Architecture Audit

**Audit snapshot:** 2026-12-21  
**Branch:** `feat/public-experience-two-day-plan-2026-12-20`  
**Inspected baseline:** PR head `3c952ed33f12d0c468509688980e9d6fdf8e799d`; existing baseline note references main `b5fb2e752f2d272eef07dbdfe7569b8949f892aa`.

## 1. Confidence and method

Repository tree (recursive Git tree) and selected source/config/docs files were read through GitHub. This is a static source audit, not a local checkout, runtime trace, browser audit, database inspection, or deployment inspection. Confirmed statements below are limited to repository evidence. Unverified behavior is explicitly marked.

## 2. Architecture map

```mermaid
flowchart TD
  Browser[Browser: Arabic/English, theme, responsive] --> Next[Next.js App Router: app/]
  Next --> Layout[app/layout.tsx]
  Layout --> Shell[SiteHeader + SiteExperience + MobileBottomNav]
  Layout --> Routes[Public route segments]
  Routes --> Server[Server Components / route pages]
  Server --> Client[Interactive client components]
  Server --> Data[Local data modules / content]
  Server --> Runtime[lib/mghal-api-runtime.mjs]
  Runtime --> API[app/api/[...path]/route.ts]
  Runtime --> Neon[(Existing Neon PostgreSQL)]
  Next --> Assets[public/: media, fonts, CSS/JS, legacy HTML]
  Next --> SEO[lib/seo.ts + structured data + sitemap/robots]
  Admin[Separate mghal-admin Cloudflare Worker] -. excluded / separate .-> Next
```

The diagram shows observed code relationships at a high level; it does not claim direct database access from every route or a verified network topology.

## 3. Framework and route organization

- Next.js App Router is rooted at `app/`; no `src/app/` exists.
- `app/layout.tsx` imports global CSS layers and mounts shared navigation/experience components. It reads the `portfolio-locale` cookie server-side and emits site JSON-LD.
- Locale is cookie-driven for many routes; explicit English route segments also exist, including `/en/projects` and `/en/diaries`. This mixed localization model needs a route/alternate audit before route consolidation.
- Core route segments present: `/`, `/about`, `/skills`, `/projects`, `/labs`, `/research`, `/credentials`, `/certificates`, `/photos`, `/contact`, `/diaries`, `/organizations`, `/institutions`, `/posts`, `/edunivora`; dynamic detail segments exist for projects, credentials/certificates, diaries, posts, and organizations. Additional nested localized routes exist.
- `/certificates` currently resolves through a redirect to `/credentials` according to the baseline audit; treat `/credentials` as the active archive pending verification of redirect implementation and SEO.
- `app/api/[...path]/route.ts` exports GET, HEAD, POST, PATCH, DELETE, OPTIONS and sets `dynamic='force-dynamic'`, `runtime='nodejs'`, `maxDuration=15`; it delegates to `handleMghalApiRequest` in `lib/mghal-api-runtime.mjs`.
- `app/diaries/page.tsx` and `app/posts/page.tsx` declare `force-dynamic`; Diaries calls `getDailyPosts(50)`, Posts calls `getPublishedArticles(locale, 50)`.
- Home composes imported project and credential datasets, Credly wallet data, diaries, editorial depth, organizations and institutions. The homepage data graph should be split into static versus dynamic groups before any cache decision.

## 4. Server/client boundaries and state

- Route page files are generally async server entry points; examples read cookies and pass locale to interactive explorers.
- Client islands include `SiteHeader`, `MobileBottomNav`, `SiteExperience`, `SkillsExplorer`, `LabsExplorer`, project explorers, credential center/detail client, Photos gallery, Diaries experience/story rail, About tabs and contact form.
- `SiteHeader` owns theme state in client React state and persists `mghal:theme` in localStorage. It uses pathname/scrollIntoView behavior. Audit first-paint theme flash and keyboard disclosure behavior in browser.
- `SiteExperience` dynamically loads visitor tracking/social engagement scripts in production after load and registers a service worker; audit their payload, privacy, route behavior, and whether all scripts are needed.
- No centralized global state library was confirmed in inspected files; do not introduce one without a demonstrated cross-route state requirement.

## 5. Stylesheet ownership and dependency map

| File | Current responsibility / evidence | Planned ownership |
|---|---|---|
| `public/assets/design-tokens.css` | Brand primitive tokens (documented in existing ownership map) | Canonical brand primitive source |
| `app/mghal-portfolio.css` | Next semantic `--mghal-color-*` mapping and shared shell styles | Canonical semantic mapping for App Router |
| `app/ecosystem-redesign.css` | `--ux-*` compatibility aliases and ecosystem/legacy route refinements | Compatibility bridge only; no independent palette |
| `app/site-experience-v1.css` | Motion/content/shared shell refinements | Experience behavior refinements, consume semantic tokens |
| `app/globals.css` | Broad global/legacy styles and utilities | Legacy global surface; migrate by proven selector dependency |
| `app/home.css` | Homepage-only composition | Home route only |
| `app/certificates/certificate-ui.css` | Credential archive/viewer styling imported globally | Feature-specific ownership; verify scope/leakage |
| `app/projects/projects.css`, `projects-v2.css`, `app/contact/contact.module.css`, `app/institutions/institutions.css`, language and other feature styles | Route/feature styling | Feature-scoped; audit imports and overlap before migration |

Import order in `app/layout.tsx` is confirmed: globals, portfolio, certificate UI, experience v1, ecosystem redesign. This means later global rules may override earlier rules; actual cascade effects require selector/specificity analysis and browser inspection. No CSS file is approved for deletion by this audit.

## 6. Data and API layers

- Local static/typed content examples: `data/projects`, `lib/credentials-data.ts`, `lib/credly-skills-wallet.ts`, research program constants embedded in `app/research/page.tsx`.
- Runtime API adapter: `lib/mghal-api-runtime.mjs`; Next catch-all route delegates to it.
- The route adapter exposes multiple HTTP verbs; inspect authorization, response cache headers, CORS, validation, error mapping and per-endpoint data source before any changes.
- Existing architecture docs identify Neon PostgreSQL as the database. No direct Neon query, schema, index, connection pool, or SQL trace was executed in this phase.
- `/diaries` and `/posts` are confirmed dynamic and data-backed. Other page-level database/API usage has not been exhaustively traced in this pass; do not assume every remaining page is static.
- Admin remains a separate Cloudflare Worker application and is excluded from all public UI work.

## 7. Build, dependencies, and quality tooling

- `package.json` defines Next dev/start/build, `typecheck: tsc --noEmit`, `lint: npm --prefix mghal-backend run lint`.
- Build script runs project scripts/audits and multiple tests before `next build`; the list includes accessibility, navigation, SEO, structured data, sitemap, image optimization, photos, skills, labs, research, certificates, diaries, publishing, API runtime, project pages and About responsiveness.
- Exact dependency versions and all scripts must be read from package.json at execution start; this audit confirmed package file exists and key scripts, not all dependency compatibility.
- Existing CI workflow branch filters were reported in PR #206 description as not including this feature branch; inspect workflow files before claiming CI coverage. No CI run was performed here.

## 8. Confirmed structural issues and opportunities

1. Mixed public Next.js routes and legacy static assets coexist under the same repository/public tree. Ownership and reference mapping are needed before asset cleanup.
2. Multiple global CSS layers load in sequence, with additional route styles; safe consolidation requires selector and import graph evidence.
3. Navigation has many destinations and uses a grouped disclosure change already present in the PR diff; preserve all canonical destinations and validate active state and keyboard behavior.
4. Mixed cookie locale and explicit `/en/*` routes require consistent canonical/hreflang policy.
5. Certificates/Credentials route taxonomy needs explicit canonical ownership; no duplicate archive should be created.
6. Dynamic Diaries/Posts are candidates for data freshness and cache analysis, not immediate static conversion.
7. Home page has a broad component/data composition; assess first-load payload and content priority.
8. Client experience layer includes delayed scripts and service-worker registration; assess performance and privacy implications.

## 9. Not verified in this audit

- Browser rendering at 375px/1440px, actual theme flash, visual regressions, screen-reader output.
- Actual client bundle sizes, network request counts, hydration timings, Web Vitals, Lighthouse.
- Live API response headers, Neon query plans/counts, cache invalidation behavior, production secrets.
- Whether legacy HTML/JS files are referenced by deployed pages or external inbound links.
- Endlover source classification and any institutional affiliation claim.
- Actual image dimensions/weights, PDF delivery behavior, broken asset references in runtime.
- Production route status, deployment identity, CI run status.

## 10. Required next inspection

Before design sign-off, trace all route entrypoints and import graphs; enumerate all `'use client'` modules; inspect runtime API endpoint map and cache headers; scan CSS token/selector definitions and import graph; identify public asset references; inspect workflow branch filters; and confirm content facts from authoritative owner-approved records.

## Current-head CI evidence addendum — 2026-12-21

The source audit above is a historical static snapshot and its statement that no CI run was performed applies to that audit activity. Subsequent current-head CI evidence is now available:

- PR head at the latest captured run: `33634570ee75131b74a1e639a2de3edb356d9f36`.
- Quality workflow [50685660233](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660233) failed at About V2 navigation assertion step 37 after earlier audits, lint, typecheck, build and selected captures passed.
- Projects Center v2 verification [50685660111](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660111) passed.
- The failed script checks all 13 nav anchors while seven secondary anchors are inside a closed More disclosure. Source indicates a test-harness defect; actual visible clipping remains unproven. PE-041/PE-046 track correction and evidence resilience.
- This CI result does not complete the full runtime/component/API dependency inventory or prove live performance.

## Current source/CI result — `5580214b26e3f83b9a154708775f860ccddb13a6`

Quality workflow [50687258804](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258804) failed at About V2 acceptance step 37; Projects Center v2 verification [50687258806](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258806) passed. The same source-confirmed test-harness defect remains; visible clipping is not established. This does not complete runtime API, route, cache, component-dependency or performance verification.
