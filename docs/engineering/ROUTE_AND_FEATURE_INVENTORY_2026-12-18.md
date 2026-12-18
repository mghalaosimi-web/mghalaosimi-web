# M.GH.AL — Route and Feature Inventory

**Snapshot:** 2026-12-18  
**Source branch:** `main` at `23854200ebc3eb8ae3a48abe0a213a1d1ac50af4`  
**Status:** Source inventory; runtime acceptance is tracked separately.

## 1. Application route files

Current main contains 23 App Router page/route files:

| Route | Source | Main responsibility |
|---|---|---|
| `/` | `app/page.tsx` | Public homepage |
| `/about` | `app/about/page.tsx` | Professional identity and biography |
| `/contact` | `app/contact/page.tsx` | Public contact form |
| `/projects` | `app/projects/page.tsx` | Project catalogue |
| `/projects/[slug]` | `app/projects/[slug]/page.tsx` | Project detail |
| `/en/projects` | `app/en/projects/page.tsx` | English project catalogue |
| `/en/projects/[slug]` | `app/en/projects/[slug]/page.tsx` | English project detail |
| `/organizations` | `app/organizations/page.tsx` | Organization directory |
| `/organizations/[slug]` | `app/organizations/[slug]/page.tsx` | Organization detail |
| `/organizations/edunivora` | `app/organizations/edunivora/page.tsx` | Legacy redirect route |
| `/institutions` | `app/institutions/page.tsx` | Institutional profiles |
| `/edunivora` | `app/edunivora/page.tsx` | Independent initiative profile |
| `/credentials` | `app/credentials/page.tsx` | Credential catalogue |
| `/credentials/[slug]` | `app/credentials/[slug]/page.tsx` | Credential detail |
| `/certificates` | `app/certificates/page.tsx` | Legacy credential archive alias |
| `/certificates/[slug]` | `app/certificates/[slug]/page.tsx` | Legacy credential detail alias |
| `/skills` | `app/skills/page.tsx` | Skills explorer |
| `/research` | `app/research/page.tsx` | Research portfolio |
| `/labs` | `app/labs/page.tsx` | Technical labs |
| `/photos` | `app/photos/page.tsx` | Photo gallery |
| `/diaries` | `app/diaries/page.tsx` | Diaries/stories |
| `/language/[locale]` | `app/language/[locale]/route.ts` | Locale switch route |
| `/api/[...path]` | `app/api/[...path]/route.ts` | API catch-all |

## 2. Static HTML footprint

The current main tree contains **70 tracked `.html` files**. This includes legacy public pages, static project detail documents, resume pages, offline/error documents and the admin shell.

Relevant current static admin files:
- `public/admin/index.html`
- `public/admin/messages/index.html`
- `public/assets/admin.js`
- `public/assets/admin-messages.js`
- `public/assets/admin.css`

There is no `app/admin/page.tsx` in current main. PR #41 proposes a larger static-to-React transition but is substantially divergent and must not be adopted wholesale.

The hybrid routing/SEO model requires a route-by-route classification:
- App Router route.
- Static HTML document.
- Vercel redirect.
- Middleware/locale rewrite.
- Generated project page.
- API endpoint.
- Legacy alias.

## 3. Source-of-truth map observed in current main

| Content domain | Current source | DB/API integration |
|---|---|---|
| Projects | `data/projects.ts` | Current public project API exists, but the catalogue UI remains code-backed |
| Organizations | `data/organizations.ts` | No organizations resource in current public/admin generic allow-lists |
| Institutions | `app/institutions/page.tsx` | Profile copy and facts are embedded in the page |
| Credentials | `lib/credentials-data.ts` | Current public/admin certificate resource exists; catalogue remains code-backed |
| Skills | Existing skills page/data and DB resource | Field-level canonical mapping needs audit |
| Identity | `identity_profiles`, public API and page copy | Hybrid |
| Education | `education`, public API and page copy | Hybrid |
| CV | `public/resume.html`, `public/en/resume.html` and static resume scripts | Static/hybrid; DB section integration is not in current main |
| Research | `app/research/page.tsx` | Data source and CMS workflow need explicit verification |
| Labs | `app/labs/page.tsx` | Data source and CMS workflow need explicit verification |
| Diaries | `daily_posts` and dedicated API routes | Database-backed read/write path exists; admin editorial workflow needs acceptance |
| Media | `media` PostgreSQL blob storage | Functional endpoints exist; object-storage target not decided |

## 4. Admin feature coverage — source inventory

Current main's generic content CRUD allow-list contains:
- projects
- certificates
- articles
- skills
- education
- achievements
- identity
- technologies

Separate admin endpoints exist for:
- bootstrap and authentication
- users and role management
- media
- dashboard
- followers
- contact inbox
- comments moderation
- analytics

The static admin shell and APIs must be tested together. A visible form or a route handler alone does not prove a complete CMS workflow.

## 5. Missing public/admin catalog contracts

Current main does not expose the new Staging catalog tables through its generic public/admin resource maps:
- organizations
- organization_repositories
- institutions
- institution_people
- institution_repositories
- resume_sections
- profile_links
- credly_skill_wallet
- learning_progress

These are explicit integration gaps, not a reason to add another set of duplicated tables. Reconcile the unmerged catalog branch first.

## 6. Live production route observations

Read-only extraction on the canonical domain succeeded for Home, About, Projects, Organizations, EduNivora, WAYNAH detail, Credentials, credential detail, Skills, Research, Labs, Diaries and English Projects. The `/institutions` route returned 404 despite its presence in current main. This is a confirmed deployment mismatch requiring a route-specific investigation; no cause is assumed.

Health and readiness endpoints returned healthy database status. Owner bootstrap status confirms an existing owner and no rotation requirement; no authentication attempt was made.

## 7. Acceptance requirements per route

For each route, record:
- canonical URL and locale pair;
- source module and source of truth;
- server/client rendering mode;
- public/private classification;
- metadata, canonical and hreflang;
- API dependencies;
- loading, empty and error states;
- accessibility and responsive behavior;
- test ID and latest evidence;
- legacy aliases and redirect behavior.

**This is a route/source inventory, not a statement that all routes are functionally accepted.**

## 2026-12-18 route/host verification addendum

- Live routes checked in the current public deployment include /, /about, /credentials, /projects, /research and /diaries (HTTP 200); /institutions returned HTTP 404 although app/institutions/page.tsx exists on current main.
- /profile redirects to /; /certificates redirects to /credentials. However, /credentials/[slug] detail pages currently emit /certificates/[slug] canonical URLs. This route-level canonical mismatch remains a Phase 0 finding for the planned SEO/route workstream.
- The independent static admin origin https://mghal-admin.m-gh-alaosimi.workers.dev/ returns the Arabic admin entry page and noindex,nofollow,noarchive. Requests to /api, /api/health and /login return 404. Authenticated login, CORS, RBAC and CRUD are not verified.
