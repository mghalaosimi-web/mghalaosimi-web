# M.GH.AL Public Experience — Comprehensive Audit

- Audit date: 2026-12-21 (Asia/Aden, UTC+03:00)
- Production URL: https://mghalaosimi-web.vercel.app
- Repository: https://github.com/mghalaosimi-web/mghalaosimi-web
- Reviewed branch: `feat/public-experience-two-day-plan-2026-12-20`
- PR: [#206](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/206) — Draft, open
- PR head commit: `fc93cd9db20cb5f50dddc2a03a184d26bd29b239`
- Base commit: `b5fb2e752f2d272eef07dbdfe7569b8949f892aa`
- Scope: read-only audit. No application code, configuration, database, or production resource was modified.

## Executive result

**This is an evidence-based interim audit, not a release sign-off.** Public rendered content was fetched from the production origin, the live robots and sitemap documents were read, repository source was inspected, and the GitHub Actions browser-acceptance run for the reviewed PR commit was examined. The browser acceptance workflow failed on a reproducible primary-navigation geometry assertion. Several other browser capture steps succeeded before the failure.

The current evidence does not support a defensible overall percentage or a final "ready for release" verdict. The following remain unmeasured: Lighthouse/Core Web Vitals, repeat cold/warm load tests, network transfer sizes, actual production browser interaction across all routes, the nine requested viewport widths, keyboard-only end-to-end flows, screen-reader checks, and live API/database timings.

## Evidence sources and method

1. Production page extraction through a JavaScript-rendering fetch service, with links and page-head metadata requested. This establishes visible page text, page titles/descriptions/language and outbound link inventories; it is not a substitute for a human-controlled interactive browser session.
2. Production `/robots.txt`, `/sitemap.xml`, and `/public-sitemap.xml` fetched directly.
3. GitHub source at the PR head commit, including the root layout, middleware, navigation, SEO helpers, diaries and institutions routes, CSS and asset inventory.
4. GitHub Actions run [50681769534](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50681769534), job 156388749603, including Playwright acceptance logs.
5. GitHub Actions run [50681769532](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50681769532) for Projects Center v2 verification.
6. GitHub commit status: Vercel context reported `success` for the PR head. This is deployment/build status, not an end-user performance or UX result.

### Important measurement boundary

The fetch service's `latency_ms` values measure that service's extraction operation. They are **not** TTFB, LCP, FCP, INP, Speed Index, or browser load times and are deliberately excluded from performance scoring. A public PageSpeed Insights request could not be completed through the available fetch interface (`invalid_redirect_url`). No Lighthouse values are claimed.

## Production routes inspected

### Arabic
- /
- /about
- /skills
- /projects
- /labs
- /research
- /credentials
- /photos
- /contact
- /diaries
- /posts
- /organizations
- /institutions
- /credentials/jsnad-01
- /certificates (legacy alias check)

### English
- /en
- /en/about
- /en/skills
- /en/projects
- /en/labs
- /en/research
- /en/credentials
- /en/photos
- /en/contact
- /en/diaries
- /en/posts
- /en/organizations
- /en/institutions
- /en/certificates (legacy alias check)

All requested principal route families were represented in the production extraction. This is route/content inspection, not proof that every interactive state or every nested detail route was clicked and tested.

## Scorecard status

No final numeric score is issued in this interim report. The scoring system requires a defined set of pass/fail or measured criteria per domain. Available evidence is meaningful but incomplete; scoring a domain from a partial sample would imply coverage that was not achieved. See `PUBLIC_EXPERIENCE_SCORECARD.md`.

## Highest-confidence findings

- **AUDIT-001 — P1:** The PR's Playwright browser acceptance job fails because the Arabic primary-navigation link `المنشورات` is outside the navigation bounding box at the 1440px header test. Exact assertion and run details are in the defect register.
- **AUDIT-002 — P2:** The production English diaries page includes Arabic project-story descriptions among English page content. The English document's page language and title are English, while multiple card descriptions remain Arabic.
- **AUDIT-003 — P2:** The English homepage includes Arabic-language project descriptions in its project-card content, despite an English title and English primary copy.
- **AUDIT-004 — P2 (verify metadata pipeline):** The fetched English institutions route reports an Arabic document title while its extracted body copy is English. This is a page-head localization inconsistency observed on the live route.
- **AUDIT-005 — P2:** Several large source assets exist (including a 12,221,718-byte project PDF and multiple ~2.2–2.4 MB PNG images). Actual transfer sizes and first-view loading are not measured; optimize only after tracing use and measuring delivery.
- **AUDIT-006 — P2:** The root layout imports several large global stylesheets and links additional public stylesheets. The CSS source inventory contains 38 CSS files; the largest file is 222,127 bytes. This is a maintainability and potential delivery-cost signal, not proof of a 222 KB CSS transfer to every page.
- **AUDIT-007 — P2 investigation:** The About acceptance script recorded very tall full-page documents (10,522–13,342 CSS px at 375px; 5,410–6,231 CSS px at 1440px) across locale/theme tracks. This warrants visual density and scroll-length review; height alone is not a defect.

## CI evidence

For PR head `fc93cd9`:
- `M.GH.AL Next.js quality checks`: **failure**.
- `Projects Center v2 verification`: **success**.
- Vercel commit status: **success**.

In the failed quality job, dependency installation/audit, project and profile audits, design/PWA/API/security/structured-data/SEO/sitemap/clean-URL/diaries/admin/certificate/project/navigation/search checks, backend install/audit, lint, typecheck and production build all completed successfully before the About acceptance script failed. The failure prevented later About review-evidence verification, organization/content acceptance captures and artifact-upload steps from running. No artifacts were attached to that failed workflow run.

## Release assessment

**Do not mark PR #206 ready or merge it on the basis of this audit.** At minimum, resolve and rerun the failing navigation acceptance test, complete the missing bilingual content captures, and run production performance/accessibility checks. The Vercel success status does not override the failed quality workflow.

## Files in this audit set

- [Scorecard](PUBLIC_EXPERIENCE_SCORECARD.md)
- [Performance results](PUBLIC_EXPERIENCE_PERFORMANCE_RESULTS.md)
- [UX and visual findings](PUBLIC_EXPERIENCE_UX_VISUAL_FINDINGS.md)
- [Defect register](PUBLIC_EXPERIENCE_DEFECT_REGISTER.md)
- [Improvement backlog](PUBLIC_EXPERIENCE_IMPROVEMENT_BACKLOG.md)
