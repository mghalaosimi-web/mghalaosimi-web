# Public page template map

The public site uses a shared shell with page-specific composition. This map intentionally avoids forcing every route into one universal card/grid template.

| Page archetype | Routes | Composition owner | Shared behavior |
|---|---|---|---|
| Editorial homepage | `/`, `/en` | Arabic and English homepage compositions | Global shell, responsive hero/content sections, streamed diary/story section |
| Profile / CV | `/about`, `/en/about` | About tabs and journey components | Exclusive professional/personal tracks, localized milestones, print/download |
| Catalog / discovery | `/skills`, `/projects`, `/labs`, `/research` and English variants | Skills explorer, project registry, Labs explorer, research portfolio | Filter/search controls, evidence/status labels, metadata and route links |
| Project detail | `/projects/:slug` and English variants | Project detail route and central project registry | Localized metadata, technology stack, source links and gallery |
| Publication archive/detail | `/posts`, `/posts/:slug` and English variants | Published article archive/detail | Published-only records, locale-specific content and canonical alternates |
| Diary / journal | `/diaries`, `/diaries/:slug` and English variants | Diaries experience, story rail, diary detail | Archive/restore visibility, bounded request-time reads, story/reel interactions |
| Credential archive/detail | `/credentials`, `/credentials/:slug` | Credentials center and credential detail | Issuer/evidence metadata, direct original document link, deferred image zoom |
| Gallery | `/photos`, `/en/photos` | Photos experience and gallery client | Responsive Next Image, localized alt text, focus-managed story viewer |
| Contact | `/contact`, `/en/contact` | Contact channel directory and secure ContactForm | Shared PublicCard/PublicField/PublicTextarea/PublicButton, consent, validation and status feedback |
| Organization directory/detail | `/organizations`, `/organizations/:slug` | Organization data registry and organization pages | Independent organization identity, localized route metadata |
| Institutions / independent initiative | `/institutions`, `/edunivora` | Institution profile and EduNivora profile | Distinct entity taxonomy and preserved independent identity |

## Shared shell

- `app/layout.tsx`: server layout, locale direction, global metadata/CSS and shell composition.
- `SiteHeader`: primary/secondary navigation, locale/theme controls and swipe route navigation.
- `SiteExperience`: route-change event, delayed engagement scripts, service worker and reading progress.
- `MobileBottomNav`: compact mobile navigation.
- Shared primitives: `PublicButton`, `PublicCard`, `PublicField`, `PublicTextarea`.

## Exceptions and rules

1. Editorial, gallery, document and journal routes keep their own visual hierarchy and interaction model.
2. Shared primitives standardize control behavior and surface variants; they do not dictate page content layout.
3. Detail pages must not fetch or render unpublished/private records.
4. Route-specific metadata and canonical language pairs remain owned by each route and the shared SEO resolver.
5. A template refactor requires before/after screenshots at 375px and 1440px in Arabic/English and dark/light themes, plus keyboard review. No page is refactored solely to reduce source-code line count.
