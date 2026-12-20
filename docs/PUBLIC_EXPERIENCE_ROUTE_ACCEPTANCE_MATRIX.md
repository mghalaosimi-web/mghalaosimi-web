# Public Experience Route Acceptance Matrix

**Status:** Required acceptance contract  
**Scope:** All public visitor-facing routes; exact route inventory must be confirmed from the repository.

## Route inventory baseline
Principal routes include `/`, `/about`, `/skills`, `/projects`, `/labs`, `/research`, `/certificates`, `/photos`, `/contact`, and `/diaries`. Supporting routes include posts, organizations, institutions and credentials. Confirm localized variants and detail routes before implementation.

## Acceptance matrix
Every route must be evaluated for:
- Correct HTTP status, canonical URL, title, description, robots and structured data.
- Correct Arabic RTL and English LTR rendering, without mixed-direction corruption.
- Dark and light themes, with no unreadable text or broken assets.
- Mobile widths including 320, 360, 375, 390 and 430 CSS px; tablet and desktop including 768, 1024, 1280 and 1440 CSS px.
- Shared header, active navigation state, mobile navigation, footer and skip link.
- Heading hierarchy, content width, spacing, alignment, typography and responsive overflow.
- Loading, empty, error, unavailable-data and retry states where applicable.
- Keyboard-only operation, visible focus and semantic controls.
- Images, PDFs, downloads, external links and internal navigation.
- No console errors, hydration warnings, broken requests or unexpected layout shifts.

## Route-specific checks
| Route family | Required checks |
|---|---|
| Home | Identity clarity, portrait integrity, primary actions, featured content, no duplicated sections |
| About | Professional/personal information architecture, tabs, biography, timeline, valid CV download |
| Skills | Domain grouping, evidence links, no invented proficiency percentages |
| Projects | Correct project-specific media, consistent cards, accurate status and destinations |
| Research / Labs | Readability, metadata, references, filters and empty states |
| Credentials | Archive integrity, document preview/download, redirect compatibility |
| Photos | Responsive gallery, image loading, keyboard-accessible viewer |
| Contact | Labels, validation, submission feedback, safe failure states |
| Diaries / Posts | Freshness, pagination, cache correctness, publishing visibility |
| Organizations / Institutions | Correct entity classification, affiliation accuracy and source evidence |

## Pass criteria
A route is accepted only when all applicable checks are recorded with environment, viewport, locale, theme, evidence and outcome. A route is not marked passed merely because it compiles.

## Source-verified route and locale behavior (current branch inspection)

The following behavior is confirmed in route source/middleware; runtime status, canonical response headers and all route variants still require the acceptance campaign.

### App Router page entrypoints (25)

- `/`
- `/about`
- `/skills`
- `/projects`, `/projects/[slug]`
- `/en/projects`, `/en/projects/[slug]`
- `/labs`
- `/research`
- `/credentials`, `/credentials/[slug]`
- `/certificates`, `/certificates/[slug]`
- `/photos`
- `/contact`
- `/diaries`, `/diaries/[slug]`
- `/en/diaries`, `/en/diaries/[slug]`
- `/posts`, `/posts/[slug]`
- `/organizations`, `/organizations/[slug]`, `/organizations/edunivora`
- `/institutions`
- `/edunivora`

The entrypoint count does not include every middleware rewrite, static HTML document, API endpoint or query-state variation.

### Locale and redirect rules

- Middleware rewrites explicit `/en` and `/en/*` paths to the corresponding non-prefixed App Router path while setting the HTTP-only `portfolio-locale=en` cookie. For ordinary page paths, a persisted English cookie redirects to the `/en` prefixed path (308), except excluded API/assets/system routes.
- Specific legacy English static HTML pages and project pages are passed through with the English cookie.
- Legacy `/profile` URL variants redirect to the official homepage (301); the official homepage remains the single profile destination.
- `/certificates` uses a locale-aware Next redirect: English visitors go to `/en/credentials`, Arabic visitors to `/credentials`. Middleware rewrites the English route to the credentials page under the English locale cookie.
- `/credentials` generates locale-aware title, description, alternates, Open Graph/Twitter metadata and structured data. `/institutions` generates title/description from the locale cookie and uses `localizedAlternates`.
- `lib/seo.ts` delegates locale alternate URLs to `lib/seo-paths.mjs` and builds locale-aware social metadata. The root layout also has global canonical and social defaults; route metadata must be checked for correct overrides.

### Runtime acceptance still required

- Request each canonical and compatibility route with a persisted AR and EN cookie; record status, final URL, `<html lang/dir>`, title, description, canonical, hreflang, robots and social metadata.
- Verify `/certificates` redirect and `/en/credentials` rewrite end-to-end, including no loop and correct final canonical.
- Verify the observed English Institutions title using an actual persisted English cookie and direct response metadata; source logic is locale-aware, but production extraction may not have carried the cookie.
- Crawl all detail routes and legacy static pages, validate internal/external links and sitemap inclusion. No route is accepted solely because its page entrypoint exists.
