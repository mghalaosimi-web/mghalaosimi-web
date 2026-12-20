# M.GH.AL Public Experience — Engineering Task Register

**Status:** Planned; tasks have not been implemented by this planning commit.  
**Estimate convention:** S 1–3h, M 3–6h, L 6–12h, XL 12–24h engineering effort, excluding external approval and full regression. Ranges are rough and confidence is shown per task.

| ID | Domain | Task / current problem | Target solution | Files likely affected | Priority | Depends on | Size / estimate / confidence | Risk | Acceptance criteria | Verification | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| PE-001 | Navigation | Route taxonomy is mixed across core/supporting/localized paths | Build canonical route inventory and primary/secondary grouping | `app/components/SiteHeader.tsx`, route pages, `lib/seo.ts` | P0 | — | M / 4–6h / High | Hidden route or SEO regression | Every approved route reachable; canonical mapping documented | route inventory + browser links | Planned |
| PE-002 | Navigation | Header behavior changed in PR but not browser-verified | Verify disclosure active state, focus and mobile overflow | `SiteHeader.tsx`, `site-experience-v1.css`, `ecosystem-redesign.css` | P0 | PE-001 | M / 3–5h / Medium | inaccessible or clipped menu | Keyboard, touch, nested active routes pass | manual 375/1440 + keyboard | Planned |
| PE-003 | Shell | Global layout combines several client and CSS layers | Document shared shell contract and client boundaries | `app/layout.tsx`, shell components | P1 | PE-001 | M / 4–6h / High | layout regression | one documented owner per shell concern | source review + route smoke | Planned |
| PE-004 | Design tokens | Token ownership overlaps legacy aliases | Enforce primitives → semantic mapping → compatibility alias | `public/assets/design-tokens.css`, `app/mghal-portfolio.css`, `app/ecosystem-redesign.css` | P0 | PE-003 | M / 4–6h / High | legacy color break | no parallel palette; alias values resolve from canonical tokens | token scan + computed styles | Planned |
| PE-005 | CSS | Multiple global stylesheets load in order | Build selector/import dependency inventory before consolidation | `app/globals.css`, `mghal-portfolio.css`, `site-experience-v1.css`, `ecosystem-redesign.css`, feature CSS | P0 | PE-004 | L / 8–12h / Medium | global regression | every migrated selector has owner and affected-route list | static scan + visual regression | Planned |
| PE-006 | Components | Buttons/cards/containers differ across routes | Define base primitives and explicit variants | shared component folder, relevant route styles | P1 | PE-004, PE-005 | L / 8–12h / Medium | over-generalization | variants documented; no page loses required affordances | component tests + screenshots | Planned |
| PE-007 | Components | Form states and overlays differ | Standardize field, validation, dialog, viewer and notice contracts | ContactForm, Photos, credentials viewer | P1 | PE-006 | L / 8–12h / Medium | focus/validation break | labels/errors/focus restore and states meet spec | unit + keyboard/manual | Planned |
| PE-008 | Templates | Pages use different layout compositions | Implement editorial/list/detail/gallery/document/journal/contact templates only where appropriate | route pages and shared components | P1 | PE-006 | XL / 12–24h / Medium | forced uniformity | each route maps to a suitable template with documented exceptions | visual review | Planned |
| PE-009 | Home | Home combines static and dynamic content | Separate static sections from optional dynamic content and audit hierarchy | `app/page.tsx`, `HomePageEnglish.tsx`, `home.css` | P0 | PE-001, PE-004, PE-006 | L / 8–12h / Medium | content omission / performance | first screen clear; all retained content represented; no fabricated facts | content review + screenshots | Planned |
| PE-010 | About | Tab content and biography require responsive review | Normalize tab semantics, hierarchy and verified biography | `app/about/*` | P1 | PE-008 | M / 4–6h / Medium | biography distortion | no duplicated stacked tracks; accessible tab/navigation pattern | keyboard + screenshots | Planned |
| PE-011 | Skills | Skill levels and grouping must remain evidence-led | Normalize domain groups and labels without invented ratings | `app/skills/*` | P1 | PE-008 | M / 3–6h / Medium | unsupported proficiency | every claim traceable to evidence; filters accessible | content audit + tests | Planned |
| PE-012 | Projects | Project card contracts and imagery vary | Define verified project metadata/image/status contract | `app/projects/*`, `data/projects*`, assets | P1 | PE-006, PE-008 | L / 6–12h / Medium | wrong logos/status | all links resolve; no placeholder misrepresented as official logo | data validation + visual | Planned |
| PE-013 | Labs | Experimental work can be confused with production projects | Separate lab state/category from project status | `app/labs/*` | P2 | PE-008 | M / 3–6h / Medium | status confusion | clear experimental/learning labels and accessible filters | content review | Planned |
| PE-014 | Research | Research direction and published research may blur | Explicitly distinguish proposed, in progress, submitted and published states | `app/research/page.tsx`, `PublishedResearch.tsx` | P1 | PE-008 | M / 4–6h / Medium | publication claim false | no unpublished direction displayed as published; references valid | content/source review | Planned |
| PE-015 | Credentials | Certificate and credentials route taxonomy overlaps | Maintain one canonical archive and compatibility redirect | `app/credentials/*`, `app/certificates/*`, `lib/credentials-data.ts`, `lib/certificate-pages-data.ts` | P1 | PE-001, PE-008 | L / 8–12h / Medium | duplicate pages or broken links | one canonical archive; all old links resolve; issuer evidence visible | route/SEO tests | Planned |
| PE-016 | Documents | PDF preview may add heavy initial JS | Defer viewer until interaction; preserve original download | credentials viewer components and CSS | P1 | PE-015 | M / 4–6h / Medium | inaccessible document | viewer deferred; fallback link and original download work | bundle/network + keyboard | Planned |
| PE-017 | Organizations | Organizations and institutions have distinct semantics | Define entity taxonomy and relationship model in presentation | `app/organizations/*`, `app/institutions/*` | P1 | PE-001 | M / 4–6h / Medium | false affiliation | no initiative represented as accredited institution without evidence | source review | Planned |
| PE-018 | Content | Endlover classification not proven in inspected source | Verify primary source and record owner-approved classification | organization/institution data sources | P1 | PE-017 | S–M / 2–5h / Low | misclassification | authoritative evidence linked and classification approved | content evidence check | Blocked |
| PE-019 | Photos | Images may be delivered as originals without derivative policy | Inventory assets and define responsive derivatives | `app/photos/*`, `public/images/**`, `public/profile-gallery/**` | P2 | PE-006 | M / 4–6h / Medium | image mismatch/quality loss | originals unchanged; alt/dimensions/sizes defined | asset scan + visual | Planned |
| PE-020 | Diaries | Dynamic data fetch and story rail need freshness review | Map publish path and endpoint freshness before cache decision | `app/diaries/*`, `lib/mghal-api-runtime.mjs` | P1 | PE-030 | L / 6–12h / Low | stale/private data | correct public-only visibility and invalidation proven | API integration + cache headers | Planned |
| PE-021 | Posts | Dynamic listing/detail path needs same policy | Verify locale, published-only filtering and payload limits | `app/posts/*`, API runtime | P2 | PE-030 | M / 4–8h / Low | draft leak/stale page | only published records exposed; locale cache key correct | API tests + direct route | Planned |
| PE-022 | Contact | Form behavior needs full error/success review | Standardize labels, validation, anti-abuse and feedback | `app/contact/*`, `components/ContactForm.tsx` | P1 | PE-007 | M / 4–6h / Medium | lost messages / UX | invalid and valid flows clear; server response safely handled | integration + keyboard | Planned |
| PE-023 | SEO | Cookie locale and explicit English paths coexist | Define canonical/hreflang/redirect matrix | `lib/seo.ts`, route metadata, sitemap, robots | P1 | PE-001 | L / 6–10h / Medium | duplicate indexing | each localized route has one canonical and reciprocal alternates | SEO scripts + URL inspection | Planned |
| PE-024 | Accessibility | WCAG 2.2 AA is target, not verified state | Audit contrast, keyboard, semantics, forms, dialogs, zoom and motion | shared shell + all routes | P1 | PE-006, PE-008 | XL / 12–24h / Medium | user exclusion | critical journeys pass automated and manual checks | axe/manual keyboard/screen reader | Planned |
| PE-025 | Security | API catch-all exposes multiple verbs | Inventory endpoints and classify public/private/cache/security behavior | `app/api/[...path]/route.ts`, `lib/mghal-api-runtime.mjs` | P0 | — | L / 8–12h / Medium | data exposure | every public route response reviewed; no secret/private cache leak | API tests + header inspection | Planned |
| PE-026 | Performance | No captured performance baseline | Capture repeatable mobile/desktop baseline before tuning | app, scripts, deployment | P1 | — | M / 4–6h / Medium | optimizing wrong bottleneck | baseline includes CWV, payload, requests and commit context | Lighthouse/DevTools | Planned |
| PE-027 | Performance | Client boundary and script weight unknown | Measure client bundle and delayed scripts | `SiteExperience.tsx`, layout, route components | P1 | PE-026 | M / 4–8h / Medium | analytics behavior change | optional scripts justified and deferred; bundle evidence recorded | bundle analyzer/network | Planned |
| PE-028 | Performance | Images need weight/dimension inventory | Produce original/derivative map and responsive policy | public assets, Next Image usage | P2 | PE-026 | M / 4–6h / Medium | CLS/quality loss | explicit dimensions/sizes and originals retained | asset script + visual | Planned |
| PE-029 | Performance | PDF assets/viewer may be expensive | Measure file weight and lazy viewer loading | credential viewer, PDF assets | P2 | PE-026, PE-016 | M / 3–6h / Medium | slow credential route | viewer not in initial JS; original download intact | network/bundle test | Planned |
| PE-030 | Data | API source and query behavior not fully mapped | Create endpoint→handler→data source→query inventory | `lib/mghal-api-runtime.mjs`, backend runtime | P0 | — | XL / 12–20h / Low | hidden coupling | all public endpoints mapped with method/auth/cache/source | static trace + read-only DB evidence | Planned |
| PE-031 | Cache | force-dynamic routes cannot be changed by assumption | Define freshness SLA and invalidation for Diaries/Posts | diaries/posts/API runtime | P1 | PE-020, PE-021, PE-030 | M / 4–8h / Low | stale or private content | documented freshness and invalidation; cache key safe | integration + headers | Planned |
| PE-032 | CSS | Legacy assets may have hidden consumers | Search references and route dependencies before deprecation | `public/**`, scripts, HTML | P1 | PE-005 | L / 6–12h / Low | broken inbound path | zero unresolved consumers or explicit compatibility retention | reference scan + route tests | Planned |
| PE-033 | SEO | Structured data and sitemap need route parity | Align canonical routes, sitemap and JSON-LD | `lib/structured-data.ts`, sitemap routes, robots | P1 | PE-023 | M / 4–6h / Medium | wrong indexing signals | no noncanonical duplicates; schema validates | structured data/sitemap tests | Planned |
| PE-034 | Theme | Theme stored client-side may flash at first paint | Choose and implement safe theme bootstrap after browser proof | layout, SiteHeader, theme CSS | P2 | PE-004 | M / 4–6h / Medium | hydration mismatch | no visible flash and no server/client mismatch | throttled browser test | Planned |
| PE-035 | Quality | Build command is a long test chain | Define one final consolidated acceptance run and evidence archive | package scripts, CI docs | P1 | PE-024–PE-033 | M / 4–6h / Medium | incomplete gate | exact commands and outputs attached to release report | final pipeline | Planned |

## Priority summary

| Priority | Count |
|---|---:|
| P0 | 7 |
| P1 | 22 |
| P2 | 6 |
| P3 | 0 |
| **Total** | **35** |

Priority counts are derived from the rows above. Estimates are engineering effort, not calendar promises. Tasks PE-018, PE-020, PE-021, PE-030 and PE-031 have low confidence until authoritative content/API behavior is inspected.


## Production/browser evidence follow-up tasks (2026-12-21)

| ID | Domain | Task / confirmed evidence | Target solution | Files affected | Priority | Depends on | Size / estimate / confidence | Risk | Acceptance criteria | Verification | Status |
|---|---|---|---|---|---|---|---|---|---|---|
| PE-041 | Navigation / QA | Playwright measures all 13 nav anchors, including seven links inside a closed More disclosure; the reported `المنشورات` bounds failure may be a hidden-element false positive | Make the geometry test visibility-aware; validate six direct links and More summary while closed, then open More and validate its seven secondary links, bounds and keyboard behavior | `app/components/SiteHeader.tsx`, `app/ecosystem-redesign.css`, `scripts/capture-about-acceptance.mjs` | P1 | PE-001, PE-002, PE-005 | M / 3–6h / High | false CI blocker or missed real clipping | visible direct links and More summary fit in nav; after opening, all secondary links are visible, within disclosure bounds and keyboard reachable in AR/EN | rerun Playwright with visible-element assertions + screenshots | Planned |
| PE-042 | Localization | Production extraction confirms Arabic diary/story descriptions in English Diaries and the English homepage feed | Provide reviewed English fields or suppress unsupported translations; preserve status/meaning | `app/diaries/StoryRail.tsx`, Diaries data/renderers, `app/page.tsx`, English home components and project data | P2 | PE-009, PE-012, PE-020 | L / 6–10h / Medium | inaccurate or mixed-language content | English routes show approved English descriptions for displayed items; no unsupported machine-translated claims | production content crawl + source review | Planned |
| PE-043 | SEO/localization | Production extraction observes Arabic title on English Institutions route | Align route metadata generation with resolved locale and canonical alternates | `app/institutions/page.tsx`, middleware, `lib/seo.ts` | P2 | PE-023 | M / 3–5h / Medium | incorrect SERP/share title | direct English response has English title/description and correct canonical/hreflang | response metadata inspection + SEO tests | Planned |
| PE-044 | Performance/assets | Source inventory identifies large PDFs/images; transfer and LCP effect remains unmeasured | Measure route-level image/PDF bytes and generate derivative strategy while retaining originals | `public/**`, home/gallery/credentials components, image pipeline | P2 | PE-026, PE-028, PE-029 | L / 6–12h / Medium | slow first load or degraded document fidelity | byte/dimension map; measured first-viewport payload; originals unchanged; preview/download verified | browser waterfall + asset inventory + visual quality review | Planned |
| PE-045 | UX/content density | CI captures show very long About documents across tested locales/viewports; height alone is not a defect | Review hierarchy, repeated content, section navigation and reading flow without arbitrary page-height cap | `app/about/**`, About tabs and editorial components | P2 | PE-010, PE-024 | M / 4–8h / Medium | important content buried or repeated | no duplicate tracks; section hierarchy and navigation improve scanability; content retained | AR/EN screenshots at 375/1440 + content review | Planned |

### Updated priority totals

| Priority | Count |
|---|---:|
| P0 | 9 |
| P1 | 26 |
| P2 | 10 |
| P3 | 0 |
| **Total** | **45** |

These counts include the 35 original tasks, PE-036–PE-040 from the source-level verification addendum, and PE-041–PE-045 from production/browser evidence. Estimates remain planning ranges; no new task is marked complete by discovery alone.


| PE-046 | CI/CD reliability | A failure in one serial browser-capture step skips later independent route/theme/viewport evidence and artifact uploads | Separate independent acceptance groups into jobs or matrix entries; retain diagnostic and screenshot artifacts on failure while preserving an overall failing conclusion | `.github/workflows/*quality*.yml`, `scripts/capture-about-acceptance.mjs`, acceptance scripts | P1 | PE-041, PE-035 | M / 4–8h / Medium | incomplete evidence and hard-to-localize regressions | one failing route does not suppress unrelated capture groups; every group reports status and uploads available artifacts; workflow remains failed if any required group fails | CI run with deliberately failing isolated fixture plus full successful rerun | Planned |

### Revised priority totals

| Priority | Count |
|---|---:|
| P0 | 9 |
| P1 | 27 |
| P2 | 10 |
| P3 | 0 |
| **Total** | **46** |

PE-046 is a planning task only; no workflow configuration was changed. PE-041 remains the direct fix for the current failing assertion.

## Source-verification tasks integrated into the authoritative register

The following five tasks were previously specified in the source verification addendum but were absent as rows in this register. They are now integrated so IDs PE-001–PE-046 are continuous and the priority totals are auditable.

| ID | Domain | Task / current problem | Target solution | Files / evidence | Priority | Depends on | Size / estimate / confidence | Risk | Acceptance criteria | Verification | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| PE-036 | API security / architecture | Runtime verification of route × method × authentication × permission × data-source boundaries remains | Maintain the source-level matrix and execute positive/negative permission, method and response tests in the implementation/final test phases | `app/api/[...path]/route.ts`, `lib/mghal-api-runtime.mjs`, `mghal-backend/api-handler.mjs`, `admin-records.mjs`, `admin-media.mjs`, `admin-reports.mjs`; source matrix in verification addendum | P0 | PE-025, PE-030 | L / 8–12h / Medium | private data exposure or authorization regression | Every mapped route family has positive/negative test cases; bootstrap/login exceptions, 404/405, anonymous/authorized/unauthorized outcomes, cache headers and source are checked on one candidate SHA | Static source matrix complete; runtime API/permission tests + deployed header checks still required; no admin app changes | Ready |
| PE-037 | Media/cache | Public media uses a one-day cache header but immutability and invalidation are unverified | Prove media identifier replacement semantics, public/unlisted lifecycle, unpublish/archive behavior, CDN caching and purge/invalidation; then record retain/change recommendation | API runtime/handler, media routes, Vercel/CDN response evidence | P0 | PE-025, PE-030 | M / 4–8h / Low | stale or no-longer-public media remains cached | All lifecycle transitions and URL identity semantics documented; cache policy is safe for replacement/unpublish; no private media is shared-cached | Read-only source + HTTP/CDN behavior tests; no TTL change in planning | Planned |
| PE-038 | Database performance | Diary archive correlated lookup has no verified query plan/index evidence | Inspect representative read-only EXPLAIN plan, relevant indexes, row counts and latency | Diary query helpers, Neon read-only evidence where authorized | P1 | PE-026, PE-030 | M / 3–6h / Low | slow archive/detail/sitemap query | Query plan, index coverage, row-count assumptions and measurement conditions recorded; no schema/index change in this scope | Authorized read-only EXPLAIN (ANALYZE, BUFFERS) on representative data; otherwise remain Blocked | Planned |
| PE-039 | Sitemap reliability | Dynamic sitemap query failure may collapse into an empty result without an explicit failure signal | Verify partial/full database failure behavior and generated XML semantics | Sitemap route/helper, article and diary query helpers | P1 | PE-023, PE-030 | M / 3–5h / Medium | search engines receive incomplete sitemap as success | Valid empty dataset is distinguishable from dependency failure; partial failure behavior and status/output are documented and tested | Failure-injection/integration test + XML validation | Planned |
| PE-040 | Asset dependencies | 47 public HTML files and related CSS/JS may have hidden internal/external consumers | Build a machine-readable inbound reference graph before any cleanup or consolidation | `public/**/*.html`, `public/**/*.css`, `public/**/*.js`, Next imports, sitemap and public URL references | P1 | PE-005, PE-032 | L / 6–12h / Low | broken legacy pages or inbound links | Every asset has a classified owner and inbound references; unresolved/external consumers are retained; no file deleted without proof | Repository-wide reference scan + route/link verification | Planned |

## Execution phase and ownership contract

- **Accountable approver:** Project owner — approves scope, factual content, material residual risks and phase/release gates.
- **Responsible implementer:** Engineering lead / assigned developer — implements task and supplies commit-level evidence.
- **Verification:** QA/engineering reviewer — executes the listed checks and records exact SHA, environment, outcome and artifact.
- **Content facts/translations:** owner-approved source evidence is required before publication; no assumed affiliation or unreviewed translation.

| Primary phase | Task IDs |
|---|---|
| 0 — Prepare and verify baseline | PE-001, PE-025, PE-030, PE-035, PE-036 |
| 1 — Unify design system | PE-004, PE-005, PE-032, PE-034 |
| 2 — Shared shell and components | PE-003, PE-006, PE-007, PE-008 |
| 3 — Navigation and UX | PE-001, PE-002, PE-041 |
| 4 — Page-by-page public experience | PE-009–PE-023, PE-042, PE-043, PE-045 |
| 5 — Performance and data delivery | PE-020, PE-026–PE-031, PE-037–PE-039, PE-044 |
| 6 — Accessibility and responsive | PE-024 and applicable component/page fixes |
| 7 — Content and SEO | PE-014, PE-015, PE-017, PE-018, PE-021, PE-023, PE-033, PE-042, PE-043 |
| 8 — Comprehensive tests | PE-035 and full test strategy |
| 9 — Defect/regression closure | PE-041, PE-046, AUDIT-001–007 |
| 10 — Readiness and release | All accepted tasks and phase gates |

## Task register integrity

- IDs: PE-001 through PE-046, with no gaps.
- Priority totals: P0 9, P1 27, P2 10, P3 0; total 46.
- All tasks remain Planned except PE-018 (Blocked pending authoritative source evidence). Discovery or documentation does not mark an implementation task Done.
- Estimates are effort ranges, not delivery promises. Dependencies and task-specific acceptance/verification columns remain authoritative.
