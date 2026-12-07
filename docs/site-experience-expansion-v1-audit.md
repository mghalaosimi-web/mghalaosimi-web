# M.GH.AL — Site Experience Expansion V1 Audit

**Audit baseline:** `main` at merge commit `1c7ea479ca2dd21fefe5b3d3a7065601e0b99923`  
**Working branch:** `feat/site-experience-expansion-v1`  
**Audit date:** 2026-12-07  
**Scope:** Public Next.js application, route inventory, shared shell, SEO/sitemap surfaces, content evidence, and responsive-risk review.

## 1. Executive summary

The repository is a bilingual Next.js 15 application with a shared site shell, Arabic/English page variants, project and credential detail routes, research/labs/diaries experiences, and an extensive automated quality suite. The latest About V2 merge is the baseline for this phase.

This audit is source-based. It confirms route files, metadata implementations, shared navigation components, project/credential content sources, and configured quality scripts. It does **not** claim a live browser visual inspection, Lighthouse run, real-device test, or successful local build: those require an executable checkout/browser environment and must be completed in the implementation/CI stage.

No production files, database records, migrations, secrets, deployment settings, sitemap entries, or existing public routes were changed by this audit.

## 2. Confirmed architecture and route inventory

### Shared application shell
- `app/layout.tsx`: global metadata, locale cookie handling, shared CSS, structured data, SiteHeader, SiteExperience, footer, and mobile bottom navigation.
- `app/components/SiteHeader.tsx`: primary navigation, theme toggle, language links, search, active-route handling, and touch navigation.
- `app/components/MobileBottomNav.tsx`: five-item mobile navigation.
- `app/globals.css`, `app/mghal-portfolio.css`, `app/home.css`: global and page-level visual styling.
- `lib/seo` and `lib/structured-data`: SEO alternates and structured data (referenced by route/layout source).

### Route files observed
| Route family | Source entry | Notes |
|---|---|---|
| Home | `app/page.tsx` | Arabic home plus English component; featured projects and diary content |
| About | `app/about/page.tsx` | Professional/personal track via `?track=journey`; bilingual components |
| Projects | `app/projects/page.tsx` | Arabic and English explorers |
| Project details | `app/projects/[slug]/page.tsx` | Dynamic project detail |
| English project routes | `app/en/projects/page.tsx`, `app/en/projects/[slug]/page.tsx` | Explicit English route family |
| Skills | `app/skills/page.tsx` | Locale-aware SkillsExplorer |
| Labs | `app/labs/page.tsx` | Arabic/English explorers |
| Research | `app/research/page.tsx` | Research directions and statuses |
| Credentials | `app/credentials/page.tsx`, `app/credentials/[slug]/page.tsx` | Structured credential list and details |
| Certificates archive | `app/certificates/page.tsx`, `app/certificates/[slug]/page.tsx` | Legacy/parallel public archive; preserve |
| Diaries | `app/diaries/page.tsx` | Dynamic public posts and stories |
| Photos | `app/photos/page.tsx` | Image gallery and ImageGallery structured data |
| Contact | `app/contact/page.tsx` | Contact channels and contact form |
| API | `app/api/[...path]/route.ts` | API catch-all; outside visual scope |

The sitemap source inspected is `public/sitemap.xml`; it contains Arabic/English alternate pairs and image metadata. It must be treated as protected input. Existing paths including `/`, `/en`, `/about`, `/en/about`, `/projects`, `/en/projects`, `/skills`, `/research`, `/contact`, `/labs`, `/credentials`, `/certificates`, `/diaries`, and `/photos` must not be renamed or removed as part of this initiative.

## 3. Evidence-backed content inventory

| Content area | Source evidence | Safe editorial opportunity |
|---|---|---|
| Identity and education | Home page, root metadata, README | Explain role and learning focus without inflating seniority or claiming completed degree |
| Engineering approach | Home page biography and About components | Clarify lifecycle: requirements, architecture, implementation, testing, deployment, maintenance |
| Projects | `data/projects` and project explorer/detail components | Expand per-project problem, scope, implemented features, stack, constraints, status, and evidence links |
| Skills | SkillsExplorer and skills data | Describe demonstrated use/context; avoid unsupported proficiency ratings |
| Research | `app/research/page.tsx` | Preserve explicit states such as “in preparation / not published”; distinguish directions from published papers |
| Labs | LabsExplorer variants | Separate completed experiments from planned learning tracks and document reproducibility |
| Credentials | `lib/credentials-data`, CredentialsCenter, detail routes, public verification URLs | Use only issuer/title/date/identifier/verification values supported by records |
| Diaries | DiariesExperience and API-backed posts | Improve editorial structure and taxonomy without fabricating historical entries |
| Photos | Photos page and local image assets | Keep accurate alt text, image ownership/context, and avoid AI-generated replacement of the real profile portrait |
| Contact | Contact page channels | Clarify appropriate professional contact purpose; preserve user-confirmed links |

### Evidence hierarchy
1. Primary public issuer/verification record or official organization page.
2. Repository source, commit, release, or project documentation that demonstrates implementation.
3. User-provided factual statement already approved for publication.
4. Secondary explanatory source, clearly distinguished from primary evidence.
5. Unverified claims: omit or label as pending confirmation.

A source link does not prove every claim on a page. Each specific assertion must match what the cited source actually establishes.

## 4. Findings and risks

### P0 — Protect before any broad content/design edits
1. **Route and SEO preservation:** shared metadata uses locale-aware alternates; sitemap has explicit Arabic/English pairs and image entries. Avoid broad URL, canonical, robots, or sitemap rewrites.
2. **Dynamic diary surface:** `app/diaries/page.tsx` is force-dynamic and loads posts from the API runtime. Do not convert it to static content or seed fabricated entries.
3. **Credential accuracy:** credential counts and records appear in metadata and structured data. Counts must be derived from the canonical credential dataset, not manually guessed.
4. **Personal data and contact channels:** phone/email/social links are public contact data. Do not copy them into unrelated content or alter without explicit verification.

### P1 — High-value experience work
1. Shared navigation has ten primary links plus search, theme, and language controls. Audit available width, focus order, overflow, and keyboard behavior across 320–1440px+.
2. Mobile bottom navigation has five destinations. Check safe-area spacing, content obstruction, active states, and touch target sizes.
3. Home page combines portrait, diary preview, biography, disciplines, skills, and featured projects. Prioritize hierarchy, section transitions, and clear calls to action rather than adding more decorative blocks.
4. Projects should expose evidence and implementation status consistently across cards and detail pages.
5. Research cards should distinguish a research direction, an in-progress study, a submitted manuscript, and a published paper.

### P2 — Documentation and consistency debt
1. `M.GH.AL_MASTER_PROJECT_STATE.md` explicitly labels itself a superseded 2026-11-06 snapshot and contains historical D1/Worker/Render architecture statements. Do not treat it as current operational truth; reconcile it in a separate documentation change.
2. `ENGINEERING_STANDARDS.md` describes a static HTML/CSS/JS architecture and a TypeScript 7 baseline, while the current `package.json` declares Next.js 15.5.29, React 19.1.2, TypeScript 5.8.3, and an app-router architecture. This is a documented architecture contradiction that should be corrected deliberately in a separate, reviewed docs update.
3. README includes credential inventory and historical certificate details; individual badge/title/date mappings should be cross-checked against issuer records before reuse in expanded public copy.

## 5. Existing quality gates discovered

The root `package.json` build script chains profile, accessibility, project navigation, credential, design, contact, PWA, navigation, search, security-header, structured-data, SEO, sitemap, clean-URL, image, photo, certificate, diaries, project-page, hydration, API runtime, and About/CV responsive checks before `next build`.

Additional available scripts include:
- `npm run typecheck`
- `npm run lint` (delegates to `mghal-backend`)
- `npm run test:seo`
- `npm run test:sitemap`
- `npm run test:accessibility`
- `npm run test:about-cv-responsive`
- `npm run test:project-pages`
- `npm run test:credentials-center`

These scripts were inventoried from source; they have **not** been executed in this remote source audit. CI results must be checked for the branch before merge.

## 6. Prioritized implementation plan

### Phase A — Shared shell and responsive foundations
- Capture current screenshots at 375px, 768px, 1024px, and 1440px for Arabic/English and light/dark.
- Review header wrapping/overflow, search, theme, language switch, mobile navigation, footer, focus states, reduced motion, and safe-area insets.
- Make only isolated CSS/component fixes with no route or data-model changes.

### Phase B — Content architecture and evidence
- Create a content evidence ledger for each page and project.
- Add structured explanatory copy only where the underlying fact is confirmed.
- Keep Arabic and English meaning aligned, not mechanically translated.
- Add primary source links and clear status labels; never create fake citations.

### Phase C — Page-level experience
- Home: strengthen the narrative and section hierarchy.
- Projects: improve evidence, scope, and status presentation.
- Skills: add contextual descriptions, not self-awarded proficiency scores.
- Research/Labs: make status and methodology explicit.
- Credentials: improve source visibility and distinguish verified records from records awaiting individual URL mapping.
- Diaries/Photos/Contact: preserve dynamic behavior, image context, and confirmed channels.

### Phase D — Acceptance and handover
- Run the complete configured build and targeted regression tests.
- Compare screenshot sets against the baseline.
- Validate sitemap URL set and hreflang pairs are unchanged unless a separately approved addition is made.
- Open a review PR with a file-by-file change summary, test logs, screenshots, and known limitations.
- Do not merge or deploy production without explicit approval.

## 7. Branch safety and change log

- Working branch created from `main`: `feat/site-experience-expansion-v1`.
- Base commit: `1c7ea479ca2dd21fefe5b3d3a7065601e0b99923`.
- No production database, migration, deployment, secret, route, or sitemap changes made during the audit.
- This report is the first safe, reviewable artifact for the phase. Further UI changes should be isolated and tested against the acceptance plan above.

## 8. Visual QA limitation

A source inspection can identify layout risks and existing responsive/a11y test coverage, but it cannot certify how the deployed pages render on physical mobile devices or desktop browsers. Do not label visual QA “passed” until screenshots/browser tests have actually been captured and reviewed.


## 9. V1 implementation update — 2026-12-07

### Changes committed on the isolated branch
- Added `app/site-experience-v1.css` as a final, shared experience layer rather than rewriting page-specific styles.
- Loaded the layer from `app/layout.tsx` after the existing application styles.
- Refined the shared shell: translucent sticky header, quieter active-navigation indicator, footer hierarchy, and safe-area-aware mobile bottom navigation.
- Added a consistent surface/elevation treatment for the existing editorial archive cards and statistics; hover elevation is limited to devices with hover/fine pointer support.
- Added explicit keyboard focus-visible rings and a more prominent fixed skip-link focus state.
- Added a light-theme treatment using the established navy/blue/amber direction while retaining the dark navy/gold treatment.
- Used logical properties and existing document `dir` to keep shared spacing and alignment compatible with RTL/LTR.
- Added compact-screen spacing and text containment rules for narrow mobile widths.
- Added a global reduced-motion override covering animations, transitions, and smooth scrolling.

### Deliberate non-changes
- No routes, route metadata, canonical URLs, hreflang, sitemap entries, structured data, or page content were changed.
- No database, migrations, API contracts, authentication, or business logic were changed.
- No portrait or personal image was replaced, generated, or represented as a real photograph.
- No stock image was added. The existing site already contains real project and credential assets; this shell-focused pass avoids introducing unrelated imagery or licensing ambiguity.
- No menu/drawer was introduced: the existing navigation uses a tested horizontal rail, and the current navigation regression suite explicitly guards against restoring the former expanding menu.

### Verification status
- Source-level review confirmed the shared stylesheet is imported after the existing global and portfolio styles.
- The existing `scripts/test-navigation.mjs` asserts route presence, active-route semantics, RTL/LTR swipe direction, scroll-surface guards, mobile horizontal-rail behavior, and reduced-motion support. It was inspected but **not executed** in this remote GitHub-only session.
- No local dependency installation, TypeScript check, production build, browser screenshot, or 375px/1440px visual comparison was available in this session. Therefore those checks remain **not run**, not passed.
- CI must run on this branch before merge. Review should include Arabic and English, dark and light themes, 375px and 1440px viewports, keyboard-only navigation, and `prefers-reduced-motion: reduce`.

### Current implementation boundary
This is a shared-shell and existing-card polish pass, not a full redesign of every route. Page-specific editorial layouts, dropdown behavior, bespoke illustrations, and verified content expansion remain separate tasks requiring their own component-level evidence and visual QA.


## 10. Bilingual content and evidence pass — 2026-12-07

### Editorial and source decisions
- Reviewed the existing Arabic/English content implementations for Home, About, Skills, Projects, Labs, Research, Credentials, Diaries, and Contact.
- Preserved the page-specific visual systems and localized components rather than replacing them with a generic content template.
- Added `docs/site-content-evidence-ledger.md` to map each section to its source files, public evidence, and publication boundaries.
- Corrected English homepage featured-project descriptions to match the currently selected repository records. The copy now preserves development status, documented scope, contribution boundaries, and unverified release limitations.
- Added a bilingual research references section linking to NIST AI RMF, OWASP LLM Top 10, OWASP Agentic Applications Top 10 (2026), OWASP AISVS, and NIST SSDF. The page explicitly says these sources inform proposed research and do not prove completed work or formal alignment.
- Kept diaries dynamic and database-driven; no invented entries, dates, milestones, or media were seeded.
- Existing Skills and Labs content distinguishes practical technologies from learning interests and proposed learning paths. Those distinctions are retained.
- Credentials remain sourced from the canonical `lib/credentials-data.ts` catalogue and its individual verification links. No new credentials were added.

### Visual acceptance coverage
- Added `scripts/capture-content-matrix.mjs` and a CI step to capture the nine requested route families in Arabic and English, dark and light themes, at 375px and 1440px (72 screenshots total).
- The matrix asserts HTTP success, document locale/direction, no horizontal document overflow, and no uncaught browser page errors. Screenshots are uploaded as a dedicated Actions artifact.
- This supplements the existing certificate, diaries/home, and About V2 screenshot jobs.

### Scope and safety
- No route rename/removal, database change, migration, API schema change, or production deployment was made.
- No new human portrait, stock photograph, or generated event image was introduced.
- Existing owner-provided biography remains owner-provided; the evidence ledger prohibits adding unsupported personal details.
- Research entries remain proposals/directions, not published papers or peer-reviewed findings.
