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
