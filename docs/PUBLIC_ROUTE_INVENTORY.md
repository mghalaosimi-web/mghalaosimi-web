# Public Route Inventory — M.GH.AL

**Snapshot:** `feat/public-experience-two-day-plan-2026-12-20`  
**Purpose:** Source-backed inventory for PE-001. This is a route and canonicalization inventory, not a claim that every localized URL is currently implemented or returns 200 in production.

## 1. Route ownership

| Visitor-facing route | Source owner | Route class | Navigation group | Notes |
|---|---|---|---|---|
| `/` | `app/page.tsx` | Static entry / dynamic content composition | Primary | Official homepage; no standalone `/profile` route is intended. |
| `/about` | `app/about/page.tsx` | Static editorial | Primary | About experience and biography tabs. |
| `/skills` | `app/skills/page.tsx` | Static interactive explorer | Primary | Evidence-led skill taxonomy. |
| `/projects` | `app/projects/page.tsx` | Directory | Primary | Project center. |
| `/projects/:slug` | `app/projects/[slug]/page.tsx` | Dynamic detail | Primary-context | Slug detail route. |
| `/research` | `app/research/page.tsx` | Editorial / publication states | Primary | Must distinguish proposed vs published work. |
| `/contact` | `app/contact/page.tsx` | Form / contact | Primary | Contact flow. |
| `/posts` | `app/posts/page.tsx` | Dynamic listing | Secondary (not in header More today) | Not one of the seven current More destinations. |
| `/posts/:slug` | `app/posts/[slug]/page.tsx` | Dynamic detail | Secondary | Article content; locale parity needs verification. |
| `/organizations` | `app/organizations/page.tsx` | Directory | More | Organization directory. |
| `/organizations/:slug` | `app/organizations/[slug]/page.tsx` | Dynamic detail | More | Canonical alternate helper currently specializes two approved organization slugs. |
| `/organizations/edunivora` | `app/organizations/edunivora/page.tsx` | Dedicated detail | More | Dedicated route takes precedence for this path. |
| `/institutions` | `app/institutions/page.tsx` | Directory | More | Separate from organizations; do not imply accreditation/affiliation. |
| `/labs` | `app/labs/page.tsx` | Interactive experiments | More | Experimental work, not production project status. |
| `/credentials` | `app/credentials/page.tsx` | Credential archive | More | Current archive owner. |
| `/credentials/:slug` | `app/credentials/[slug]/page.tsx` | Dynamic detail | More | Credential detail. |
| `/certificates` | `app/certificates/page.tsx` | Compatibility route | Legacy alias | SEO helper maps to `/credentials`; verify redirect/canonical behavior before removal. |
| `/certificates/:slug` | `app/certificates/[slug]/page.tsx` | Compatibility detail | Legacy alias | Keep until inbound references are proven migrated. |
| `/photos` | `app/photos/page.tsx` | Gallery | More | Original assets must be retained. |
| `/diaries` | `app/diaries/page.tsx` | Dynamic journal | More | Freshness/publication visibility needs API verification. |
| `/diaries/:slug` | `app/diaries/[slug]/page.tsx` | Dynamic detail | More | Locale-aware detail. |

## 2. Navigation contract (source: `app/components/SiteHeader.tsx`, `app/components/MobileBottomNav.tsx`)

### Fixed top navigation — seven destinations, RTL order
1. `/` — Home
2. `/about` — About
3. `/projects` — Projects
4. `/credentials` — Credentials
5. `/institutions` — Institutions
6. `/organizations` — Organizations
7. `/research` — Research

The top navigation retains the M.GH.AL logo, GitHub link, search, locale switch and theme toggle. Its rail scrolls horizontally on constrained screens.

### More dropdown — three destinations
1. `/contact` — Contact
2. `/skills` — Skills
3. `/labs` — Labs

The dropdown closes after selection, on outside pointer interaction, and on Escape.

### Fixed mobile bottom navigation — daily content
1. `/` — Home
2. `/diaries` — Diaries
3. `/posts` — Posts
4. `/photos` — Photos
5. Visitor account — currently a visibly disabled placeholder, because no visitor registration/login route or account flow exists in this repository. It must not point to a fabricated route. Enable it only after a real authenticated visitor-account feature and route are implemented.

Page-swipe navigation follows only the seven primary destinations. Existing detail routes, aliases and localized paths remain intact; this navigation change does not remove or rename routes.

## 3. Localization and canonicalization (source: `lib/seo-paths.mjs`)

The SEO helper explicitly declares Arabic/English pairs for:
- Home, About, Projects, Skills, Research, Contact, Labs, Credentials, Photos, Diaries and Organizations.
- Legacy static slugs: achievements, certificates (mapped to credentials), education, knowledge, resume and showcase.
- Dynamic project details and diary details.
- Two approved organization detail slugs: `alaosimi-business-systems` and `alaosimi-education-technology`.
- Retired `/profile` canonicalizes to the official homepage.

**Locale execution path:** `middleware.ts` intercepts `/en` and `/en/*`, sets the `portfolio-locale=en` cookie and internally rewrites the request to the corresponding unprefixed path. This allows locale-aware shared page components (e.g. About, Skills, Research, Contact, Labs, Credentials, Photos, Organizations and Institutions) to render under a stable `/en/...` public URL. Legacy static HTML paths are explicitly preserved, and the homepage `/en` rewrites to `/` while retaining the English cookie.

**Important gap:** a canonical/hreflang mapping plus middleware rewrite is not proof that every localized destination resolves correctly. The real HTTP status, rewrite/redirect chain, canonical tags, reciprocal hreflang and content language must be checked on a deployed candidate before this inventory is treated as complete.

## 4. Locale middleware and legacy URL behavior (sources: `middleware.ts`, `next.config.ts`)

- Middleware: `/en` rewrites internally to `/`; `/en/:path*` rewrites to the unprefixed route and sets the English locale cookie; selected legacy English static pages and project detail pages are preserved as HTML.
- Next.js rewrites: `/admin` to `/admin/index.html`; `/en` to `/en/index.html`; legacy static slugs `achievements`, `education`, `knowledge`, `profile`, `resume`, `showcase` to corresponding HTML files in Arabic and English.
- Permanent project redirects consolidate known retired slugs to current project destinations and normalize `.html`/index variants.
- Do not delete legacy HTML/CSS/JS files based on this map alone; PE-032 and PE-040 require inbound reference and external-consumer evidence first.

## 5. Known route-taxonomy risks requiring follow-up

1. `/posts` and `/posts/:slug` are implemented but not in the current More navigation list.
2. The SEO helper emits localized paths for a broader route set than the visible `app/en` route tree alone establishes. Confirm static HTML rewrites and locale-cookie behavior for every pair.
3. `/certificates` remains a route family while canonical mapping points at `/credentials`; preserve compatibility until redirects, backlinks and sitemap parity are verified.
4. `/organizations/edunivora` has a dedicated route while the generic organization detail route also exists. Confirm route precedence and canonical handling.
5. Dynamic detail routes (posts, projects, diaries, credentials, certificates, organizations) need separate 200/404, language, canonical and sitemap checks.

## 6. Acceptance checklist for PE-001

- [x] Source route-page inventory captured for all observed top-level app route families and known dynamic detail patterns.
- [x] Primary vs More navigation destinations documented from the header source.
- [x] Explicit SEO locale/canonical mappings and legacy rewrite/redirect rules recorded.
- [ ] Deployed route matrix checked for HTTP status, redirect chain, canonical and reciprocal hreflang.
- [ ] Every intended secondary route has an intentional discoverability path (header, footer, contextual link or sitemap).
- [ ] No orphaned route, unexpected duplicate canonical, or localized 404 remains.

**PE-001 state:** source inventory implemented; deployed route/SEO parity and discoverability validation remain open. Do not mark the task fully verified until the unchecked acceptance items have evidence.
