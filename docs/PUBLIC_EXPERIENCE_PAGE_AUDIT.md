# M.GH.AL Public Experience — Page-by-Page Audit

**Date:** 2026-12-21  
**Basis:** Static source inspection of route entrypoints and existing baseline audit. No browser session or live production verification was performed.

## Legend

- **Confirmed:** directly visible in repository source or existing audited baseline.
- **Runtime check:** requires browser/network/device testing.
- **Content check:** requires source evidence or owner approval.
- Files listed are entrypoints and known relevant components, not an exhaustive transitive import graph.

## Route audit

| Route / family | Purpose and current composition | Findings / work required | Priority |
|---|---|---|---|
| `/` Home | Server page; imports projects, credentials, Credly data, diaries, editorial depth, organizations, institutions; separate English component; `home.css` | Large composition and mixed static/dynamic content. Audit section hierarchy, real portrait path, duplicate content, request waterfall, mobile first screen, locale SEO. | P0 |
| `/about` | Server page chooses Arabic/English About tabs and editorial depth; query selects professional/personal track | Validate no stacked duplicate content, tab semantics, biography facts, CV link, portrait consistency, long-page responsive flow. | P1 |
| `/skills` | Server locale wrapper + `SkillsExplorer` | Preserve evidence-based skill groups; no unsupported percentage/proficiency claims. Audit filters, keyboard and payload. | P1 |
| `/projects` + details | Arabic and English explorers; detail route; project data module | Normalize project card contract, image/logo correctness, status vocabulary, detail metadata and external links. | P1 |
| `/labs` | Locale-specific explorers | Distinguish learning/experimental labs from verified professional specialization; validate filters and empty states. | P2 |
| `/research` | Server page includes research program content and `PublishedResearch` | Clearly distinguish unpublished research directions from published works; verify references, status, author and publication metadata. | P1 |
| `/credentials` | Credentials data + CredentialsCenter and detail route | Active archive candidate. Audit duplicate records, issuer evidence, verification IDs, previews, detail links and download originals. | P1 |
| `/certificates` | Compatibility route; baseline says redirect to credentials | Preserve redirect unless route/SEO audit proves a safe alternative; avoid duplicate archive. Verify status, canonical and internal links. | P1 |
| `/photos` | PhotosGalleryClient and media assets | Preserve original files; standardize thumbnail derivatives, alt text, loading, aspect ratios, viewer focus/escape and download behavior. | P2 |
| `/contact` | Locale page, English component and CSS module; shared ContactForm | Verify validation, server-side handling, error/success feedback, anti-abuse controls and accessible labels. | P1 |
| `/diaries` + details | Dynamic page, `getDailyPosts(50)`, StoryRail, DiariesExperience | Dynamic rendering confirmed. Verify publication visibility, locale, freshness, query count, media, story viewer keyboard and cache isolation. | P1 |
| `/posts` + details | Dynamic page, `getPublishedArticles(locale,50)` | Verify published-only filter, locale behavior, cover image handling, detail metadata, query and caching. | P2 |
| `/organizations` + details | OrganizationsDirectory and detail pages | Verify organization ownership, official links, public repository links, status, and taxonomy; preserve distinct entities. | P1 |
| `/institutions` | Institution directory; content currently distinguishes independent initiative and college | Check factual relationship and labels. Do not conflate initiatives with accredited institutions. Endlover needs source review before classification. | P1 |
| `/edunivora` | Dedicated route | Check consistency with institution and organization directories; avoid duplicate or contradictory descriptions. | P2 |
| Global header | SiteHeader; grouped “More” disclosure change in PR diff | Keep primary destinations discoverable, grouped routes reachable, active state correct on nested routes, focus order and mobile behavior verified. | P0 |
| Mobile bottom nav | MobileBottomNav | Validate selected routes, safe-area spacing, overlap with content/forms, labels and touch target. | P1 |
| Global experience layer | SiteExperience | Audit delayed visitor/social scripts, route-change event and service-worker lifecycle; avoid unnecessary JS and privacy surprises. | P1 |
| API catch-all | `app/api/[...path]/route.ts` | Dynamic Node runtime, all common verbs dispatch to runtime handler. Endpoint-specific security/cache/validation audit required. | P0 |

## Cross-page acceptance requirements

1. All pages use the same approved semantic token contract, but retain distinct content structure where needed.
2. Arabic and English text must not overflow, reverse mixed-direction identifiers, or break dates/numbers.
3. Both themes must preserve readable contrast and visible focus.
4. At 375px there must be no horizontal overflow, clipped controls, unreadable metadata, or bottom-nav obstruction.
5. At 1440px page width, hierarchy, text measure and grid density must remain balanced.
6. Each interactive component must have keyboard behavior, accessible name, focus state, and a meaningful empty/error/loading state where applicable.
7. Canonical links, metadata, structured data, sitemap inclusion and redirect behavior must agree.
8. No unsupported project state, credential, institutional relation, endorsement, statistic, or publication claim may be added.

## Required visual/runtime review matrix

For each representative route and then the full route set, review:
- viewport 375px and 1440px;
- Arabic/RTL and English/LTR;
- dark and light theme;
- default, hover, focus-visible, disabled, loading, empty, error and success states where applicable;
- initial load and client navigation;
- slow network / reduced motion;
- direct route refresh and nested detail route.

Record screenshots and issue references in the implementation PR. This matrix is a plan, not a completed test.
