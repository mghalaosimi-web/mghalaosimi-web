# M.GH.AL Public Experience — Final Master Plan

**Document status:** Final consolidated planning baseline; formal Gate 1 remains blocked pending evidence listed in the closure record.  
**Snapshot branch:** `feat/public-experience-two-day-plan-2026-12-20`  
**Current branch HEAD:** see PR #206 for the live value.  
**Source/CI evidence:** application/test source snapshot `33634570ee75131b74a1e639a2de3edb356d9f36`; follow-up CI snapshot `05cb6ca99dab1fdb4fcf775bc59a73dc0b357078`. Later commits in this planning follow-up changed documentation only.  
**Pull request:** [#206 — Draft, open, unmerged](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/206)  
**Production URL:** https://mghalaosimi-web.vercel.app  
**Scope:** Public visitor-facing M.GH.AL website only. Planning and analysis; no implementation authorization is implied.

## 1. Executive decision

This document is the single planning index and execution contract. It consolidates the architecture, page, design, navigation, performance, accessibility, content/SEO, testing, risk, dependency and task documents linked below.

**Planning outcome: NOT CLOSED — BLOCKED.** The work is sufficiently structured to begin bounded, non-destructive implementation-preparation tasks, but the formal planning exit criteria are not all evidenced. The remaining blockers are not hidden: runtime API permission/method/header verification against the mapped source matrix (PE-036), public media cache lifecycle, public legacy asset reference graph, specific Endlover classification remains deferred under the neutral Organization fallback; remaining route/canonical and runtime verification, and explicit owner approval of the consolidated baseline. No performance score is available. The latest quality workflow on this exact HEAD failed at the About navigation acceptance assertion; that CI issue is tracked as an implementation task, not silently treated as a pass.

The planning task does **not** authorize code changes, database changes, migrations, admin/auth changes, deployment, merge or paid infrastructure.

## 2. Scope and invariants

### Included
- Public Next.js App Router pages, route details, locale variants and shared visitor shell.
- Header, mobile navigation, footer, page templates, components, CSS/token ownership, public media and fonts.
- Public content presentation and existing public API consumption.
- Responsive behavior, Arabic/RTL and English/LTR, dark/light themes.
- Performance, accessibility, SEO, test planning, release evidence and regression control.

### Excluded and protected
- Separate `mghal-admin` Cloudflare Worker application and its auth/permissions/hosting.
- Neon schema changes, migrations, new databases, `prisma db push`, Cloudflare D1 recreation.
- Production data mutation, destructive asset cleanup, credentials/secrets changes.
- Production deployment, PR merge or branch replacement.
- New paid services or dependencies without a separate approval.
- Replacing the approved real portrait or inventing public facts, metrics, credentials, roles or affiliations.

Existing Neon PostgreSQL, current API contracts and current route identity are preserved until a separately approved change is justified by evidence.

## 3. Verified repository and architecture baseline

### 3.1 Current repository state
- Repository: [mghalaosimi-web/mghalaosimi-web](https://github.com/mghalaosimi-web/mghalaosimi-web).
- Branch: `feat/public-experience-two-day-plan-2026-12-20`.
- HEAD at review: `33634570ee75131b74a1e639a2de3edb356d9f36`.
- PR #206: open, Draft, unmerged; base `main`.
- PR contains 50 commits and 30 changed files at the captured snapshot. It already includes earlier application changes to `SiteHeader.tsx`, `ecosystem-redesign.css` and test scripts. This final planning task adds documentation only; it must not overwrite or imply ownership of those earlier code changes.
- App Router root is `app/`, not `src/app/`.
- Snapshot inventory in the source verification addendum: 25 App Router page entrypoints, 32 CSS files under `app/` and `public/assets/`, 274 tracked `public/` paths, 47 legacy/static HTML files, one catch-all Next API route file (two paths counted by the addendum as API route directory + route file), a 644-line shared backend handler and a 251-line public runtime adapter. A separate full repository CSS inventory counted 38 CSS files; these counts use different scopes and must not be conflated.
- Counts are snapshot-specific and must be refreshed at implementation start if HEAD changes.

### 3.2 Architecture flow

```mermaid
flowchart TD
  Browser[Visitor: locale, direction, theme, viewport] --> App[Next.js App Router: app/]
  App --> Layout[app/layout.tsx]
  Layout --> Shell[SiteHeader / SiteExperience / MobileBottomNav / Footer]
  Layout --> Pages[Public route entrypoints and detail pages]
  Pages --> Server[Server Components and route data]
  Pages --> Islands[Client interaction islands]
  Server --> Local[Typed local content and static assets]
  Server --> Runtime[lib/mghal-api-runtime.mjs]
  Runtime --> CatchAll[app/api/[...path]/route.ts]
  Runtime --> Handler[mghal-backend/api-handler.mjs]
  Handler --> Neon[(Existing Neon PostgreSQL)]
  App --> Public[public/: media, fonts, CSS/JS, legacy HTML]
  Layout --> SEO[Metadata, JSON-LD, sitemap and robots]
  Admin[mghal-admin Cloudflare Worker] -. separate / excluded .-> App
```

The diagram is a source-level relationship map, not a claim that every page queries Neon or that deployed network paths have been traced.

### 3.3 Shared shell and styles
- `app/layout.tsx` mounts `SiteExperience`, `SiteHeader`, page content, footer, `MobileBottomNav`, structured data and Vercel Speed Insights.
- Direct CSS import order: `app/globals.css`, `app/mghal-portfolio.css`, `app/certificates/certificate-ui.css`, `app/site-experience-v1.css`, `app/ecosystem-redesign.css`.
- Head links include `/assets/design-tokens.css` and `/assets/social-engagement.css`.
- Canonical ownership contract:
  1. `public/assets/design-tokens.css`: brand primitives, semantic feedback, focus, geometry and elevation primitives.
  2. `app/mghal-portfolio.css`: Next.js semantic `--mghal-color-*` aliases and shared shell styles.
  3. `app/ecosystem-redesign.css`: legacy `--ux-*` compatibility aliases only; no competing brand palette.
  4. `app/site-experience-v1.css`: motion/content/shared-shell refinements using canonical tokens.
  5. `app/globals.css`: legacy/global utilities; migrate only after selector dependency tracing.
  6. `app/home.css` and feature CSS: route/feature-specific presentation.
- Later CSS rules can override earlier rules. A token ownership map does not prove computed styles or parity in a real browser. No CSS or asset is approved for deletion based on naming similarity.

### 3.4 Server/client and data boundaries
- Route pages are generally async server entry points; client islands include navigation, site experience, explorers, credential center/detail, gallery, diaries, About tabs and contact form.
- `SiteHeader` currently owns client theme state, persists `mghal:theme` in localStorage and applies the theme after mount. First-paint flash/hydration behavior remains a browser-measurement item.
- `SiteExperience` loads visitor/social engagement behavior and registers a service worker; payload, privacy, lifecycle and route behavior need runtime inspection.
- `/diaries` and `/posts` are `force-dynamic` and data-backed. Diaries calls `getDailyPosts(50)`; Posts calls `getPublishedArticles(locale, 50)`.
- `app/api/[...path]/route.ts` dispatches GET, HEAD, POST, PATCH, DELETE and OPTIONS to `lib/mghal-api-runtime.mjs`; runtime routes selected health/public/admin/diary paths to the shared handler, enforces allowed methods and request size, and uses the existing PostgreSQL pool. Source evidence describes admin session/permission checks and public published-only filters, but the full route × method × permission × source matrix remains open.
- API responses default to no-store in the inspected source; public media is a one-day public-cache exception. This does not prove media URLs are immutable or CDN invalidation is safe.
- Do not change dynamic rendering, cache headers, query patterns or data contracts until freshness, publication lifecycle, privacy and invalidation are proven.

## 4. Public route inventory and acceptance contract

The source addendum enumerates 25 App Router page entrypoints. The route-family audit adds visitor intent and page-specific acceptance requirements. All route tests must also cover direct URL load, refresh, internal navigation, correct status/canonical/metadata, error/empty/loading states where applicable, and no console/hydration/network failures.

| Route family / entrypoints | Purpose and key acceptance |
|---|---|
| `/` | Identify M.GH.AL immediately; real approved portrait; concise verified role; clear paths to About, Projects, Skills, Research, Credentials and Contact; featured content is evidence-backed; no duplicate/overloaded first screen; static and dynamic sections separated deliberately. |
| `/about` | Biography, education and professional direction; professional and personal tracks remain distinct; accessible navigation; verified facts; current CV only; no duplicate stacked tracks. |
| `/skills` | Meaningful skill domains; no invented proficiency percentages; evidence/project links where available; accessible filters and consistent icons. |
| `/projects`, `/en/projects`, `/projects/[slug]`, `/en/projects/[slug]` | Correct project-specific media, localized title/summary/status, truthful lifecycle state, complete verified links, detail metadata and responsive cards. |
| `/labs` | Clearly experimental/learning status; distinguish prototype from production; purpose, limits, technologies and useful empty/filter states. |
| `/research` | Distinguish planned/in-progress/submitted/published; valid references and metadata; readable long-form content and Arabic/English direction. |
| `/credentials`, `/credentials/[slug]` | Candidate canonical archive; verified issuer/date/credential ID; preview and original download; no false verification. |
| `/certificates`, `/certificates/[slug]` | Compatibility route family; verify actual redirect/canonical behavior before changing; no duplicate archive or broken legacy links. |
| `/photos` | Responsive gallery, optimized derivatives with originals retained, useful alt/captions, lazy loading, keyboard lightbox and focus restoration. |
| `/contact` | Minimal labeled fields, client/server validation, duplicate/spam protection, preserved input on recoverable error, explicit sending/success/failure feedback and alternate channels. |
| `/diaries`, `/diaries/[slug]`, `/en/diaries`, `/en/diaries/[slug]` | Published/public visibility, correct locale policy, pagination/archive, freshness/invalidation, readable story viewer, no Arabic story descriptions in English without an approved translation. |
| `/posts`, `/posts/[slug]` | Published-only filtering, correct locale, metadata/cover image, pagination, canonical/detail behavior and safe data handling. |
| `/organizations`, `/organizations/[slug]`, `/organizations/edunivora` | Correct entity type, ownership/relationship, official name/logo/links and no unsupported institutional claims. |
| `/institutions` | Correct institution/initiative distinctions; locale-correct title/description/canonical; Endlover remains neutral until primary evidence supports a more specific classification. |
| `/edunivora` | Consistent with organization/institution directory; no duplicate or contradictory facts; verify its relationship and canonical route. |
| Global shell | Header, grouped More disclosure, active state, language/theme controls, skip link, footer and mobile bottom navigation remain accessible and consistent on every route. |

**Supporting route and legacy note:** the shared header currently has six direct destinations (Home, About, Skills, Projects, Research, Contact) and seven grouped under More (Posts, Organizations, Institutions, Labs, Credentials, Photos, Diaries). This is the intended planning baseline; it must pass keyboard, discoverability and mobile acceptance before being treated as final behavior. The 47 public HTML files and legacy resources are not all App Router routes and require separate reference-graph coverage.

## 5. Design system — binding planning contract

### 5.1 Palette
| Role | Dark | Light |
|---|---|---|
| Canvas | `#0B1220` | `#FFFFFF` |
| Main brand accent | `#D4AF37` | `#0F2958` |
| Supporting blue | `#315A85` existing dark token where contrast permits | `#1E3A8A` |
| Action accent | restrained gold | `#E5850A` |
| Surface | existing semantic dark surfaces | white / neutral `#F3F5F7` |
| Text | existing semantic light text | deep navy / accessible dark text |
| Border | existing semantic dark border | existing light border |
| Status | semantic success/warning/error/info only | semantic success/warning/error/info only |

No green decorative brand accent. Semantic success may use a distinct accessible status color; it must not become brand decoration. Do not assume a hex pair passes contrast—measure text, focus, borders and states.

### 5.2 Token and component rules
- Brand primitives remain in `public/assets/design-tokens.css`; semantic aliases in `app/mghal-portfolio.css`; `--ux-*` aliases only in `app/ecosystem-redesign.css`.
- Do not add a competing token system or redefine the same primitive in route CSS.
- Use logical CSS properties for RTL/LTR; isolate URLs, IDs, code and mixed-direction values.
- Use Server Components by default; client components only for genuine interaction.
- Keep page-family templates distinct: editorial, list/index, detail, document archive, gallery, journal and contact.
- Shared primitives: page container, page heading, button/icon button, card variants, tags/status, fields, tabs/filters, dialog/viewer, notices, empty/error/loading states, breadcrumbs and footer.
- Component states: default, hover, focus-visible, active, disabled, loading, success and error as applicable.
- Minimum target height 44px for primary touch controls where layout permits; icon-only controls require accessible names.
- Focus is visible and never communicated by color alone; honor reduced motion.
- Images preserve originals; derivatives are separate and quality-reviewed. Official portrait must remain the real approved photo.

### 5.3 Numeric design scale for implementation
The current repository has mixed local breakpoints and partial geometry tokens. The following is the target scale to consolidate toward, not a claim that current CSS already conforms:
- Spacing base: 4px; scale 4, 8, 12, 16, 24, 32, 48, 64, 80px.
- Type scale: body 16px / line-height 1.7–1.9; supporting 14px; metadata 12px; card title 20–22px; section title 28–32px; page title 36–44px; display 48–56px. Use fluid clamps where a viewport transition requires it.
- Radius: 8px controls, 12px cards, 14–16px panels, full pill only for compact tags.
- Content width: 1180px standard; 1280–1320px only for documented wide/home/gallery layouts.
- Breakpoint targets: 600px mobile, 850px tablet/compact desktop, 1100px desktop navigation transition; consolidate current 600/650/700/850/1100 rules against actual component behavior before removing any rule.
- Control heights: 40px compact, 44–48px primary; touch target at least 44×44 CSS px where feasible.
- Motion: 150–200ms restrained transitions; no essential information conveyed only by motion; disable/reduce nonessential motion under `prefers-reduced-motion`.
- Font policy: retain current local/system stack (Inter with IBM Plex Sans Arabic and system fallbacks where already declared); do not add a font package or external font request until actual font files, coverage, licensing and transfer are audited.

These values establish the target specification; contrast, Arabic typography and breakpoint fit still require design/browser validation.

## 6. Navigation and user journeys

### 6.1 Intended information architecture
- Primary direct links: Home, About, Skills, Projects, Research, Contact.
- Secondary disclosure: Posts, Organizations, Institutions, Labs, Credentials, Photos, Diaries.
- Credentials is the primary archive destination; Certificates remains a compatibility route pending verified redirect/canonical behavior.
- Header provides explicit active-route state, accessible More disclosure, language switch and theme switch. Mobile bottom navigation remains a supporting shortcut, not a replacement for full navigation.
- Detail pages use breadcrumbs/back-to-parent and related links.
- Preserve every approved destination and legacy URL until redirects and inbound links are verified.

### 6.2 Main journeys and success criteria
| Journey | Expected steps | Success / likely friction |
|---|---|---|
| First visit → identity | Home → hero/identity → About or Projects | Role and identity understood in first screen; no duplicate CTA noise. |
| Explore profile | Home → About → education/experience → CV if valid | Clear biography and distinct professional/personal track; no unsupported facts. |
| Explore projects | Home/Projects → filter or card → detail → repository/demo | Correct status and project-specific asset; no broken external link. |
| Credentials | More → Credentials → item → verify/download | Archive discoverable, original available, no false verification. |
| Research/Labs | Direct/More destination → index → detail/reference | Planned vs published and experiment vs production remain distinct. |
| Contact | Header/footer → Contact → complete fields → submit → result | Keyboard-usable form, errors associated, explicit outcome, input preserved on recoverable failure. |
| Mobile use | Load route → use bottom nav/header → detail → back | No overlap, clipping, accidental swipe navigation or inaccessible hidden menu. |
| Language change | AR → EN → same/nearest equivalent route | Correct locale, direction, title, canonical/hreflang; no lost destination or untranslated text. |
| Theme change | Toggle dark/light → navigate/reload | Choice persists; no flash/hydration mismatch; contrast remains compliant. |
| Long-form reading | Research/Diary/About → section navigation → related item | Clear heading hierarchy, readable measure, reduced-motion behavior, no unnecessary interaction barriers. |

## 7. Performance plan and measurable targets

Targets are acceptance thresholds, not current measurements:
- LCP ≤ 2.5s
- INP ≤ 200ms
- CLS ≤ 0.1

Measure FCP, TTFB, Speed Index, TBT, JS/CSS transferred and executed, image/PDF/font bytes, request count, critical request chains, cache behavior, long tasks, hydration cost and memory when the browser tooling supports it.

### Measurement protocol
1. Record production/candidate URL, exact SHA, timestamp, region, browser/tool versions and hosting mode.
2. Representative routes: Home, About, Projects, Credentials, Diaries, Research, Photos, Contact; include a dynamic route and a large-media route.
3. Scenarios: mobile and desktop; fast broadband, mid-tier mobile and constrained mobile; cold and warm cache; dark/light; AR/RTL and EN/LTR.
4. Run at least three repetitions per scenario; report median and spread (min/max or IQR). Never select the best run as the result.
5. Separate Lighthouse lab data from field CrUX/RUM. If field data is unavailable, label it unavailable.
6. Record raw JSON/trace, network waterfall, request/resource sizes and evidence link. Do not infer site performance from CI step duration or extraction-service latency.

### Optimization decision protocol
| Candidate issue | Evidence required | Allowed direction after evidence | Main risk / verification |
|---|---|---|---|
| Large images/PDFs | asset byte/dimension map + waterfall + LCP impact | responsive derivatives, lazy loading, on-demand PDF viewer; preserve originals | visual fidelity/document readability; compare before/after bytes and screenshots |
| Excess JS/client islands | route bundle + long-task/hydration trace | server-render stable content, defer optional scripts, narrow client boundaries | broken interactions/hydration; interaction regression and bundle report |
| CSS overhead/cascade | shipped CSS by route + selector/ownership graph | incremental layer consolidation | visual regressions; route/theme screenshot matrix |
| API/DB latency | request trace, API timing, authorized read-only query evidence | remove duplicate calls, bound fields, optimize query only after proof | stale/private data, pool pressure; cache/privacy and query tests |
| TTFB/dynamic rendering | cold/warm server traces and route dependencies | selective static/cached rendering only where safe | stale/unpublished/private content; freshness/invalidation tests |
| Fonts | transfer waterfall, local file audit, font swap/CLS | subset/preload only critical local fonts | glyph/weight/CLS regressions; Arabic/Latin visual test |

No expected percentage improvement is promised. No database schema/index/migration change is included.

## 8. Accessibility and responsive acceptance

Reference standard: WCAG 2.2 AA. This is a target, not a compliance assertion.

Required checks:
- Keyboard-only completion of all primary journeys; logical focus order; visible focus; skip link; disclosure expanded state; dialog focus trap/Escape/restore.
- Semantic landmarks, heading hierarchy, accessible names, link purpose, labels/hints/errors and async status announcements.
- Contrast of text, muted text, borders, focus, status and disabled states in both themes.
- Meaningful image alt; empty alt for decorative images.
- Form errors identified in text and programmatically associated; recoverable errors preserve user input.
- 200% zoom/reflow; narrow viewport; no horizontal page overflow.
- Touch target and spacing; screen-reader smoke tests for nav, tabs, filters, gallery, PDF viewer and form.
- `prefers-reduced-motion` support; animation never required for comprehension.
- Automated axe/accessibility scripts supplement manual checks; zero automated violations alone is not certification.

Responsive reference widths: 320, 360, 375, 390, 430, 600, 768, 850, 1024, 1100, 1280 and 1440 CSS px. The formal screenshot minimum remains 375 and 1440, with intermediate widths required for breakpoint and defect coverage.

## 9. Content, localization and SEO contract

For every indexable route verify unique title/description, canonical, locale alternates/hreflang, robots, HTTP status, Open Graph, Twitter metadata, valid JSON-LD, sitemap membership, internal links and redirect chains. Keep canonical URLs consistent with the actual route taxonomy.

Content integrity rules:
- Preserve the correct public identity and role line.
- No fabricated credentials, statistics, endorsements, affiliations, dates, publication statuses, project readiness or performance claims.
- Arabic and English must be equivalent in meaning; do not expose raw Arabic diary text on English routes as if translated.
- Project names/statuses, organization names and certificate issuer/IDs must trace to source records.
- Keep real portrait and original media; use reviewed translations only.
- Search Console indexing is diagnostic evidence, not a guaranteed engineering outcome.

Known follow-ups: diary/story descriptions are shared single-language fields in current source and appear in English routes; English project cards use `summaryEn/statusEn`. An Arabic title was observed on English Institutions and requires persisted-locale metadata verification.

## 10. Test and release strategy

A script existing is not a passing test. Each result must include exact SHA, environment, command/URL, tool version, exit code/outcome, logs/screenshots and limitations.

### Test layers
1. Unit/data helpers: locale mapping, formatters, content schema, URL/canonical helpers.
2. Integration/API: endpoint × method × auth/permission × cache × data-source matrix; public-only and admin-denied cases.
3. Component: nav disclosure, tabs, filters, forms, dialogs/viewers, empty/error/loading states.
4. Routes: every canonical and supporting path, detail route, redirect, direct refresh and locale variant.
5. Navigation: direct links, More closed/open, active nested routes, back/forward, keyboard, mobile.
6. Responsive/visual: route × viewport × locale × theme; screenshot evidence.
7. RTL/LTR and Dark/Light: bidi, localized metadata, layout, contrast and persisted preference.
8. Accessibility: automated plus manual keyboard, zoom, screen-reader and reduced motion.
9. SEO: metadata, canonical/hreflang, robots, sitemap, JSON-LD, redirects, noindex/staging leakage.
10. Performance: repeatable Lighthouse/DevTools/network/field measurements; report medians.
11. Build/static quality: lint, typecheck, audits, tests, production build.
12. Regression: targeted tests plus full final candidate run; same SHA for all final evidence.
13. Release: PR diff review, deployment config, rollback, post-deploy smoke and recorded deployment ID; only after explicit owner authorization.

### Current CI evidence on exact HEAD
- Quality workflow run [50685660233](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660233), run #2209: **FAILED**. Steps 1–36 passed, including dependency/security checks, targeted audits/tests, lint, typecheck, production build, admin 375/1440, certificate 375/1440 and diaries/reels/homepage mobile captures. About V2 captures were generated for AR/EN × dark/light × 375/1440; step 37 then failed at `scripts/capture-about-acceptance.mjs:78` with `ar navigation link is clipped/outside the nav: المنشورات`. Subsequent About evidence validation, Organizations captures, bilingual route matrix and artifact uploads were skipped.
- Projects Center v2 verification [50685660111](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660111), run #689: **PASSED**, including lint, typecheck, SEO/sitemap, build, project screenshots and artifact upload.
- Source confirms six direct nav links and seven links inside a closed `details.mghal-nav-more`; the test enumerates all 13 anchors while More is closed and checks all bounding boxes. The assertion is invalid for hidden anchors. This is a confirmed test-harness defect; it is not proof of visible navigation clipping. The correct test must assert direct links + More summary while closed, then open More and assert all seven links, bounds and keyboard/focus behavior.
- Overall quality CI is **not green**. The separate passing workflow does not override the failed quality workflow.

## 11. Risks and controls

| Risk | Severity | Control / closure evidence |
|---|---|---|
| CSS cascade conflicts | Critical | selector/import ownership graph, incremental migration, rollback and screenshot matrix |
| Over-generalized templates | High | page-family templates, route acceptance and owner review |
| Legacy HTML/CSS/JS hidden consumers | High | reference graph; preserve unresolved consumers |
| Cache freshness/privacy failure | Critical | route data classification, authorization, freshness SLA, invalidation and header tests |
| API catch-all auth/method exposure | High | complete method × route × permission × source matrix; tests |
| Media one-day cache stale after unpublish/replace | Critical | identifier immutability, lifecycle and CDN invalidation evidence |
| RTL/LTR/theme divergence | High | full route × locale × theme × viewport matrix |
| Hidden navigation destination | High | visible/expanded disclosure and keyboard tests |
| Unlocalized English content / metadata | Medium | reviewed locale data, persistent locale metadata checks |
| Large media payload | High | measured waterfall and derivatives; preserve originals |
| Unsupported public facts/classification | High | primary-source evidence or neutral classification |
| Test harness false failure / missing artifacts | High | PE-041 and PE-046, isolated jobs and artifact retention |
| Performance target reported as result | Medium | raw repeated measurements and lab/field separation |
| Admin/DB/deployment scope creep | Critical | strict scope boundary and separate owner-approved change request |

The full risk register remains the detailed source for probability, impact and owner gates.

## 12. Unified execution phases and task dependencies

The task register is the authoritative detailed backlog: [PUBLIC_EXPERIENCE_TASK_REGISTER.md](PUBLIC_EXPERIENCE_TASK_REGISTER.md). It contains 46 tasks PE-001–PE-046 with priority, dependencies, estimated effort, risk, acceptance criteria, verification and status. All remain Planned except PE-018, which is Blocked pending primary-source evidence. No task is Done based on documentation or discovery.

| Phase | Goal and ordered task groups | Exit evidence |
|---|---|---|
| 0 — Prepare and verify baseline | PE-001, PE-025, PE-030, PE-035, PE-036; refresh SHA/routes/env; execute the already documented API matrix and verify CI commands | reproducible baseline, route map, API boundaries, exact candidate SHA |
| 1 — Unify design system | PE-004, PE-005, PE-032, PE-034; settle token ownership, cascade graph, theme bootstrap decision | canonical tokens, selector ownership, no competing palette, theme behavior proven |
| 2 — Shared shell/components | PE-003, PE-006, PE-007, PE-008 | shared primitives/variants and page-family mapping; component tests |
| 3 — Navigation and UX | PE-001, PE-002, PE-041; navigation hierarchy, active state, More disclosure, mobile shortcuts | all destinations reachable by pointer/keyboard/touch, no clipping, route journey evidence |
| 4 — Public pages one by one | PE-009–PE-023, PE-042, PE-043, PE-045 | each route accepted with content, responsive, locale/theme, empty/error states and SEO |
| 5 — Performance and data delivery | PE-020, PE-026–PE-031, PE-037–PE-039, PE-044 | measured baseline and improvements, safe freshness/cache behavior, asset map and query evidence |
| 6 — Accessibility and responsive | PE-024 plus relevant component/page fixes | WCAG 2.2 AA target checks, manual journeys, viewport/zoom/reduced-motion evidence |
| 7 — Content and SEO | PE-014, PE-015, PE-017, PE-018, PE-021, PE-023, PE-033, PE-042, PE-043 | source-backed claims, locale parity, canonical/alternate/schema/sitemap correctness |
| 8 — Comprehensive tests | PE-035 and all route/component/API/performance/accessibility/SEO checks | all required checks pass on the same final SHA; evidence archive complete |
| 9 — Defect and regression closure | PE-041, PE-046, defect-register findings AUDIT-001–007, all P0/P1 regressions | no unresolved P0/P1 defect; failures and skipped evidence resolved |
| 10 — Readiness and release | all task/gate evidence; final PR review, rollback and explicit owner release approval | one controlled release only after all gates; production smoke evidence |

Dependencies in the task register take precedence over this phase grouping. A task may be prepared earlier but cannot bypass its prerequisite or evidence gate.

### Priority baseline
- P0: 9 tasks.
- P1: 27 tasks.
- P2: 10 tasks.
- P3: 0 tasks.
- Total: 46 tasks.

Estimates are engineering effort ranges, not calendar promises. The two-day target is a planning window, not a commitment to compromise quality or skip acceptance.

## 13. Decisions binding on implementation

1. Keep public website work separate from `mghal-admin`.
2. Preserve existing Neon/API/data contracts; no migrations or new database in this scope.
3. Preserve routes, canonical behavior and legacy assets until redirect/reference evidence supports a change.
4. Canonical brand primitives live in `public/assets/design-tokens.css`; semantic aliases in `app/mghal-portfolio.css`; `ecosystem-redesign.css` is compatibility-only.
5. Use the palette and numeric design targets in Section 5; no green brand decoration.
6. Server Components by default; Client Components only for actual interaction.
7. Use page-family templates, not a universal page layout.
8. Keep diaries/posts dynamic until freshness, publication, privacy and invalidation are proven.
9. Keep media originals; derivatives are separate and evidence-tested.
10. WCAG 2.2 AA is the acceptance target, not a current compliance claim.
11. No unsupported identity, project, credential, organization or publication claims.
12. No cache TTL, index, schema or database change by assumption.
13. CI failure cannot be reclassified as pass because earlier steps succeeded.
14. No merge, deployment or release without explicit owner approval.

## 14. Status classification

- **Resolved:** verified fact or decision with evidence.
- **Specified:** complete requirement and measurable acceptance criterion exists.
- **Decision required:** a choice cannot be made from available facts; name approver and alternatives.
- **Execution measurement required:** requires browser/provider/database/tool evidence.
- **Implementation required:** decision is clear; code change is deliberately deferred.
- **Out of scope:** excluded by the project boundary.

A task may be specified and still require execution measurement. Do not use a planning status as a substitute for implementation/test status.

## 15. Linked specialist documents

### Core planning documents
- [Two-day execution plan](PUBLIC_EXPERIENCE_TWO_DAY_EXECUTION_PLAN.md)
- [Baseline audit](PUBLIC_EXPERIENCE_BASELINE_AUDIT.md)
- [Design-system ownership](PUBLIC_DESIGN_SYSTEM_OWNERSHIP.md)
- [Architecture inventory](PUBLIC_EXPERIENCE_ARCHITECTURE_INVENTORY.md)
- [Architecture audit](PUBLIC_EXPERIENCE_ARCHITECTURE_AUDIT.md)
- [Page-by-page audit](PUBLIC_EXPERIENCE_PAGE_AUDIT.md)
- [Route acceptance matrix](PUBLIC_EXPERIENCE_ROUTE_ACCEPTANCE_MATRIX.md)
- [Design specification](PUBLIC_EXPERIENCE_DESIGN_SPEC.md)
- [Performance measurement plan](PUBLIC_EXPERIENCE_PERFORMANCE_MEASUREMENT_PLAN.md)
- [Performance plan](PUBLIC_EXPERIENCE_PERFORMANCE_PLAN.md)
- [UX visual audit specification](PUBLIC_EXPERIENCE_UX_VISUAL_AUDIT.md)
- [Accessibility audit](PUBLIC_EXPERIENCE_ACCESSIBILITY_AUDIT.md)
- [Content and SEO integrity](PUBLIC_EXPERIENCE_CONTENT_SEO_INTEGRITY.md)
- [Risk register](PUBLIC_EXPERIENCE_RISK_REGISTER.md)
- [Phase gates](PUBLIC_EXPERIENCE_PHASE_GATES.md)
- [Decision log](PUBLIC_EXPERIENCE_DECISION_LOG.md)
- [Test strategy and CI evidence](PUBLIC_EXPERIENCE_TEST_STRATEGY.md)
- [Source verification addendum](PUBLIC_EXPERIENCE_VERIFICATION_ADDENDUM.md)
- [Task register — 46 tasks](PUBLIC_EXPERIENCE_TASK_REGISTER.md)

### Audit evidence
- [Comprehensive audit](audits/PUBLIC_EXPERIENCE_COMPREHENSIVE_AUDIT.md)
- [Defect register](audits/PUBLIC_EXPERIENCE_DEFECT_REGISTER.md)
- [UX/visual findings](audits/PUBLIC_EXPERIENCE_UX_VISUAL_FINDINGS.md)
- [Performance results/status](audits/PUBLIC_EXPERIENCE_PERFORMANCE_RESULTS.md)
- [Scorecard](audits/PUBLIC_EXPERIENCE_SCORECARD.md)
- [Improvement backlog](audits/PUBLIC_EXPERIENCE_IMPROVEMENT_BACKLOG.md)

### Formal closure
- [Planning closure record](PUBLIC_EXPERIENCE_PLANNING_CLOSURE.md)

## 16. Handoff to execution

The execution lead starts by checking out the exact approved branch/HEAD, refreshing the route and CI baseline, then taking PE-001 and PE-025/030/036 in dependency order. Do not begin broad styling until PE-004/005 ownership and selector graph are reviewed. Implement one small task group at a time, reference task IDs in commits/PR notes, capture focused evidence, update task status only after acceptance, and preserve rollback. Do not change API/cache/database/admin behavior as a side effect of a visual task. The final campaign starts after implementation is complete and runs on one immutable candidate SHA.

**This master plan is the single navigation/index document; detailed specialist specs remain linked references and the task register remains the authoritative task-level contract.**

## 10.1 Latest current-HEAD CI result — `5580214b26e3f83b9a154708775f860ccddb13a6`

- Quality workflow [50687258804](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258804), run #2229: **FAILED** at step 37, About V2 acceptance, with `ar navigation link is clipped/outside the nav: المنشورات` at `scripts/capture-about-acceptance.mjs:78`. Steps 1–36 passed; About review, Organizations, bilingual matrix and artifact-upload steps 38–47 were skipped.
- Projects Center v2 verification [50687258806](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258806), run #709: **PASSED**.
- Source confirms that the script measures all 13 nav anchors while seven are inside a closed More disclosure. The test-harness defect is confirmed; visible clipping remains unproven.
- The quality workflow is not green. PE-041 and PE-046 remain required implementation tasks. The passing sibling workflow does not override the quality failure.

## Execution authorization addendum — 2026-12-21

The original planning snapshot above remains historically accurate for its creation date. The project owner subsequently gave explicit authorization in the active conversation to execute the plan directly on the isolated feature branch and PR #206. Implementation is now underway under these boundaries:

- Work only on `feat/public-experience-two-day-plan-2026-12-20`; do not merge PR #206 or deploy production.
- Preserve database schemas, migrations, production data, Cloudflare D1 deletion state, authentication/authorization configuration, secrets, admin application behavior and original media assets.
- Prefer source inventories and non-destructive changes before consolidation; do not remove legacy files until consumer evidence exists.
- Record implementation separately from verification. A source inventory or static regression does not count as deployed/runtime verification.
- Keep the release gate closed until the route, security, performance, accessibility, responsive, SEO and final acceptance criteria have evidence on a single candidate SHA.


---

## Execution addendum — 2026-12-24 (post-PR #209 production release)

This addendum records the current execution evidence without rewriting the historical planning baseline above.

### Verified release state
- PR [#209](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/209) was merged to `main` on 2026-12-24.
- Merge commit: `74dc1c770db77cccb75c5634773f6a49bd445ed3`.
- Vercel production deployment `dpl_GMhgHu8DXmG3XFn7syNr7uC5Xevi` is `READY`, target `production`, and aliases include https://mghalaosimi-web.vercel.app. Its source is the merge commit above.
- EduNivora is represented as an independent joint education/technology initiative, not a college and not an M.GH.AL organization branch.

### Latest acceptance evidence and open gate
- Candidate `effbe6f48d38261587e13204a10bd1ecebd9e9f6`: lint, typecheck, integrated build, 104 axe-core combinations with zero reported violations, and 52 local production-build performance measurements passed as recorded in PR #210. The performance figures are laboratory measurements, not field Core Web Vitals; INP/CrUX were unavailable.
- PR [#210](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/210) remains open and unmerged. Its later head `ace82045fac1b570e84695d4177e61e2f5eb7d88` has Projects Center verification passed, but quality workflow [51496378749](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378749) failed at `scripts/capture-content-matrix.mjs:106`: the contact-form simulated error-state assertion did not match. Do not merge PR #210 until the test expectation or product behavior is resolved and the full required workflow passes on one immutable head SHA.
- Live production audit evidence in PR #210: 50/50 crawled pages returned HTTP 200; this was capped at 50 and is not a full 111-URL crawl. Lighthouse completed 17/20 samples; some mobile LCP samples exceed 2.5s and INP was not returned. Therefore do not declare all Core Web Vitals targets achieved.
- The sitemap was processed by Search Console with no reported warnings/errors; checked new institutional routes were not yet known to Google at the inspection time. This is not proof of indexing failure or a reason to alter robots/canonical rules.

### Remaining release tasks (priority order)
1. **P0 — PR #210 test gate:** resolve the contact error-state assertion, rerun full quality and Projects Center checks, review final diff, then consider merge only if both are green.
2. **P1 — production performance:** obtain repeatable mobile/desktop field or throttled lab measurements for LCP/INP/CLS, especially About and credential routes; do not infer INP from LCP.
3. **P1 — accessibility:** retain the zero-violation axe evidence as automated coverage, then complete manual keyboard and screen-reader review for representative routes.
4. **P2 — SEO editorial:** review 10 long and 5 short meta descriptions and 3 long titles; preserve truthful content and canonical compatibility for `/certificates/*` → `/credentials/*`.
5. **P2 — indexing observation:** re-check Search Console for the new institutional URLs after crawl opportunity; do not force indexing claims.
6. **Governance:** keep unrelated, legacy, broad platform, admin, database, and research PRs out of this public-site release unless their scope is separately authorized and independently verified.

No database, migrations, secrets, DNS, admin, WAYNAH, or mghal-research changes are part of this addendum. Production is already deployed; no additional production deployment is requested by this status update.


## Parallel closure checkpoint — 2026-12-24 20:34 Asia/Aden

This checkpoint records a fresh GitHub read of the current PR heads and workflow evidence. It supersedes any earlier statement that PR #210's quality workflow was still running.

### PR #210 — public route acceptance and accessibility coverage
- PR: https://github.com/mghalaosimi-web/mghalaosimi-web/pull/210
- Head branch: `test/public-route-audit-coverage-2026-12-24`
- Head SHA: `ace82045fac1b570e84695d4177e61e2f5eb7d88`
- Base: `main` at `74dc1c770db77cccb75c5634773f6a49bd445ed3`
- Current metadata: open, not merged, mergeable according to GitHub metadata; mergeability alone does not override the required failed check.
- Quality workflow run [51496378749](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378749): completed FAILURE. The validate job's steps 1–59 passed; the contact/Labs capture step 53 itself completed, but the final aggregate gate step 60 failed because the acceptance evidence group reported failure.
- Exact Playwright assertion in the job log: `AssertionError: Contact form must render its error state.` at `scripts/capture-content-matrix.mjs:106`.
- Projects Center verification run [51496378808](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378808): SUCCESS.
- Source inspection confirms `components/ContactForm.tsx` renders the server/API-provided `error.message` directly into a `role="alert"` paragraph after a non-2xx response. The browser test injects a simulated 503 response and then expects the injected message to appear. The log does not include the rendered alert text, so the exact runtime discrepancy is not yet established. Do not weaken the assertion or change application behavior without capturing the actual alert text and confirming the intended contract.
- The run's asset audit totals were 384 source files, 241 public files, 202 references, 127 resolved, 75 unresolved local references, 114 unreferenced public files and 31 external HTTP references. These are scanner findings, not proof that all unresolved paths are broken or all unreferenced files are deletable. Preserve all assets until each finding is classified.
- Decision: do not merge PR #210 until the contact-error regression is diagnosed, fixed with a meaningful test, and the required workflow passes on one immutable head SHA.

### PR #204 — bilingual article comments
- PR: https://github.com/mghalaosimi-web/mghalaosimi-web/pull/204
- Head branch: `fix/article-comments-localization-2026-12-20`
- Head SHA: `397036f0162aedcaa82e64a94f33e0f7a2210120`
- PR base SHA is `1bb974faba9bea39d315b4da29ec4df303fe8371`; current main is `74dc1c770db77cccb75c5634773f6a49bd445ed3`.
- Compare `main...fix/article-comments-localization-2026-12-20`: status DIVERGED, 7 commits ahead and 21 commits behind; merge base `1bb974faba9bea39d315b4da29ec4df303fe8371`. GitHub currently reports `mergeable=false`.
- The four changed files are `.github/workflows/mghal-next-quality.yml`, `public/assets/social-engagement.js`, `scripts/capture-content-matrix.mjs`, and `scripts/test-posts-publishing.mjs`.
- The last recorded quality and Projects Center runs for the PR head were successful (runs [50670874902](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50670874902) and [50670874843](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50670874843)); these are historical head checks and do not establish compatibility with the current main.
- Decision: do not merge. Reconcile the branch with current main, resolve the actual merge conflicts without dropping either side's changes, then rerun required checks. No conflict resolution is claimed in this checkpoint.

### Documentation branch and release status
- Documentation branch `docs/public-experience-closure-2026-12-24` compares cleanly with main: 0 commits behind main; documentation changes are ahead; merge base is current main `74dc1c770db77cccb75c5634773f6a49bd445ed3`.
- PR #209 remains merged at `74dc1c770db77cccb75c5634773f6a49bd445ed3`; production deployment previously confirmed READY on that SHA.
- PR #206 is confirmed merged. Earlier text in the execution ledger that labels it open/Draft is historical and must not be read as current status.
- Overall decision remains **PARTIALLY RELEASED; FINAL ACCEPTANCE OPEN**. Do not claim the full plan is complete. No merge or production deployment is performed by this documentation checkpoint.

---

Independent audit checkpoint — 2026-12-24 20:36 +03:00

- Current main remains `74dc1c770db77cccb75c5634773f6a49bd445ed3`; Vercel production deployment `dpl_GMhgHu8DXmG3XFn7syNr7uC5Xevi` remains `READY` on that SHA. No deployment was initiated.
- PR #209 is merged. PR #210 remains open: quality run [51496378749](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378749) failed at the aggregate acceptance gate; Projects Center run [51496378808](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/51496378808) passed. The quality job's preceding source/static checks, consolidated acceptance, responsive captures and artifact uploads completed, but one of the independently aggregated acceptance evidence groups returned failure. The available job summary does not identify the specific group, so the exact failing subtest still requires artifact/log inspection. The earlier contact-form error assertion remains a known prior failure, not a proven diagnosis of this newer aggregate failure.
- PR #204 remains open and is stale/diverged: 7 commits ahead, 21 behind current main; GitHub compare reports `DIVERGED`, `mergeable=false`, merge base `1bb974f...`. Its last successful checks are on the old head and do not validate current-main compatibility. Do not merge; refresh/reconcile first.
- Documentation branch `docs/public-experience-closure-2026-12-24` now compares cleanly: 8 commits ahead, 0 behind current main, four documentation files only. Documentation PR [#211](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/211) is open as Draft; no merge performed.
- Fresh web search on 2026-12-24 found indexed production content for `/en`, `/institutions`, `/en/about`, `/resume`, and credential detail pages. `/en` describes EduNivora as an independent joint initiative; `/institutions` still labels Endlover as a joint institution. The latter classification must be checked against primary evidence before being retained or changed. Search snippets do not replace a full crawl or Search Console inspection.
- Existing SEO/Lighthouse evidence remains bounded: prior OpenSEO crawl 50/50 HTTP 200 (50-page cap), Search Console sitemap processed without warnings/errors but institutional URLs were not yet known to Google at that inspection; Lighthouse 17/20 completed and some mobile LCP samples exceeded 2.5s; INP not returned. No full 111-URL crawl, fresh Search Console status, field INP, or manual screen-reader audit was available in this checkpoint.
- Closure remains **PARTIALLY RELEASED; FINAL ACCEPTANCE OPEN**. No database, migrations, secrets, DNS, admin, or production deployment changes.
