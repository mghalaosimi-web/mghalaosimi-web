# Public Route Inventory — M.GH.AL

**Snapshot:** `feat/public-experience-two-day-plan-2026-12-20`  
**Purpose:** Source-backed inventory for PE-001. This is a route and canonicalization inventory, not a claim that every localized URL is currently implemented or returns 200 in production.

## 1. Route ownership

| Visitor-facing route | Source owner | Route class | Navigation group | Notes |
|---|---|---|---|---|
| `/` | `app/page.tsx` | Static entry / dynamic content composition | Top | Official homepage; no standalone `/profile` route is intended. |
| `/about` | `app/about/page.tsx` | Static editorial | Top | About experience and biography tabs. |
| `/skills` | `app/skills/page.tsx` | Static interactive explorer | Top | Evidence-led skill taxonomy. |
| `/projects` | `app/projects/page.tsx` | Directory | Top | Project center. |
| `/projects/:slug` | `app/projects/[slug]/page.tsx` | Dynamic detail | Top-context | Slug detail route. |
| `/research` | `app/research/page.tsx` | Editorial / publication states | Top | Must distinguish proposed vs published work. |
| `/contact` | `app/contact/page.tsx` | Form / contact | Bottom | Contact flow. |
| `/posts` | `app/posts/page.tsx` | Dynamic listing | Bottom | Direct destination in the mobile bottom navigation. |
| `/posts/:slug` | `app/posts/[slug]/page.tsx` | Dynamic detail | Bottom-context | Article content; locale parity needs verification. |
| `/organizations` | `app/organizations/page.tsx` | Directory | Top | Organization directory. |
| `/organizations/:slug` | `app/organizations/[slug]/page.tsx` | Dynamic detail | Top-context | Canonical alternate helper currently specializes two approved organization slugs. |
| `/organizations/edunivora` | `app/organizations/edunivora/page.tsx` | Permanent compatibility redirect | Legacy alias | Redirects to the canonical `/edunivora` route. |\n| `/edunivora` | `app/edunivora/page.tsx` | Independent institutional profile | Top | Sole official institutional presentation of the EduNivora co-founded initiative. |
| `/institutions` | `app/institutions/page.tsx` | Directory | Top | Separate from organizations; do not imply accreditation/affiliation. |
| `/labs` | `app/labs/page.tsx` | Interactive experiments | Top | Experimental work, not production project status. |
| `/credentials` | `app/credentials/page.tsx` | Credential archive | Top | Current archive owner. |
| `/credentials/:slug` | `app/credentials/[slug]/page.tsx` | Dynamic detail | Top-context | Credential detail. |
| `/certificates` | `app/certificates/page.tsx` | Compatibility route | Legacy alias | SEO helper maps to `/credentials`; verify redirect/canonical behavior before removal. |
| `/certificates/:slug` | `app/certificates/[slug]/page.tsx` | Compatibility detail | Legacy alias | Keep until inbound references are proven migrated. |
| `/photos` | `app/photos/page.tsx` | Gallery | Bottom | Original assets must be retained. |
| `/diaries` | `app/diaries/page.tsx` | Dynamic journal | Bottom | Freshness/publication visibility needs API verification. |
| `/diaries/:slug` | `app/diaries/[slug]/page.tsx` | Dynamic detail | Bottom-context | Locale-aware detail. |

## 2. Navigation contract (source: `app/components/SiteHeader.tsx`, `app/components/MobileBottomNav.tsx`)

### Top navigation — ten direct destinations
1. `/` — Home
2. `/about` — About
3. `/projects` — Projects
4. `/credentials` — Credentials
5. `/institutions` — Institutions
6. `/organizations` — Organizations
7. `/edunivora` — EduNivora
8. `/research` — Research
9. `/skills` — Skills
10. `/labs` — Labs

All ten destinations are direct links in the top rail. No More button, dropdown, or hidden navigation group is used. The top navigation retains the M.GH.AL logo, GitHub link, search, locale switch and theme toggle. Its rail scrolls horizontally on constrained screens.

### Mobile bottom navigation — five destinations
1. `/` — Home
2. `/diaries` — Diaries
3. `/posts` — Posts
4. `/photos` — Photos
5. `/contact` — Contact

The visitor-account placeholder is not part of the navigation. The bottom bar contains only these five real destinations.

Page-swipe navigation follows only the ten top destinations. Existing detail routes, aliases and localized paths remain intact; this navigation change does not remove or rename routes.

## 3. Localization and canonicalization (source: `lib/seo-paths.mjs`)\n\n- EduNivora: `/edunivora` ↔ `/en/edunivora`; the retired `/organizations/edunivora` route redirects to `/edunivora`.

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

1. All five bottom-navigation destinations must remain reachable at mobile widths and must not be obscured by safe-area insets.
2. The SEO helper emits localized paths for a broader route set than the visible `app/en` route tree alone establishes. Confirm static HTML rewrites and locale-cookie behavior for every pair.
3. `/certificates` remains a route family while canonical mapping points at `/credentials`; preserve compatibility until redirects, backlinks and sitemap parity are verified.
4. `/organizations/edunivora` has a dedicated route while the generic organization detail route also exists. Confirm route precedence and canonical handling.
5. Dynamic detail routes (posts, projects, diaries, credentials, certificates, organizations) need separate 200/404, language, canonical and sitemap checks.

## 6. Acceptance checklist for PE-001

- [x] Source route-page inventory captured for all observed top-level app route families and known dynamic detail patterns.
- [x] Nine direct top destinations and five bottom destinations documented in the requested order.
- [x] Explicit SEO locale/canonical mappings and legacy rewrite/redirect rules recorded.
- [ ] Deployed route matrix checked for HTTP status, redirect chain, canonical and reciprocal hreflang.
- [ ] Every intended route has an intentional discoverability path (top navigation, bottom navigation, footer, contextual link or sitemap).
- [ ] No orphaned route, unexpected duplicate canonical, or localized 404 remains.

**PE-001 state:** source inventory implemented; deployed route/SEO parity and discoverability validation remain open. Do not mark the task fully verified until the unchecked acceptance items have evidence.
