# M.GH.AL Frontend Ecosystem Audit & Preview

> Scope: frontend source, routes, UI, UX, navigation, accessibility, responsive behavior and frontend SEO only. This branch does not modify database schemas, SQL migrations, Prisma models, backend implementation, API implementation, deployment infrastructure or production configuration.

## Preview branch

`audit/frontend-ecosystem-redesign-2026-12-20`

## Evidence boundary

- Source inventory was read from the GitHub `main` tree at commit `1053aca2dff323dbb4d32ef0e4747629813e104f`.
- Production route content and page metadata were fetched for the homepage, About, Skills and Projects, plus several additional public pages.
- A live interactive browser run was not completed because the browser automation wallet rejected the run before starting. Therefore screenshots, click-through behavior, visual overflow, actual mobile behavior and production form interactions remain **not verified**.
- A route being publicly accessible does not establish that a search engine indexed it.
- No numerical UX/UI score is claimed before repeatable visual and interaction testing.

## App Router route inventory

| Route pattern | Source file | Interface group | Status from source inspection |
|---|---|---|---|
| `/` | `app/page.tsx` | Public identity / home | Implemented |
| `/about` | `app/about/page.tsx` | Profile / biography | Implemented |
| `/skills` | `app/skills/page.tsx` | Skills explorer | Implemented |
| `/projects` | `app/projects/page.tsx` | Project directory | Implemented |
| `/projects/[slug]` | `app/projects/[slug]/page.tsx` | Project details | Implemented |
| `/en/projects` | `app/en/projects/page.tsx` | English project directory | Implemented |
| `/en/projects/[slug]` | `app/en/projects/[slug]/page.tsx` | English project details | Implemented |
| `/organizations` | `app/organizations/page.tsx` | Organization directory | Implemented |
| `/organizations/[slug]` | `app/organizations/[slug]/page.tsx` | Organization details | Implemented |
| `/organizations/edunivora` | `app/organizations/edunivora/page.tsx` | Organization profile | Implemented |
| `/institutions` | `app/institutions/page.tsx` | Institution directory | Implemented |
| `/edunivora` | `app/edunivora/page.tsx` | Independent initiative profile | Implemented |
| `/labs` | `app/labs/page.tsx` | Labs / experiments | Implemented |
| `/research` | `app/research/page.tsx` | Research portfolio | Implemented |
| `/certificates` | `app/certificates/page.tsx` | Certificate archive | Implemented |
| `/certificates/[slug]` | `app/certificates/[slug]/page.tsx` | Certificate details | Implemented |
| `/credentials` | `app/credentials/page.tsx` | Credentials center | Implemented |
| `/credentials/[slug]` | `app/credentials/[slug]/page.tsx` | Credential details | Implemented |
| `/photos` | `app/photos/page.tsx` | Photo gallery | Implemented |
| `/diaries` | `app/diaries/page.tsx` | Diaries / stories | Implemented |
| `/diaries/[slug]` | `app/diaries/[slug]/page.tsx` | Diary detail | Implemented |
| `/en/diaries/[slug]` | `app/en/diaries/[slug]/page.tsx` | English diary detail | Implemented |
| `/posts` | `app/posts/page.tsx` | Published posts | Implemented |
| `/posts/[slug]` | `app/posts/[slug]/page.tsx` | Article detail | Implemented |
| `/contact` | `app/contact/page.tsx` | Contact / inquiry | Implemented |
| `/language/[locale]` | `app/language/[locale]/route.ts` | Locale switch endpoint | Implemented |
| `/public-sitemap.xml` | `app/public-sitemap.xml/route.ts` | Sitemap endpoint | Implemented |

The tree also contains `app/api/[...path]/route.ts`; it is an API route and is excluded from frontend implementation scope.

## Static HTML / legacy route inventory

The repository also contains public HTML surfaces outside the App Router. These are not interchangeable with the App Router pages and must be tested separately:

- Root-level compatibility files: `index.html`, `profile.html`, `skills.html`, `projects.html`, `education.html`, `certificates.html`, `achievements.html`, `knowledge.html`, `research.html`, `resume.html`, `showcase.html`, `contact.html`.
- Public compatibility files: `/index.html`, `/profile.html`, `/skills.html`, `/projects.html`, `/education.html`, `/certificates.html`, `/achievements.html`, `/knowledge.html`, `/research.html`, `/resume.html`, `/showcase.html`, `/contact.html`.
- English compatibility files under `/en/`, including profile, skills, projects, education, certificates, achievements, knowledge, research, resume, showcase and contact.
- Static project pages under `/projects/<slug>/index.html` and their English equivalents.
- Utility pages: `/404.html`, `/offline.html`, and a Google verification HTML file.

Compatibility routes require explicit canonical/redirect decisions; they should not be deleted or redirected without checking inbound links and SEO behavior.

## Administration surfaces

- `/admin/` — static control center, `public/admin/index.html`.
- `/admin/messages/` — contact inbox, `public/admin/messages/index.html`.
- Shared presentation: `public/assets/admin.css`.
- Existing administration navigation includes identity, projects, certificates, articles, diaries, education, skills, technologies, achievements, specialized workspaces, organizations, organization repositories, institutions, institution people, institution repositories, résumé sections, profile links, learning progress, Credly skills, followers, comments, contact messages, media, permissions, analytics and SEO-related workspaces. The exact runtime availability of every data action needs authorized integration testing.

## Existing frontend architecture observed

- Next.js 15 App Router with React 19 and TypeScript.
- Global shell in `app/layout.tsx`; shared header in `app/components/SiteHeader.tsx`; mobile navigation component and site experience component.
- Route-specific page components and CSS are distributed across feature folders.
- Existing design tokens in `public/assets/design-tokens.css`, with additional styles in global CSS, portfolio CSS, certificate CSS and experience CSS.
- Locale selection is cookie-based; Arabic/English direction is set at the root layout.
- Theme selection is client-side and stored in local storage.
- The administration interface is a separate static HTML/CSS/JS surface.

## Implemented in this preview branch

1. Added `app/ecosystem-redesign.css` as a shared presentation layer for the App Router experience.
2. Imported the shared layer after existing styles so it can establish consistent shell, page rhythm, card, form, responsive and theme behavior.
3. Preserved the existing route-aware horizontal navigation rail on mobile; the proposed expandable menu was removed after the repository navigation contract test rejected it.
4. Added a visual consistency pass to the static administration stylesheet without changing its scripts, endpoints, data contracts or permissions.
5. Preserved existing page content and real profile imagery; no achievements, metrics or live data were fabricated.

## Candidate additions (proposals, not implemented functionality)

These should be treated as proposals until separately approved and connected to existing capabilities:

- A route-aware breadcrumb system for nested project, organization, certificate and diary pages.
- A dedicated preview/review state for administrative content before publishing, only if the existing backend contract supports it.
- A unified route health and accessibility report surface for maintainers.
- A documented navigation taxonomy distinguishing profile, work, research, community and contact destinations.

## UX / UI audit rubric

Each route is to be evaluated against the project rubric:
- UX 15%
- UI 15%
- Navigation 10%
- Responsive design 10%
- Accessibility 10%
- Frontend architecture 10%
- Design consistency 10%
- Frontend SEO 10%
- Content discoverability 5%
- Interaction quality 5%

A route score must be based on an explicit route checklist and reproducible observations. Current scores are **pending visual/browser verification**; source-only review is not enough to claim a measured production score.

## Verification still required

- Install/build/typecheck on this exact branch.
- Browser smoke tests at 375, 390, 768, 1024, 1440 and 1920 px.
- Arabic RTL and English LTR on representative routes and nested detail pages.
- Dark/light theme persistence and contrast.
- Mobile horizontal-rail keyboard focus, touch scrolling and active-route visibility at 375px and 390px.
- Forms in safe non-submitting mode; never submit production data during audit.
- Admin authenticated route verification using authorized test access only.
- Metadata, canonical, hreflang, robots, sitemap and structured data checks.
- Screenshots for before/after comparison.

### Navigation regression resolution

The initial expandable-menu implementation failed `scripts/test-navigation.mjs` because the established mobile interaction is a persistent horizontal rail, not a drawer. The implementation was corrected by removing the menu toggle/state and its drawer CSS while retaining the existing horizontal rail. The navigation regression test, full build suite, TypeScript check and lint all passed on the corrected source revision.

## Safety boundary

This preview branch is isolated. Do not merge it into `main`, promote it to production, or change the production domain until the owner explicitly approves the reviewed preview.
