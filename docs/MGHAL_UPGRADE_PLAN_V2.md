# M.GH.AL — Upgrade Plan V2

> **HISTORICAL PLANNING SNAPSHOT (2026-12-03):** Retained for historical traceability. Implementation of these phases has largely advanced on `main` (App Router `/credentials/[slug]`, `/diaries`, `/photos`, `MobileBottomNav`), and canonical governance is superseded by [`M.GH.AL_MASTER_ENGINEERING_ROADMAP.md`](../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md) (v2.0.0) and [`docs/engineering/AUTONOMOUS_COMPLETION_MASTER_REGISTER.md`](engineering/AUTONOMOUS_COMPLETION_MASTER_REGISTER.md).

**Status:** Documentation and read-only reconnaissance only — awaiting owner approval  
**Prepared:** 2026-12-03  
**Repository:** `mghalaosimi-web/mghalaosimi-web`  
**Default branch inspected:** `main`  
**Production origin:** `https://mghalaosimi-web.vercel.app`

> This document records the requested additive upgrade plan and the findings visible in the inspected repository snapshot. No application code, routes, assets, database objects, environment variables, deployment settings, or Search Console settings were changed during this inspection. Implementation is explicitly blocked pending approval.

---

## 1. Executive summary

The current repository is a hybrid application: a Next.js 15 App Router application coexists with a substantial legacy/static HTML site under the repository root and `public/`, plus a PostgreSQL-backed API implementation under `mghal-backend/`. The active Next.js public routes are implemented under `app/`; the static public output, legacy documents, project pages, sitemap and robots files also remain part of the deployed artifact.

The requested upgrade is feasible as an additive programme, but two route/database assumptions must be reconciled before implementation:

1. **Certificates route discrepancy:** the active native Next.js page is `/credentials` (`app/credentials/page.tsx`). The repository's `vercel.json` explicitly redirects `/certificates` and `/certificates.html` to `/credentials`; the current sitemap and SEO tests list `/credentials`, not `/certificates`. Therefore the supplied list of nine currently indexed paths is not an accurate description of the current repository's canonical route set. Existing redirect behaviour must not be removed casually. The upgrade must preserve `/credentials` and its existing legacy redirects unless a separately approved migration strategy proves otherwise.
2. **Prisma discrepancy:** the inspected repository does not contain a Prisma schema or Prisma dependency in the root `package.json`. The current database integration is a Node PostgreSQL adapter using `pg` and SQL migrations under `mghal-backend/postgres/`. The existing Neon database must be treated as a live, non-destructive PostgreSQL database. Do not introduce Prisma merely because it appears in the request's project description; first confirm whether Prisma exists in a different branch or external deployment configuration.

The repository already contains meaningful SEO infrastructure: page-level `generateMetadata()` implementations, shared canonical/hreflang helpers, a Person/ProfilePage/WebSite JSON-LD graph, a static XML sitemap with bilingual alternates, permissive robots files, and automated SEO/sitemap/structured-data tests. These should be extended, not replaced.

---

## 2. Scope and hard constraints

### 2.1 Additive route-tree policy

The following user-designated routes are protected from deletion or renaming:

- `/`
- `/about`
- `/skills`
- `/projects`
- `/labs`
- `/research`
- `/certificates`
- `/photos`
- `/contact`

**Repository reality to preserve:** the native credentials route is currently `/credentials`, while `/certificates` is configured as a permanent redirect to `/credentials`. Existing English counterparts and all other public legacy routes must also be inventoried before any routing changes. Do not convert a redirect into a new page, change a canonical, or remove an old URL without explicit approval and a Google-indexing migration plan.

Proposed additive public routes:

- `/diaries` — public diary and update listing.
- `/certificates/[slug]` — one detail page per verified credential, with stable slugs and a controlled fallback for unknown slugs.
- Optional locale equivalents only after a clear bilingual route design is approved.

The new pages must be linked from relevant existing pages and navigation without replacing established destinations.

### 2.2 Search/indexing protection

- Preserve current canonical URLs, localized alternates/hreflang, metadata, Open Graph, Twitter metadata, and the site-wide Person / ProfilePage / WebSite JSON-LD graph.
- Preserve the official origin `https://mghalaosimi-web.vercel.app`.
- Add new public URLs to the sitemap without dropping existing entries or changing the canonical destination of existing URLs.
- Public content must be server-rendered and available in the initial HTML response. Client components may provide interactions, but must not be the only source of indexable text.
- New detail routes must provide server-side `generateMetadata()`, unique title/description/canonical/social metadata, and appropriate structured data.
- Keep crawl access open for public pages. Do not add blanket `noindex`, disallow rules, or authentication barriers to public routes.
- Keep admin/private endpoints and private user content out of the public sitemap and search index.
- Validate rendered production HTML and HTTP status/redirect chains in addition to source-code inspection.

### 2.3 Database and deployment safety

- No Neon reset, branch reset, table deletion, data deletion, destructive migration, or production migration without separate explicit approval.
- Any future schema change must be additive: new tables/columns/indexes/constraints where safe, backward-compatible reads/writes, documented rollback considerations, and verified migration ledger state.
- Existing API contracts, authorization, sessions, RBAC, rate limiting, audit logging, and production connection isolation must remain intact.
- No change to production secrets, database target, Vercel project/domain, or deployment configuration in this documentation-only step.
- Every implementation phase gets its own execution brief, test report, and approval gate. Run `npm run build` before moving to the next phase.

### 2.4 Visual and interaction constraints

- Default theme remains dark: navy `#0B1220`, quiet gold `#D4AF37`.
- Optional light theme: white `#FFFFFF`, royal navy `#0F2958` / `#1E3A8A`, amber `#E5850A`; no green.
- No public sidebar. A sidebar is permitted only inside the administration interface.
- Mobile bottom navigation is mobile-only (`md:hidden` or equivalent), with history-aware back behaviour and theme toggle.
- Preserve the real personal portrait and current hero identity unless a separate approved visual change specifies otherwise.

---

## 3. Initial repository reconnaissance

### 3.1 Repository and application layout

The default branch is `main`. The inspected tree contains (non-exhaustive functional map):

| Area | Current repository paths | Notes |
|---|---|---|
| Next.js App Router | `app/page.tsx`, `app/layout.tsx`, `app/about/`, `app/skills/`, `app/projects/`, `app/labs/`, `app/research/`, `app/credentials/`, `app/photos/`, `app/contact/` | Current native page implementations |
| Shared UI | `app/components/`, `components/`, `app/globals.css`, `app/mghal-portfolio.css` | Header, search, site experience and shared styles |
| SEO | `lib/seo.ts`, `lib/seo-paths.mjs`, `lib/structured-data.ts` | Metadata helpers and site JSON-LD |
| Static public site | root-level legacy HTML plus `public/` | Must be considered when auditing duplicate routes/assets |
| Sitemap/robots | `public/sitemap.xml`, root `sitemap.xml`, `public/robots.txt`, root `robots.txt` | Static files, not App Router metadata routes |
| API | `app/api/[...path]/route.ts`, `lib/mghal-api-runtime.mjs`, `mghal-backend/` | Vercel/Next route handler and shared backend |
| PostgreSQL | `mghal-backend/postgres/`, `mghal-backend/node/postgres-adapter.mjs` | SQL migrations and `pg` adapter |
| Quality checks | `scripts/`, `.github/workflows/` | SEO, sitemap, structured data, navigation, media, accessibility, API tests |
| Project documentation | `docs/seo/`, `docs/database/`, `docs/engineering/`, `docs/recovery/` | Prior audit and operational records |

The tree contains a large set of legacy/static HTML files and duplicated asset locations. Any future clean-up must distinguish deployed public resources from source archives and must not remove files merely because their names look duplicated.

### 3.2 Next.js and build pipeline

The root package uses Next.js `15.5.29`, React `19.1.2`, TypeScript `5.8.3`, and `pg`. The build script performs project-page generation, legacy-link normalization, multiple audits/tests, and finally `next build`. This is an extensive pre-build pipeline; any new feature must keep its tests compatible with the existing checks.

The repository contains `middleware.ts`, `next.config.ts`, and `vercel.json` routing/redirect logic. Routing changes therefore require checking all three, as well as generated/static pages and sitemap tests, to avoid redirect loops or unintended route shadowing.

### 3.3 Current native routes and the certificates naming issue

Observed native route folders:

- `app/` → homepage
- `app/about/`
- `app/skills/`
- `app/projects/` and `app/projects/[slug]/`
- `app/labs/`
- `app/research/`
- `app/credentials/`
- `app/photos/`
- `app/contact/`

There is no `app/certificates/` directory in the inspected tree. `vercel.json` contains 301 redirects from `/certificates` and `/certificates.html` to `/credentials` (and equivalent English routes). The sitemap test explicitly expects `/credentials` and `/en/credentials`, and the SEO audit maps the legacy `certificates.html` file to the credentials canonical.

**Required resolution before Phase 1:** treat `/credentials` as the current canonical certificates archive unless the owner confirms that the intended protected indexed URL is genuinely `/certificates`. The safe default is to preserve the existing redirect and canonical architecture, and to build certificate details beneath the current canonical namespace (`/credentials/[slug]`) or obtain explicit approval for a different URL strategy. The requested literal `/certificates/[slug]` is not safe to implement blindly because it conflicts with the current permanent redirect.

### 3.4 Metadata, canonical and hreflang

Observed implementation:

- `app/layout.tsx` defines `metadataBase`, site-wide title template, default description, keywords, authors, canonical `/`, Open Graph profile metadata, Twitter metadata, and `robots: { index: true, follow: true }`.
- Individual App Router pages define `generateMetadata()` and unique page titles/descriptions.
- `lib/seo.ts` centralizes localized alternate links and social metadata.
- `lib/seo-paths.mjs` maps Arabic/English route pairs, including `/certificates` to the `/credentials` canonical pair.
- The homepage has a locale-aware `generateMetadata()`; other native routes also provide route-specific metadata.
- Some page metadata uses locally assembled Open Graph URLs while other pages use the shared helper. Future work should normalize through the shared helper without changing resulting canonical URLs.
- Root layout metadata has a default canonical of `/`; verify the final rendered HTML of every route to ensure route-level metadata correctly overrides it and there is exactly one canonical link.

Initial source inspection did not establish a sitewide duplicate-title or duplicate-description defect. Existing automated SEO audit logic checks static HTML pages for a single canonical, a description, required Open Graph fields, Twitter card, hreflang, and JSON-LD parseability. It also checks sitemap coverage. The test suite must be run on the exact implementation snapshot before declaring these checks passed.

### 3.5 JSON-LD / structured data

`lib/structured-data.ts` currently emits a shared graph containing:

- `Person` with the profile identity, alternate names, ORCID, job title, image, affiliation, `sameAs`, and `knowsAbout`.
- `ProfilePage` with the Person as `mainEntity`.
- `WebSite` with the Person as publisher.

The graph is serialized in `app/layout.tsx` as `application/ld+json`, with escaping for the less-than character. The credentials page has its own structured credential data path and the projects feature has a `SoftwareSourceCode` helper.

Do not replace the shared graph. Extend it carefully and validate structured data after rendering. Each future credential detail should use a semantically appropriate `EducationalOccupationalCredential` entity (with issuer, date, identifier and verification URL only where substantiated), and reference the same canonical person identity. Diary entries should use an appropriate article/post schema only when the content actually qualifies; avoid emitting fabricated dates, locations, authors, or claims.

### 3.6 Robots and sitemap

Observed repository state:

- `public/robots.txt` and root `robots.txt` both contain `User-agent: *`, `Allow: /`, and the official sitemap URL.
- `public/sitemap.xml` and root `sitemap.xml` are checked for byte-for-byte equality by `scripts/test-sitemap.test.mjs`.
- The inspected tree contains no `app/robots.ts` or `app/sitemap.ts`; sitemap and robots are currently static-file based.
- The sitemap includes bilingual routes and hreflang alternates, project detail URLs, legacy static pages, photos and credentials. Automated tests assert the current route inventory and image URLs.
- The current sitemap test explicitly expects `/credentials` and `/en/credentials`, not `/certificates`.

The safest implementation is to preserve the current sitemap generation/source-of-truth contract. If moving to `app/sitemap.ts` is proposed, it must be a separately reviewed migration that preserves every currently valid URL, alternate, image entry and test expectation. Do not allow both static and dynamic sitemap endpoints to compete or return inconsistent XML.

### 3.7 Database / Prisma verification

The inspected root `package.json` has `pg` but no `prisma` or `@prisma/client` dependency. The inspected repository tree has no `prisma/schema.prisma` or `prisma/` directory. The active backend contains a PostgreSQL adapter and SQL migration files under `mghal-backend/postgres/`; separate historical migration files also exist under `mghal-backend/migrations/`.

Existing database audit documentation records a Neon PostgreSQL 17 database named `mghal_portfolio`, 29 public base tables at the time of inspection, and a nine-entry migration ledger through `0009_contact_inbox_permissions`. It also records split migration-source locations and a duplicate `0006` filename across migration folders as maintainability concerns. Those records are documentary evidence from the earlier audit, not a fresh live query performed during this task.

**No database connection, SQL query, migration, or schema write was performed in this task.** Before a diaries schema is designed, re-read the authoritative migration runner and current migration ledger using read-only Neon access. Confirm the canonical migration directory and current production schema before drafting any migration. Do not infer that Prisma manages the current database.

---

## 4. Initial indexing-blocker and technical SEO findings

Severity describes risk/priority, not proof that Google has already removed a page from its index.

| ID | Finding | Evidence / confidence | Risk | Planned treatment |
|---|---|---|---|---|
| SEO-01 | The stated protected `/certificates` URL is currently a 301 redirect to `/credentials`, not a native canonical page. | Confirmed in `vercel.json`, `lib/seo-paths.mjs`, sitemap tests and credentials route. | **High — route/canonical mismatch with the supplied requirement.** | Preserve current behaviour until owner resolves the canonical URL decision. Never create a redirect loop or silently switch canonicals. |
| SEO-02 | Sitemap/robots are duplicated static files at repository root and under `public/`. | Confirmed in tree and sitemap test equality assertion. | Medium — future edits can drift or fail build checks. | Keep both copies synchronized or migrate to one generated source only with an explicit, tested plan. |
| SEO-03 | No App Router sitemap/robots metadata route exists in the inspected tree. | Confirmed by complete tree path inventory. | Low/Medium — not an indexing blocker by itself; static files are valid. | Do not migrate solely for modernity. Extend current static sitemap generation or separately approve a dynamic migration. |
| SEO-04 | The last documented Search Console snapshot is not fully current with the production release. | `docs/seo/indexing-report.md` and `docs/seo/seo-audit.md` dated 2026-12-03 report that GSC sitemap data/crawl dates lag the latest deployment; `/photos` and `/labs` were “URL is unknown to Google”. | Medium — discovery/recrawl pending, not evidence of a robots/noindex block. | Re-submit the current sitemap through Search Console UI if available; inspect key URLs after Google recrawls. Do not claim indexing until GSC confirms it. |
| SEO-05 | Current robots rules are permissive and do not show an accidental disallow/noindex directive. | Both robots files say `Allow: /`; root layout metadata says index/follow. | No blocker detected in source. | Retain crawl access; check production response headers and rendered meta robots during each release. |
| SEO-06 | Existing static SEO audit is substantial but does not establish that all native App Router routes have unique rendered metadata. | Audit code walks static HTML under `public/`; comments delegate Next.js route checks to other tests. | Medium — coverage gap unless native route output is separately checked. | Add rendered-route metadata assertions for all protected and new native routes. |
| SEO-07 | No source-level proof of a global duplicate title/description issue was found in the inspected native page metadata. | Route files inspected show distinct titles/descriptions; full rendered-output crawl was not run. | Unconfirmed / not currently a finding. | Run a production crawl and duplicate metadata report before changing metadata. |
| SEO-08 | Internal 404s, redirect loops and all production image responses were not exhaustively tested in this read-only source review. | No full HTTP crawl or browser test was run in this task. | Unconfirmed / cannot be labelled a current defect. | Run a route-by-route HTTP crawl, resolve every internal href/src, check redirects and image status codes before Phase 1. |
| SEO-09 | Photo gallery source defines 12 entries with Arabic and English alt text; the documented media audit says all 12 files existed in the inspected branch. | `app/photos/page.tsx`, `docs/engineering/credentials-and-media-audit.md`. | No missing-alt/missing-file blocker confirmed. Some alt text is broad (e.g. generic July archive descriptions). | Human-review every image; improve alt text to describe visible content, not keywords; verify production asset URLs before any deduplication. |
| SEO-10 | Legacy/static and Next.js route layers coexist and can shadow one another. | Root HTML pages, `public/`, rewrites, middleware and Vercel redirects coexist. | Medium — route collision/redirect regressions possible during additive work. | Maintain a route contract and test all old and new routes at HTTP level after every phase. |
| DB-01 | Current project source does not show Prisma as the database ORM. | Root package and complete tree show `pg` and SQL migrations, no Prisma schema/dependency. | High for implementation assumptions; not a Google indexing blocker. | Design diary persistence against the verified current PostgreSQL adapter/migration system, or obtain evidence of a separate Prisma layer before using it. |
| DB-02 | Migration files are split across two directories and the 0006 identifier is duplicated. | Existing `docs/database/migration-status.md`. | Medium — risk of migration ordering/source-of-truth confusion. | Confirm authoritative runner and checksums before authoring any additive diary migration. |

### What is not currently established

This source review did **not** prove any of the following: a current sitewide `noindex` directive, a robots disallow affecting the protected public routes, a live broken internal link, a live redirect loop, a missing photo asset, or a sitewide duplicate-title/description defect. These remain explicit verification tasks, not asserted defects.

The existing SEO documentation reports a strong recent search snapshot (54 clicks, 117 impressions, 46.15% CTR and average position 2.91 for 2026-11-03 through 2026-11-30), but the figures are historical Search Console data and should not be represented as current real-time performance.

---

## 5. Agreed product and UX upgrade plan

### Phase 0 — Baseline, route contract and safety gates

**Goal:** establish a reproducible baseline before feature work.

1. Record the exact production commit, Vercel deployment and default-branch commit used for the release.
2. Inventory all native, static, localized, redirected and legacy routes, including their HTTP status, final destination and canonical.
3. Resolve the `/certificates` versus `/credentials` naming discrepancy with the owner.
4. Capture current sitemap URL set and XML hash; preserve all current URLs and alternate links.
5. Run the existing `npm run build` and record the full result before implementation; do not modify application code as part of the baseline.
6. Capture read-only database schema/migration status and identify the authoritative migration runner.
7. Produce a route/metadata/image baseline report and a production redirect/404 crawl.
8. No code, schema or deployment changes in this phase.

**Exit gate:** owner accepts the route contract, baseline evidence and any pre-existing blockers.

### Phase 1 — Shared mobile shell and engagement simplification

**Goal:** improve navigation and remove repeated engagement UI without affecting indexable content.

- Add mobile-only fixed bottom navigation with safe-area padding and active-route indication.
- Add history-aware back: use browser history only when a meaningful same-site history entry exists; otherwise fall back to a safe parent/home destination. Never create a back loop.
- Add an accessible light/dark toggle while retaining dark as the default and persisting preference without making page content dependent on client hydration.
- Keep public navigation free of a sidebar.
- Audit all nine user-protected page destinations plus the actual credentials canonical route for repeated follow/follow-up blocks.
- Retain the compact follow/engagement widget only on approved surfaces: home, photos, and contact; remove duplicate repeated blocks elsewhere only after confirming they are not unique page content or required interactions.
- Keep anonymous quick-follow as the default; reveal the name field only when “follow by name” is explicitly selected.
- Preserve existing API endpoints, identity rules, anti-abuse controls, and engagement counts.

**Acceptance:** mobile/desktop navigation tests; keyboard and screen-reader checks; hydration test; all old URLs still return their baseline status/canonical; `npm run build` passes.

### Phase 2 — Homepage stories and compact engagement

**Goal:** retain the current identity hero and improve content discovery.

- Preserve the real portrait, hero background and existing statistics.
- Add a compact follow/like strip with like, “like very much”, follower count and quick follow/by-name options.
- Add circular story entry points directly below the hero: diaries, credentials/certificates, photos and WAYNAH.
- Add a small latest diaries/posts preview with like, save and share actions.
- Keep primary profile text and important links server-rendered; interactive controls may hydrate independently.
- Use descriptive accessible labels and meaningful destinations; story circles must link to crawlable pages rather than hide the only content in a client-only overlay.

**Acceptance:** homepage metadata and JSON-LD remain valid; page source contains meaningful text and links; mobile performance and accessibility checks pass.

### Phase 3 — Credentials archive and individual credential pages

**Goal:** improve scanability and give verified credentials their own discoverable pages.

- First resolve canonical namespace. Safe default is to keep `/credentials` as the archive and preserve `/certificates → /credentials` redirect.
- Replace oversized archive cards with compact cards: badge/preview, credential title, issuer, date, details link, issuer verification link, save and like actions.
- Add issuer filters with crawlable links only if filter states represent meaningful indexable pages; otherwise keep filters client-side and do not generate thin URLs.
- Add a full-screen “view as stories” experience without making the archive content inaccessible to crawlers.
- Add one detail page per verified credential using stable, unique slugs.
- Each detail page must include server-rendered credential facts, issuer, awarded date, evidence/verification link, available original certificate file, meaningful image alt text, breadcrumbs, internal links and `generateMetadata()`.
- Add credential-specific JSON-LD using `EducationalOccupationalCredential` only for verified facts. Do not inflate the 26-record inventory or treat duplicate source files/previews as separate credentials.
- Generate sitemap entries for every public detail page and its locale version only where a real translated page exists.
- Do not publish private identifiers or unverified claims.

**Acceptance:** all existing credential cards remain represented; detail pages have unique metadata/canonical/structured data; no orphan pages; every asset and verification link is checked; sitemap contains all details and preserves the old URL set; `npm run build` passes.

### Phase 4 — Photo gallery organization and stories viewer

**Goal:** improve discovery and remove visual duplication safely.

- Split the gallery into two clear filters: personal photographs and identity/project artwork.
- Add “play as stories” full-screen viewer with previous/next/close controls, keyboard support, focus management, and a like action per image.
- Visually review the proposed near-duplicate M.GH.AL posters and repeated brown-jacket portrait references.
- Before hiding/archiving any image, record the exact source path, all current public URLs and any pages/sitemap entries referencing it.
- Prefer removing duplicate display references while retaining the underlying original asset and URL. If a file must be retired, use an explicit replacement/redirect strategy where technically applicable and verify no remaining page, JSON-LD, sitemap, social card or external link points to a missing asset.
- Improve generic alt text based on the actual visible image, not guesses.

**Acceptance:** all retained images return 200 in production; no broken references; meaningful alt text; story viewer works by keyboard and touch; original URLs are preserved or handled by an approved plan.

### Phase 5 — Diaries module and persistence

**Goal:** introduce a new public content branch without changing the existing profile routes.

- Add `/diaries` as a public, server-rendered listing page.
- Diary content fields: title (optional if short update), body, image/media reference, tags, location (optional and user-entered/verified), publication state, publication timestamp, locale, author reference, and created/updated timestamps.
- Add create/edit/publish/archive controls only in the administration interface; no public sidebar.
- Add safe public reactions, saves and share links using existing engagement patterns where compatible.
- Define moderation, validation, rate limiting, image upload constraints, visibility states, and anti-spam protections before release.
- Use the current PostgreSQL adapter and verified migration runner. Any new tables/indexes must be additive and backward compatible. No reset or deletion.
- Add public metadata and appropriate Article/BlogPosting structured data only for published content with real publication dates and attributable authors.
- Include only published, indexable diary pages in sitemap. Draft, private, preview and admin content must be excluded.
- Use stable slugs and avoid changing them after publication; plan redirects if a slug must change.

**Acceptance:** API authorization and validation tests; public listing/detail render on server; no private content leakage; migration ledger and rollback notes reviewed; sitemap includes only published content; `npm run build` passes.

### Phase 6 — Final SEO verification and controlled release

- Run all existing quality scripts and the complete `npm run build`.
- Crawl every protected route, new route, locale alternate, static legacy route and project detail.
- Verify status codes, redirect destinations, canonical uniqueness, hreflang reciprocity, title/description uniqueness, robots meta/header, Open Graph, Twitter metadata and JSON-LD parseability.
- Resolve every internal link and image URL; record intentional external links separately.
- Compare sitemap URL set to the pre-upgrade baseline; verify no old URL disappeared unintentionally.
- Validate structured data with Google's Rich Results Test / Schema Markup Validator as appropriate.
- Verify mobile rendering, Core Web Vitals field data when available, accessibility and hydration.
- Deploy only after approval; monitor Vercel deployment and production smoke tests.
- In Google Search Console, submit the current sitemap and request indexing for selected new/updated URLs if the interface permits. Record request status; never claim Google has indexed a URL until inspection confirms it.
- Observe recrawl and canonical consolidation over time.

**Release gate:** all tests pass, route/canonical contract is preserved, no critical 404/redirect/noindex issue remains, database migration is additive and reviewed, and owner authorizes release.

---

## 6. Route and sitemap preservation matrix

| Existing URL family | Current repository evidence | Policy |
|---|---|---|
| `/` | Native homepage; included in sitemap | Preserve |
| `/about` | Native route; bilingual alternate | Preserve |
| `/skills` | Native route; bilingual alternate | Preserve |
| `/projects` and `/projects/[slug]` | Native listing/detail routes plus legacy static project pages | Preserve every published slug and locale URL |
| `/labs` | Native route; bilingual alternate | Preserve |
| `/research` | Native route; bilingual alternate | Preserve |
| `/certificates` | 301 redirect to `/credentials`; not a current sitemap canonical | Preserve redirect unless explicitly approved otherwise |
| `/credentials` | Native archive; included in sitemap and GSC audit records | Preserve canonical and archive content |
| `/photos` | Native route; 12 gallery entries | Preserve |
| `/contact` | Native route; bilingual alternate | Preserve |
| `/diaries` | New route | Add only |
| `/credentials/[slug]` or approved alternative | New detail route family | Add only after canonical namespace approval |

All current sitemap URLs, not merely the nine routes listed by the owner, are protected during the upgrade. This includes bilingual routes, project detail URLs, and existing static public pages.

---

## 7. Required verification checklist

### Before any implementation
- [ ] Confirm the protected certificates URL/canonical decision.
- [ ] Capture current production route status and redirect chain.
- [ ] Save baseline sitemap URL list and compare with both checked-in copies.
- [ ] Run the full existing build/test pipeline and preserve logs.
- [ ] Verify current public HTML metadata on all native routes.
- [ ] Crawl internal links and all referenced image assets.
- [ ] Inspect actual deployed robots/sitemap responses.
- [ ] Confirm current Neon schema and migration ledger read-only.
- [ ] Confirm the authoritative SQL migration directory/runner.
- [ ] Review photo duplicates visually before deciding archive/hide actions.

### For every implementation phase
- [ ] Separate phase prompt and bounded file scope.
- [ ] No route deletion/rename or destructive schema operation.
- [ ] Update tests with the feature.
- [ ] Run relevant focused tests.
- [ ] Run `npm run build`.
- [ ] Compare protected route status/canonical/sitemap against baseline.
- [ ] Review diff and deployment impact before owner approval.

### Final release
- [ ] Production smoke test passes.
- [ ] No internal 404 or redirect loop.
- [ ] No accidental noindex/disallow on public routes.
- [ ] Canonicals and hreflang are correct and reciprocal.
- [ ] Unique titles/descriptions for indexable pages.
- [ ] JSON-LD validates and matches visible content.
- [ ] All public images return successfully and have appropriate alt text.
- [ ] Sitemap retains all old URLs and adds all eligible new URLs.
- [ ] Database schema/migrations are non-destructive and reviewed.
- [ ] Owner explicitly approves production release.
- [ ] Search Console follow-up is recorded accurately.

---

## 8. Approval required

This document is a plan, not permission to implement the plan.

**No Phase 1 work has started.** No code has been modified, no route has been created, no asset has been deleted, no migration has been authored or run, no database has been reset, and no production deployment or Search Console action has been performed.

The first decision required from the owner is the certificates URL policy:

- **Option A (safe default):** keep `/credentials` as the canonical archive and preserve `/certificates` as a permanent redirect; create details under `/credentials/[slug]`.
- **Option B:** retain `/certificates` as a distinct canonical route only after an explicit migration plan for the current redirect, sitemap, hreflang, internal links and Google canonical signals.

After the route decision and approval of this plan, Phase 1 can be prepared and executed as a separate bounded change.
