# M.GH.AL Public Experience — Unified Two-Day Execution Plan

> **Document status:** Execution baseline / proposed implementation contract  
> **Target window:** Two consecutive working days after the plan is accepted into the active implementation branch  
> **Scope:** Public customer-facing website only  
> **Production policy:** No production deployment during implementation. One final production release only, after all implementation work is complete and the consolidated acceptance gate passes.  
> **Repository:** https://github.com/mghalaosimi-web/mghalaosimi-web  
> **Production URL:** https://mghalaosimi-web.vercel.app

## 1. Purpose and definition of success

This plan governs the completion and refinement of the public M.GH.AL website as one coherent, attractive, fast, accurate, accessible, and maintainable digital experience. It is not a request to decorate isolated pages. The result must feel like one carefully designed product: consistent visual language, predictable navigation, unified page templates, low cognitive load, reliable content, and fast access to information.

Success means:
- All approved public routes use one shared design system and page-shell architecture.
- Pages have clear information hierarchy and consistent layouts without becoming visually repetitive.
- The interface is beautiful, calm, modern, academically credible, and technically professional; never gamer-like or overloaded.
- Visitors can find accurate information with minimal effort and without confusing navigation.
- The site remains fast on mobile devices and weak connections.
- Static content is served from cache or pre-rendered output wherever appropriate; database/API requests happen only when data is genuinely dynamic, stale by policy, or changed.
- Arabic/RTL and English/LTR, light and dark themes, responsive layouts, keyboard use, and screen readers are supported.
- Existing routes, SEO identity, approved content, real portrait, API contracts, and database records are preserved.
- All planned work is implemented and reviewed before a single final production deployment.
- No test, deployment, migration, or user-facing capability is claimed without evidence.

## 2. Scope and architecture boundaries

### 2.1 Public website
- Repository: `mghalaosimi-web/mghalaosimi-web`
- Framework: existing Next.js application and current approved dependencies.
- Hosting: Vercel.
- Database: existing Neon PostgreSQL through current server-side data access and API contracts.
- Routes in scope: `/`, `/about`, `/skills`, `/projects`, `/labs`, `/research`, `/certificates`, `/photos`, `/contact`, `/diaries`.

### 2.2 Explicit exclusions and protections
- The independent Cloudflare Worker admin application `mghal-admin` remains separately hosted and is not moved into Vercel or merged into the public app.
- Do not recreate Cloudflare D1.
- Do not run `prisma db push`.
- Do not create a new database merely for this UI work.
- Do not perform destructive production data changes, permission changes, financial changes, or irreversible operations.
- Do not replace the approved real profile photograph with generated imagery, an avatar, or a placeholder.
- Do not create alternate public routes that compete with the approved canonical routes.
- Do not merge unrelated or stale branches merely because they mention UI or the roadmap.
- No production deployment until the final consolidated release gate.

## 3. Product principles

1. **One product, one visual system:** every page must look and behave as part of M.GH.AL.
2. **Beauty through hierarchy:** typography, spacing, imagery, alignment, and composition should create visual quality; avoid gratuitous effects.
3. **Consistency without monotony:** shared templates and components, with page-specific content composition where it improves comprehension.
4. **Less cognitive load:** fewer competing calls to action, fewer navigation choices, less duplicated content, clearer labels, and predictable controls.
5. **Content before decoration:** the user must understand the page even when images or animation are unavailable.
6. **Evidence-led accuracy:** no fabricated achievements, statistics, dates, affiliations, project states, credentials, or endorsements.
7. **Fast by architecture:** do not make every page wait for database queries or client JavaScript.
8. **Progressive enhancement:** core content and navigation remain useful on slow networks and when optional scripts fail.
9. **Accessible by default:** semantic HTML, keyboard support, contrast, focus, labels, and reduced motion.
10. **Safe change:** preserve current data, API behavior, route identity, and rollback options.

## 4. Audited baseline before editing

At the start of implementation, inspect the actual current `main` and deployed application rather than relying on older screenshots or reports.

Record:
- Current commit SHA and branch.
- Current route list and route response status.
- Existing shared layout, navigation, footer, design tokens, and component library.
- Current image and font assets, including the approved portrait.
- Existing content data sources and which pages call the database or API.
- Existing cache, revalidation, ISR, and fetch-cache behavior.
- Existing analytics, error monitoring, SEO metadata, structured data, sitemap, and robots configuration.
- Existing tests, scripts, lint/type-check/build commands, and CI status.
- Existing open PRs and branches that affect public UI; inspect diffs and commit ancestry before reuse.
- Existing production behavior and deployment identity, without deploying during this phase.

Create a concise baseline inventory in the implementation PR description or a linked audit note. Do not block useful implementation on unrelated legacy PRs.

## 5. Brand, visual identity, and design system

### 5.1 Approved color tokens

| Token | Value | Usage |
|---|---|---|
| Dark background | `#0B1220` | Dark theme base |
| Gold | `#D4AF37` | Accent, selected details, restrained highlights |
| Light background | `#FFFFFF` | Light theme base |
| Primary navy | `#0F2958` | Main light-theme text/brand |
| Secondary blue | `#1E3A8A` | Links and supporting emphasis |
| Orange | `#E5850A` | Small emphasis or action accents |
| Neutral surfaces | Existing neutral scale, audited and normalized | Cards, borders, muted backgrounds |

Do not introduce green as a brand color. Define semantic tokens for text, muted text, surfaces, borders, focus, error, warning, and success. Status colors must remain accessible and should not be confused with brand accents. Verify contrast in both themes.

### 5.2 Typography and content density
- Use a readable Arabic typeface and a complementary Latin typeface already available or safely added.
- Establish a consistent type scale for display headings, page titles, section headings, body text, metadata, captions, and labels.
- Use comfortable line-height for Arabic and long-form English.
- Avoid tiny metadata and excessive uppercase labels.
- Normalize heading hierarchy and paragraph widths.
- Prevent mixed Arabic/Latin text, dates, numbers, and punctuation from breaking layout; use appropriate direction isolation where required.

### 5.3 Layout tokens
Define shared max-widths, page gutters, section spacing, card padding, border radii, shadows, and responsive breakpoints. Use a consistent grid and alignment system. Avoid arbitrary one-off margins and page-specific container widths unless there is a documented reason.

### 5.4 Shared components
Build or normalize reusable components for:
- Public site header and navigation.
- Mobile navigation drawer/menu.
- Footer and social links.
- Page container and section wrapper.
- Page heading/intro and breadcrumbs.
- Buttons and icon buttons.
- Cards and content previews.
- Project cards and project metadata.
- Organization/institution cards.
- Certificate cards and document viewer.
- Research/article cards.
- Image gallery tiles and lightbox.
- Tags, categories, status labels, and metadata rows.
- Tabs, filters, search, pagination/load-more where appropriate.
- Form fields, validation messages, submission feedback.
- Dialogs, drawers, tooltips, toast/notice messages.
- Skeletons, empty states, error states, and retry actions.
- Share/copy-link controls and print styles.

Every component must have defined responsive behavior, accessible semantics, and consistent states: default, hover, focus-visible, active, disabled, loading, success, and error as applicable.

### 5.5 Unified page templates
Use a small set of coherent templates rather than inventing a new structure on every route:
- **Index/list template:** page intro, search/filter controls if needed, consistent grid/list, pagination or progressive loading, empty/error state.
- **Detail template:** breadcrumb, title, concise summary, metadata, primary content, related content, share/navigation.
- **Editorial template:** readable text width, clear headings, references, publication metadata, related entries.
- **Gallery template:** consistent thumbnail ratios, optimized media, keyboard-accessible viewer.
- **Contact/form template:** concise explanation, labeled fields, validation, status feedback, alternate contact channels.

Templates must reduce fragmentation, not force unrelated content into identical cards. Use page-specific visual accents only within the shared system.

## 6. Global navigation and reduced cognitive load

- Keep the primary navigation concise and stable across all routes.
- Group related destinations logically; do not expose every subcategory at the top level.
- Provide a clear active-page state and accessible mobile menu.
- Use one consistent header height, content alignment, and footer structure.
- Ensure the main call to action is obvious without competing with several equal-priority buttons.
- Avoid repeated introductions, duplicate profile blocks, repeated social link clusters, unnecessary banners, and decorative sections that do not help a visitor.
- Use breadcrumbs on deep detail pages.
- Keep related links near the content they describe.
- Keep language and theme controls predictable and persistent.
- Avoid popups or intrusive prompts on initial page load.
- Make all interactive elements visibly interactive and all non-interactive elements look non-interactive.

## 7. Public route requirements

### 7.1 Home — `/`
- Present the real approved portrait and concise identity statement.
- Establish professional, software engineering, and IT student identity accurately.
- Provide clear paths to About, Projects, Skills, Research, Certificates, and Contact.
- Feature only selected, evidence-supported projects.
- Show a compact, useful overview of skills and verified credentials.
- Surface recent content only if it is genuinely published and current.
- Avoid overwhelming visitors with every fact on the home page.
- Ensure the first screen explains who the person is and what visitors can explore.

### 7.2 About — `/about`
- Present a coherent biography, education, professional direction, interests, and timeline.
- Separate professional/academic information from personal journey content where the current approved information architecture requires it.
- Avoid duplicated tab content and long, stacked layouts.
- Provide CV download only when a current, valid file exists.
- Use the approved real portrait and preserve its intended crop.

### 7.3 Skills — `/skills`
- Group skills by meaningful domains.
- Do not invent percentages or proficiency levels.
- Link skills to real projects, credentials, or evidence where available.
- Keep technology logos/icons consistent in size and treatment.
- Avoid an unstructured wall of logos.

### 7.4 Projects — `/projects`
- Provide a consistent project-card template for every project.
- Each project should have a relevant, project-specific image, logo, or icon; use the correct asset when available and do not use one generic image for all projects.
- Normalize card image ratio, title placement, summary length, technology tags, status treatment, and action placement.
- Distinguish development, experimental, operational, archived, and planned status only when supported by actual evidence.
- Provide useful detail pages with purpose, problem, scope, role/contribution, architecture/technology, evidence, screenshots, repository, demo, and related work where available.
- Search/filter controls must be useful and must not make the page slower by default.
- Never imply a project is deployed or operational solely because code exists.

### 7.5 Labs — `/labs`
- Present experiments and prototypes with clear status and limitations.
- Distinguish demonstration from production-ready functionality.
- Include purpose, technologies, and findings when documented.
- Avoid loading heavy interactive demos until requested or visible.

### 7.6 Research — `/research`
- Use a consistent publication/research card and detail layout.
- Display title, abstract, language, date/status, references, and publication identifiers only when available.
- Distinguish draft, submitted, accepted, and published states accurately.
- Support Arabic and English abstracts without mixing directions.
- Preserve citations and downloadable files.

### 7.7 Certificates — `/certificates`
- Present certificates visually using their actual certificate images when available.
- For a PDF certificate, show an inline document preview/viewer on the detail surface or selected card/detail experience when technically and accessibly appropriate; retain a clear open/download fallback.
- Prefer optimized image derivatives or PDF derivatives for browser viewing, while preserving the original source file unchanged.
- Compress images and optimize PDFs to the smallest practical size without making names, issuer marks, credential IDs, or verification details unreadable.
- Generate responsive image sizes and modern formats (WebP/AVIF where supported).
- Do not force every PDF into a huge eager-loaded iframe. Load the viewer on demand or when near the viewport.
- Provide issuer, issue date, credential identifier, verification URL, and related skills only when verified.
- Use consistent thumbnail dimensions, document labels, and actions.
- Do not claim a certificate is verified unless its verification source supports that claim.

### 7.8 Photos — `/photos`
- Use a unified gallery grid, predictable aspect ratios, responsive image sizes, lazy loading, and accessible lightbox.
- Preserve original files; serve optimized derivatives.
- Include alt text and captions where known.
- Do not preload the full gallery.
- Respect usage rights and do not expose private media.

### 7.9 Contact — `/contact`
- Use clear, minimal fields and understandable validation.
- Validate both client-side for usability and server-side for security.
- Prevent duplicate submissions and spam.
- Preserve user input when a recoverable error occurs.
- Show explicit sending, success, and failure states.
- Provide legitimate alternative contact links.

### 7.10 Diaries — `/diaries`
- Use a consistent editorial index and article template.
- Provide date, category, title, excerpt, reading layout, and related entries where available.
- Support archive and search without loading all entries eagerly.
- Keep unpublished or private records inaccessible publicly.

## 8. Organizations, institutions, and Endlover classification

- Treat organizations and institutions as a first-class content category, not as miscellaneous project cards.
- **Endlover must be classified and presented under the organization/institution area according to the confirmed source record**, not incorrectly described as a developer or software project.
- Use the official name, logo, description, relationship/role, dates, and external links only when supported by verified records.
- If the source does not establish whether an entity is formally an institution, organization, or community, use a neutral “Organization” classification until confirmed; do not invent legal or institutional status.
- Normalize organization cards with consistent logo area, name, concise description, relationship/role, dates, and verified link.
- Separate organizations/institutions from projects, certificates, and skills while allowing cross-links where meaningful.
- Do not duplicate the same entity under multiple labels unless there is a documented reason.
- Ensure the Arabic and English names are consistent across the site and external profiles.

## 9. Content accuracy and information architecture

- Use a clear source of truth for shared profile data and content records.
- Normalize project names, organization names, certificate metadata, skills, dates, and links.
- Prevent conflicting copies of the same fact across pages.
- Use real evidence for project status, affiliations, education, certificates, and achievements.
- Distinguish verified facts, personal descriptions, planned work, and experimental content.
- Keep Arabic and English content aligned in meaning and status.
- Validate external links and avoid broken or misleading destinations.
- Display last-updated dates only when they are meaningful and maintained.
- Never render admin-only fields, private notes, secrets, internal IDs, or unpublished content publicly.

## 10. Data fetching, static rendering, caching, and freshness

The public interface should remain stable and fast. Do not query the database on every render or navigation when the content has not changed.

### 10.1 Rendering strategy
- Prefer static generation or cached server rendering for stable public content.
- Use Server Components by default.
- Use Client Components only for interactions that genuinely require browser state.
- Avoid client-side fetching for content that can be rendered safely on the server.
- Use dynamic rendering only for content that is genuinely user-specific, request-specific, or required to be fresh on every request.
- Do not make the whole page dynamic because one small section is dynamic.

### 10.2 Cache policy
- Define cache policy by data category: profile/site settings, project index/details, credentials, research, diary entries, gallery metadata, and contact operations.
- Cache stable public data with a deliberate revalidation window or tag.
- Use on-demand revalidation/tag invalidation after a successful content mutation through the approved publishing/API path.
- Revalidate only the affected route/data tags; do not invalidate the entire site for a small content edit.
- Ensure published changes become visible within the documented freshness window.
- Never cache private/admin responses in a public shared cache.
- Avoid accidental `no-store` on stable public data.
- Avoid unbounded stale data for content that must be current.
- Document the chosen TTL/revalidation policy in code.

### 10.3 Database/API request discipline
- No repeated identical database requests within a single render tree when request memoization or shared data access can be used.
- Avoid N+1 queries; use appropriate joins/selects and bounded payloads.
- Fetch only fields needed by the page.
- Paginate or progressively load large collections.
- Avoid client polling unless a real-time requirement is established.
- Use a single source of truth for shared navigation/profile settings.
- Database writes occur only through authorized server-side APIs.
- Static navigation, theme, language shell, layout tokens, and stable content should not require fresh database calls on every route transition.
- User-visible changes should trigger a targeted refresh/revalidation, not constant background traffic.

## 11. Performance and asset optimization

### 11.1 Core Web Vitals targets
At the 75th percentile, aim for:
- LCP: 2.5 seconds or less.
- INP: 200 milliseconds or less.
- CLS: 0.1 or less.

These are acceptance targets, not claimed current results. Measure mobile and desktop separately.

### 11.2 Frontend performance
- Minimize client JavaScript and hydrate only interactive islands.
- Split bundles by route and defer non-critical code.
- Remove unused packages, duplicate dependencies, dead code, and unnecessary polyfills only after verifying usage.
- Avoid large animation libraries for simple transitions.
- Respect reduced-motion preferences.
- Prevent layout shifts by reserving image/media dimensions.
- Optimize fonts, subset when appropriate, preload only critical font files, and avoid excessive font weights.
- Keep above-the-fold content lightweight.
- Avoid third-party scripts unless their value is clear and their cost measured.

### 11.3 Images and documents
- Use Next.js image optimization or the existing approved image pipeline.
- Serve responsive width/quality variants.
- Prefer AVIF/WebP for raster delivery where supported.
- Lazy-load below-the-fold images; prioritize only the genuine hero/LCP image.
- Use meaningful project-specific logos/images/icons.
- Keep source/original media immutable; generate optimized delivery derivatives.
- For PDFs, inspect size and page count, generate a compressed viewing copy only when needed, preserve readability and original download, and load viewers on demand.
- Set file-size budgets and warn when a new asset exceeds them.
- Avoid shipping huge original scans to every visitor.
- Avoid loading full-resolution images before a user opens the viewer.

### 11.4 Performance budgets
Establish and record measured budgets from the current baseline before setting hard repository limits. Track:
- Initial JavaScript per route.
- Total transferred bytes on initial view.
- CSS and font payload.
- Hero and largest image size.
- Number of requests on initial view.
- Third-party script cost.
- PDF/document viewer cost.
- API response size and database query count.
Do not invent baseline values. After measurement, set practical budgets and fail CI only on agreed, repeatable thresholds.

## 12. UX, interaction, and user satisfaction

- Keep labels plain, concise, and consistent.
- Make primary actions visually distinct and secondary actions quieter.
- Reduce redundant sections, duplicate calls to action, and excessive metadata.
- Keep cards scannable and avoid inconsistent heights caused by uncontrolled text.
- Ensure links and buttons have clear outcomes.
- Provide skeletons only when actual waiting occurs; do not use decorative loading states for static content.
- Provide useful empty states with a next step.
- Provide retry actions for recoverable errors.
- Avoid intrusive popups, forced sign-in, autoplay, and unnecessary animations.
- Support copy link, share, print, and download where useful.
- Keep search and filters simple and preserve user selections where appropriate.
- Make long pages navigable with section links or contents where useful.
- Ensure mobile touch targets and forms are comfortable.
- Add optional, privacy-conscious feedback/CSAT only if it can be processed and maintained; do not add a non-functional rating widget.

## 13. Accessibility and localization

Target WCAG 2.2 AA as the design and verification standard:
- Semantic landmarks and heading order.
- Keyboard access for all controls.
- Visible focus states.
- Accessible names and labels.
- Correct form error associations.
- Meaningful image alternatives.
- Contrast in both themes.
- Reduced motion support.
- Dialog focus management and Escape behavior.
- Accessible document viewers with open/download fallback.
- No color-only status communication.
- Responsive zoom/reflow.

Localization requirements:
- Full Arabic RTL and English LTR, including menus, forms, dialogs, metadata, errors, and empty states.
- Correct direction for mixed-script names, identifiers, URLs, dates, and numbers.
- Persistent language preference.
- Correct locale metadata and language alternates.
- No accidental mixed-language UI.
- Translation should be natural and accurate, not merely literal.

## 14. SEO and sharing

- Unique title and description per route/detail page.
- Correct canonical URLs and language alternates.
- Open Graph and social preview metadata.
- Appropriate structured data only when content supports it.
- Stable URLs and correct redirects.
- Sitemap and robots correctness.
- Descriptive headings and internal links.
- Image alt text and suitable social preview images.
- No duplicate canonical pages or accidental noindex on approved pages.
- Verify Search Console configuration and sitemap after final release.
- Do not promise indexing; monitor it as an external search-engine outcome.

## 15. Security and privacy

- Keep secrets and privileged API credentials server-side.
- Validate all submitted data on the server.
- Apply rate limiting and spam protection to public forms.
- Prevent XSS and unsafe HTML rendering.
- Review CSRF protections where cookie-authenticated mutations exist.
- Configure suitable security headers and CSP without breaking required assets.
- Restrict file types, sizes, and upload destinations.
- Do not expose private or unpublished content.
- Avoid logging personal form content unnecessarily.
- Use privacy-conscious analytics and disclose tracking as required.
- Review dependencies for known vulnerabilities.
- Never treat hiding a control in the UI as authorization.

## 16. Analytics, monitoring, and satisfaction

Where an approved analytics/monitoring integration already exists, use it; otherwise document the need rather than silently introducing a new paid service.

Track privacy-conscious aggregate signals:
- Route performance and Core Web Vitals.
- Runtime errors and failed API requests.
- Contact form completion/failure.
- Search usage and no-result searches.
- Navigation paths and task completion.
- Mobile/desktop differences.
- Broken external links and unavailable assets.
- Optional user feedback/CSAT.

Do not collect unnecessary personal data. Avoid session replay or invasive tracking unless explicitly approved and privacy-reviewed.

## 17. Resource consumption and cost control

Analyze not only page speed but also resource usage across Vercel, Neon, browser delivery, and third-party services.

Measure:
- Vercel function invocations, duration, memory, cold starts, and bandwidth where available.
- Neon compute/active time, connection count, query volume, storage, and egress where available.
- Number of server requests and duplicate fetches per route.
- Cache hit/miss behavior and revalidation frequency.
- Image transformation count, image bandwidth, and storage growth.
- PDF/document bandwidth and viewer requests.
- Build duration, build minutes, artifact size, and dependency installation time.
- Third-party script requests and execution time.
- Error/retry loops that create unnecessary usage.

Optimization actions:
- Prefer cached/static output for stable content.
- Use targeted cache invalidation.
- Avoid polling and redundant API calls.
- Use bounded pagination and selective fields.
- Reuse database connections through the existing supported configuration.
- Avoid excessive serverless function fragmentation.
- Optimize media once and reuse derivatives.
- Remove unused dependencies and scripts.
- Avoid rebuilding or redeploying repeatedly during development.
- Batch related code changes and use one consolidated final production deployment.
- Do not enable new paid services or increase plan limits without explicit approval.
- Report actual measured consumption where provider data is available; label unavailable metrics clearly rather than estimating them as facts.

## 18. Two-day execution schedule

The two-day window is an execution target, not permission to skip safety or fabricate completion. Work should be parallelized only where file ownership and dependencies do not conflict.

### Day 1 — Audit, system foundation, and core pages
1. Capture current `main` SHA, route inventory, production baseline, and CI status.
2. Audit shared layout, tokens, fonts, assets, API/data fetching, caching, and page structure.
3. Record the current performance/resource baseline where available.
4. Define/normalize color, typography, spacing, grid, breakpoints, and shared components.
5. Consolidate header, navigation, mobile menu, footer, page containers, buttons, cards, and state components.
6. Remove visual fragmentation and duplicated elements without removing useful content.
7. Refine Home and About first, preserving the approved portrait and information architecture.
8. Refine Skills and Projects, including consistent project cards, project-specific image/icon, status, metadata, and detail links.
9. Implement the agreed caching/data-fetching rules for stable public content.
10. Commit in small, reviewable changes on the dedicated implementation branch; record decisions and blockers.

**Day 1 exit criteria:** shared design system in place; primary shell coherent; Home/About/Skills/Projects implemented to the agreed visual and functional standard; no known route/API regression introduced by the work.

### Day 2 — Remaining pages, optimization, and release preparation
1. Complete Labs and Research.
2. Complete Certificates, including optimized images and inline PDF viewing with fallback.
3. Complete Photos and Diaries.
4. Complete Contact and shared search/share/print/download interactions that are in scope.
5. Normalize Organizations/Institutions, including Endlover classification from confirmed source data.
6. Complete Arabic/English, RTL/LTR, light/dark, responsive and reduced-motion behavior.
7. Complete SEO metadata, structured data, links, error/empty/loading states, and security review.
8. Analyze and reduce resource consumption: queries, cache misses, JS, images, PDFs, third-party scripts, build and hosting usage.
9. Perform code review, remove debug artifacts, check dependency changes, and document all deviations.
10. Prepare one consolidated release candidate and final production checklist.

**Day 2 exit criteria:** all ten public routes implemented; shared templates consistent; content and organization classification checked; cache/resource policy implemented; all code changes complete and ready for the final consolidated verification phase.

## 19. Testing strategy — intentionally consolidated at the end

Routine safety checks still run before risky operations, but the broad acceptance campaign is performed after the development batches are complete, not after every small edit.

Final verification must include:
- Production build.
- TypeScript.
- Lint.
- Unit and integration tests.
- API contract and error-state tests.
- Browser E2E for all ten routes and key visitor journeys.
- Navigation, external/internal link, and asset checks.
- Responsive checks at 375, 768, 1024, 1440, and 1920px as practical.
- Arabic/RTL and English/LTR.
- Light and dark themes.
- Keyboard-only and screen-reader-oriented checks.
- WCAG 2.2 AA audit, including automated and manual checks.
- Core Web Vitals/lab performance measurement and real-user data if available.
- Image optimization and PDF viewing/download checks.
- Cache behavior: stable page does not trigger unnecessary database calls; content mutation triggers targeted revalidation.
- API/database query counts and N+1 checks.
- Security headers, form validation, rate limiting, XSS and dependency review.
- Resource consumption comparison against baseline.
- Visual regression/screenshots for key routes and viewports.
- No console errors, broken images, broken links, or unhandled loading states.

A test is marked passed only when actually executed and its result recorded. If a tool, browser, account permission, or external service is unavailable, mark it blocked/not run and state why.

## 20. Final production release policy

- No production deployment during the two-day implementation window.
- Do not deploy partial work or intermediate redesigns.
- Finish all planned implementation and consolidate the release candidate first.
- Run the final acceptance campaign against the release candidate.
- Resolve all critical/high-severity defects and all release-blocking regressions.
- Confirm the intended branch, commit SHA, Vercel project, environment, and deployment target.
- Deploy production once through the approved Vercel/GitHub integration.
- Do not bypass account limits or permissions.
- After deployment, verify the live URL, critical routes, assets, forms, cache behavior, SEO, and runtime health.
- Record the production deployment ID/URL, commit SHA, timestamps, and verification evidence.
- If final deployment is blocked by an external limit or permission, leave the tested release candidate ready and report the exact blocker; do not claim it is live.

## 21. Git and change management

- Work from the latest real `main` baseline.
- Keep this plan and implementation on a clearly named feature branch until reviewed.
- Inspect open PRs and stale branches; extract only changes that remain valid.
- Do not merge unrelated work or blindly merge branches hundreds of commits behind.
- Keep commits focused and descriptive.
- Preserve useful Git history.
- Do not overwrite concurrent changes without fetching and reconciling.
- Do not close PRs merely to make the list look clean.
- Keep unfinished or out-of-scope work in separate, clearly named branches.
- Merge completed work into `main` only after review and required checks.
- Production release remains a separate final action after acceptance.

## 22. Acceptance checklist

### Design and consistency
- [ ] All routes use the shared shell and design tokens.
- [ ] Shared templates are used consistently.
- [ ] Layout, typography, colors, spacing, radii, and buttons are normalized.
- [ ] The interface is visually refined without excessive decoration.
- [ ] Repeated content and competing calls to action are reduced.
- [ ] Project cards have relevant individual imagery/icons and a consistent structure.
- [ ] Organization/institution cards are distinct from project and certificate cards.
- [ ] Endlover is represented under the correct organization/institution classification based on confirmed data.

### Content and routes
- [ ] All ten approved routes are complete.
- [ ] Profile portrait is the approved real image.
- [ ] No unsupported claims or invented statistics.
- [ ] Certificates display image/PDF previews appropriately.
- [ ] Large media is optimized while originals remain preserved.
- [ ] All links and content statuses are correct.

### Functionality and data
- [ ] Search, filters, forms, sharing, downloads, and navigation work where enabled.
- [ ] No decorative/non-functional controls.
- [ ] Stable content is cached/pre-rendered.
- [ ] No unnecessary database calls on unchanged navigation.
- [ ] Targeted revalidation occurs after relevant content changes.
- [ ] API contracts and data permissions are preserved.

### Quality
- [ ] Arabic/English and RTL/LTR work.
- [ ] Light/dark themes work.
- [ ] Responsive layouts work.
- [ ] Accessibility reviewed against WCAG 2.2 AA.
- [ ] Performance measured against Core Web Vitals targets.
- [ ] Security and privacy reviewed.
- [ ] Resource usage compared with baseline.
- [ ] Final consolidated tests executed and recorded.

### Release
- [ ] No intermediate production deployment occurred.
- [ ] Release candidate is identified by commit SHA.
- [ ] Final acceptance gate passed or exceptions are explicitly documented.
- [ ] One final production deployment completed through the approved route.
- [ ] Live production verification completed and deployment ID recorded.

## 23. Reporting format

The implementation report must separate:
1. Implemented in code.
2. Committed to the feature branch.
3. Reviewed/merged into `main`.
4. Tested and evidenced.
5. Deployed to production.
6. Verified on the live production site.
7. Blocked by missing access, external limits, or a decision requiring owner approval.

For each route, report implementation state, responsive/theme/localization state, data/cache strategy, tests run, known defects, and evidence. For resource optimization, report before/after measured values only where available.

## 24. Non-negotiable completion standard

The plan is complete only when all approved public routes and shared services meet the acceptance criteria, all changes are integrated safely, the final consolidated test campaign is evidenced, and the single final production deployment is verified. The two-day schedule is a focused target; quality, data safety, and truthfulness take priority over an artificial completion percentage.

---
**Plan owner:** M.GH.AL public website engineering  
**Execution branch:** `feat/public-experience-two-day-plan-2026-12-20`  
**Document:** `docs/PUBLIC_EXPERIENCE_TWO_DAY_EXECUTION_PLAN.md`
