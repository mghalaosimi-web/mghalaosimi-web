# M.GH.AL — Content & Interface Expansion Reconnaissance
**Audit date:** 2026-12-07  
**Repository:** `mghalaosimi-web/mghalaosimi-web`  
**Base:** `main` at the About V2 merge line (PR #102)  
**Working branch:** `feat/content-expansion-audit-v1`  
**Scope:** Read-only route/content reconnaissance plus this audit document only.

## Executive result

The repository is not a single homogeneous Next.js application. It combines a Next.js 15 App Router application, a substantial legacy/static public site, project-page generation, and a PostgreSQL-backed Node API. The content expansion must therefore be additive and page-aware: improve the canonical rendered pages and their bilingual equivalents without assuming every visible route has a same-named App Router file.

No application source, route, public asset, sitemap, robots file, database object, migration, environment variable, or deployment configuration was changed in this reconnaissance. The only safe implementation in this phase is this tracked audit document.

## Route and page inventory

The repository evidence identifies these principal public content areas and their implementation entry points:

| Area | Current implementation evidence | Expansion opportunity | Guardrail |
|---|---|---|---|
| Home | `app/page.tsx`, `app/HomePageEnglish.tsx`, plus legacy `public/index.html` and `public/en/index.html` | Clear editorial introduction, verified focus areas, curated pathways into work | Keep bilingual page parity, canonical metadata and initial HTML content |
| About | `app/about/AboutExperience.tsx`, `app/about/page.tsx` and related route components | Expand professional/academic narrative and explain methodology | Preserve isolated professional and personal tracks and `?track=journey` |
| Skills | `app/skills/` (confirmed by SEO tests) and legacy counterparts | Explain capability boundaries and practical application, not just technology names | Do not inflate proficiency or imply employment experience |
| Projects | `data/projects.ts`, `app/projects/ProjectsPageArabic.tsx`, `app/projects/ProjectsExplorerEnglish.tsx`, generated public project pages | Per-project problem, scope, architecture, evidence, status and limitations | Source each statement from repository evidence; distinguish planned from implemented |
| Labs | `app/labs/LabsExplorer.tsx`, `app/labs/LabsExplorerEnglish.tsx` | Explain experiment question, setup, observations and lessons | Label prototypes/experiments; do not present as production systems |
| Research | `app/research/page.tsx` | Research interests, questions, methods and publication status | Never label an idea or proposal as a published paper |
| Credentials | `lib/credentials-data.ts`, `app/credentials/` | Verified learning outcomes and issuer links per credential | Preserve exact holder/provider data; individually unverified items must remain clearly marked |
| Photos | `app/photos/` and public media assets | Contextual captions and accessible alternative text | Do not infer people, dates or events from filenames alone |
| Contact | `app/contact/page.tsx`, `app/contact/ContactPageEnglish.tsx` | Explain appropriate collaboration channels and inquiry types | Do not promise response times or services not documented |
| Diaries | `app/diaries/page.tsx`, `app/diaries/DiariesExperience.tsx` | Editorial technical notes with dates, sources and status | Preserve existing API/data behavior; no DB changes in this programme |

The protected canonical route set must be re-confirmed against the live sitemap and redirect configuration before any route edit. A repository planning document records a discrepancy: `/credentials` is the native canonical route while legacy `/certificates` redirects to it. Do not replace that redirect or treat `/certificates` as a separate canonical page without a separately approved migration plan.

## Verified engineering constraints

1. Root `package.json` identifies Next.js 15.5.29, React 19.1.2, TypeScript, and `pg`; the build script runs a substantial set of audits and regression tests before `next build`.
2. The repository has shared metadata/SEO infrastructure and tests for SEO alternates, sitemap, structured data, clean URLs, navigation, image optimization, credentials, diaries, project pages, and About/CV responsive behavior.
3. `next.config.ts` contains existing legacy project redirects and rewrites for selected static HTML pages. These are compatibility behavior, not cleanup candidates.
4. Project records in `data/projects.ts` explicitly include caveats such as README-reported tests not independently verified, incomplete Android/cloud capabilities, and projects still in development. Those caveats must survive any rewrite.
5. `lib/credentials-data.ts` is described in-source as the canonical owner-supplied credential record. Credential descriptions and verification links should be derived from this source and checked against issuer pages, not paraphrased into stronger claims.
6. `scripts/audit-profile-content.mjs` is a valuable guardrail: it checks exact owner identity/education wording, cybersecurity-interest boundaries, bilingual milestones, and prevents unsupported/reference-owner content from leaking into profile pages.
7. A dated SEO report in `docs/seo/sitemap-report.md` (2026-12-03) records 68 sitemap URL locations at that audit point and notes an earlier profile-path issue; a separate indexing report describes a later 66-location sitemap state and says Search Console had not yet downloaded that version. These are dated historical observations, not proof of the current live count. Recheck current `public/sitemap.xml`, the duplicate root copy, robots output and Search Console before changing anything.

## Content integrity model

Every proposed public statement must be tagged internally as one of:
- **Repository-proven:** supported by source code, tests, commit history or a project README; cite the exact repository path.
- **Issuer/official-source verified:** supported by the credential issuer, official product documentation or primary publication record; link to the primary source.
- **Owner-supplied:** explicitly provided by the site owner; do not fabricate an external citation.
- **Planned / exploratory:** future intention, research question or roadmap; label as such.
- **Unverified / conflicting:** exclude from assertive public copy until resolved.

Never convert repository existence into a claim of production deployment, user adoption, commercial operation, security certification or independently validated performance. A README test count is not a production acceptance result. A credential record without a correct holder-specific issuer verification link must not be described as individually verified.

## Recommended implementation sequence

### P0 — Baseline and route safety
- Capture the exact current `main` route tree, sitemap locations, canonical/hreflang pairs, redirects and metadata.
- Run the existing content, SEO, sitemap, structured-data, navigation and accessibility checks before edits.
- Record current mobile/desktop screenshots for Arabic and English, dark and light modes.
- Freeze a list of protected routes and legacy redirects.

### P1 — Evidence-first content expansion
- Home: concise identity statement, focus-area explanations and navigation context.
- About: expand academic and engineering methodology using the existing approved facts; preserve track isolation.
- Projects: create a consistent evidence-backed narrative schema (problem, scope, architecture, implemented capabilities, limitations, status, repository).
- Skills: explain what each discipline covers and what evidence demonstrates it.
- Research/Labs: distinguish interest, proposal, experiment, submitted manuscript and published work.
- Credentials: use exact provider/credential/verification data and avoid unsupported learning-outcome claims.
- Contact/Diaries/Photos: add useful context, accessible captions and editorial provenance.

### P2 — Presentation enhancements (separate from copy edits)
- Add progressive disclosure only where long technical explanations benefit from it; ensure keyboard operation and semantic buttons.
- Use motion sparingly, honor `prefers-reduced-motion`, and avoid animation that delays access to text.
- Prefer original diagrams (architecture, lifecycle, workflow) over generic decorative stock imagery.
- Use only licensed or owner-provided media; add descriptive alt text and image dimensions.
- Validate RTL/LTR, 375px mobile and 1440px desktop, keyboard navigation, focus visibility and contrast.

### P3 — Acceptance and release
- Run `npm run lint`, `npm run typecheck`, the full `npm run build` pipeline, and targeted tests after each logical batch.
- Verify rendered production/preview HTML, canonical tags, hreflang, Open Graph, JSON-LD, sitemap parity and redirect chains.
- Capture before/after screenshots and attach an evidence ledger mapping claims to sources.
- Submit a Draft PR first. No merge or Production deployment until the evidence review and all required checks pass.

## Priority files for the next implementation pass

- Content: `app/page.tsx`, `app/HomePageEnglish.tsx`, `app/about/AboutExperience.tsx`, `app/skills/`, `data/projects.ts`, `app/projects/ProjectsPageArabic.tsx`, `app/projects/ProjectsExplorerEnglish.tsx`, `app/labs/`, `app/research/page.tsx`, `lib/credentials-data.ts`, `app/contact/`, `app/diaries/`.
- Shared presentation: `app/components/SiteHeader.tsx`, `app/components/SiteExperience.tsx`, `app/globals.css`, `app/mghal-portfolio.css`, `public/assets/design-tokens.css`.
- SEO/release controls: `app/layout.tsx`, `lib/seo.ts`, `lib/structured-data.ts`, `public/sitemap.xml`, root `sitemap.xml`, `public/robots.txt`, `next.config.ts`, `vercel.json`, `middleware.ts`.
- Existing gates: `scripts/audit-profile-content.mjs`, `scripts/audit-credentials.mjs`, `scripts/test-seo-alternates.test.mjs`, `scripts/test-sitemap.test.mjs`, `scripts/test-structured-data.mjs`, `scripts/test-navigation.mjs`, `scripts/test-about-cv-responsive.mjs`.

## Acceptance checklist

- [ ] Route inventory and live sitemap reconciled; no protected canonical or redirect removed.
- [ ] Every factual claim has an evidence record or is explicitly owner-supplied/planned.
- [ ] Arabic and English versions carry equivalent meaning, not necessarily literal translations.
- [ ] No unsupported employment, production, usage, performance, publication or credential claims.
- [ ] Indexable text is present in initial HTML.
- [ ] Canonical, hreflang, metadata, structured data and sitemap tests pass.
- [ ] 375px and 1440px screenshots pass in both locales and themes.
- [ ] Keyboard, focus, contrast and reduced-motion behavior pass.
- [ ] No database schema, migration, data, secret, deployment or production configuration changed.

**Status:** reconnaissance documented; application-level visual/content changes intentionally deferred until the current route and content baseline is captured and validated.
