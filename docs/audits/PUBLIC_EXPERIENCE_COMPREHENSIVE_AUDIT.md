# M.GH.AL Public Experience — Comprehensive Audit

- Audit date: 2026-12-21 (Asia/Aden, UTC+03:00)
- Production URL: https://mghalaosimi-web.vercel.app
- Repository: https://github.com/mghalaosimi-web/mghalaosimi-web
- Reviewed branch: `feat/public-experience-two-day-plan-2026-12-20`
- PR: [#206](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/206) — Draft, open
- Reviewed source commit: `96d0ed6abfe1fae60838bdbfa0956b6f31491854`
- Audit documentation commit: `e370cf9b1641d1cc587d6c533f89972b0f58ac97`
- Scope: read-only audit. No application code, configuration, database, or production resource was modified.

## Executive result

**This is an evidence-based interim audit, not a release sign-off.** Public rendered content was fetched from the production origin, the live robots and sitemap documents were read, repository source was inspected, and the GitHub Actions browser-acceptance run for the reviewed PR commit was examined.

The quality workflow failed in the About acceptance script. Current source confirms the test-harness defect: it queries all 13 anchors, including seven links inside a deliberately closed `More` disclosure, then asserts every anchor rectangle is inside the nav rectangle without opening the disclosure. The CSS hides those seven links until `details[open]`; hidden links cannot satisfy visible geometry assertions. The fix is to test six direct links plus the More summary while closed, then open More and test the seven secondary links, including keyboard operation. This failure is a CI blocker, not proof of visible production clipping.

The current evidence does not support a defensible overall percentage or final "ready for release" verdict. Lighthouse/Core Web Vitals, repeat cold/warm load tests, network transfer sizes, interactive production-browser journeys, the nine requested viewport widths, keyboard-only flows, screen-reader checks and live API/database timings remain unmeasured.

## Evidence sources and method

1. Production page extraction through a JavaScript-rendering fetch service, with links and page-head metadata requested. This establishes visible page text, page titles/descriptions/language and outbound link inventories; it is not a substitute for a human-controlled interactive browser session.
2. Production `/robots.txt`, `/sitemap.xml`, and `/public-sitemap.xml` fetched directly.
3. GitHub source at PR head, including root layout, middleware, navigation, SEO helpers, diaries and institutions routes, CSS and asset inventory.
4. GitHub Actions run [50681769534](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50681769534), job 156388749603, including Playwright acceptance logs.
5. GitHub Actions run [50681769532](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50681769532) for Projects Center v2 verification.
6. GitHub commit status: Vercel reported `success` for the reviewed PR head. This is deployment/build status, not an end-user performance or UX result.

### Important measurement boundary

The fetch service's `latency_ms` values measure that service's extraction operation. They are **not** TTFB, LCP, FCP, INP, Speed Index or browser load times and are excluded from performance scoring. A public PageSpeed Insights request could not be completed through the available fetch interface (`invalid_redirect_url`). No Lighthouse values are claimed.

## Production routes inspected

### Arabic
/, /about, /skills, /projects, /labs, /research, /credentials, /photos, /contact, /diaries, /posts, /organizations, /institutions, /credentials/jsnad-01, /certificates (legacy alias check).

### English
/en, /en/about, /en/skills, /en/projects, /en/labs, /en/research, /en/credentials, /en/photos, /en/contact, /en/diaries, /en/posts, /en/organizations, /en/institutions, /en/certificates (legacy alias check).

These are route/content inspections, not proof that every interactive state or nested detail route was clicked and tested.

## SEO crawlability observations

- Live `robots.txt` allows public crawling, disallows `/admin` and `/api`, and references both sitemap files.
- Live `sitemap.xml` identifies 111 URLs.
- Live `public-sitemap.xml` identifies 19 diary/story URLs.
- This confirms the documents are served and contain URL inventories; it does not establish that search engines index or rank those URLs.

## Highest-confidence findings

- **AUDIT-001 — P1 CI test blocker, not confirmed UI defect:** About Playwright acceptance fails because the script includes hidden links inside the closed More dropdown in a bounding-box assertion. The CSS explicitly hides `.mghal-nav-more-links` until `.mghal-nav-more[open]`. Test visible direct links separately; open More before testing dropdown items.
- **AUDIT-002 — P2:** Current production extraction of `/en/diaries` (document language `en`, English page title/description) includes Arabic story descriptions. Source inspection confirms the shared diary/story data path reuses one `title/body` pair as both Arabic and English story text.
- **AUDIT-003 — P2:** Current production extraction of `/en` also includes Arabic diary-feed entries. The English homepage compact diary feed reuses the same untranslated database fields. The English project-card component uses `summaryEn/statusEn`; the earlier claim that those project summaries were Arabic is withdrawn.
- **AUDIT-004 — P2 pending metadata confirmation:** The fetched English institutions route reports an Arabic title while the extracted body is English.
- **AUDIT-005 — P2 investigation:** Large source assets exist (12,221,718-byte PDF and several ~2.2–2.4 MB PNGs). Actual transfer and first-view loading are not measured.
- **AUDIT-006 — P2 investigation:** 38 CSS files exist; the largest is 222,127 bytes. This is a maintainability/delivery-cost signal, not proof that all CSS is shipped on every route.
- **AUDIT-007 — P2 investigation:** About documents are very tall in the CI capture matrix; visual density review is warranted, but height alone is not a defect.

## CI evidence

For PR head `fc93cd9`:
- `M.GH.AL Next.js quality checks`: **failure** at About acceptance.
- `Projects Center v2 verification`: **success**.
- Vercel commit status: **success**.

In the failed quality job, dependency installation/audit, project/profile audits, design/PWA/API/security/structured-data/SEO/sitemap/clean-URL/diaries/admin/certificate/project/navigation/search checks, backend install/audit, lint, typecheck and production build all completed successfully before the About acceptance script failed. Later About review-evidence verification, organization/content acceptance captures and artifact uploads were skipped. No artifacts were attached to the failed run.

## Source-level localization follow-up (PR head `f3382b87`)

- `lib/mghal-api-runtime.mjs#getDailyPosts()` selects one `title` and `body` pair from `daily_posts`; there are no locale-specific diary fields in this read path.
- `app/diaries/StoryRail.tsx#toStory()` copies the same `post.title` into `titleAr` and `titleEn`, and the same `post.body` into `altAr` and `altEn`.
- `app/diaries/DiariesExperience.tsx` renders `post.title` and `post.body` directly, including when `en` is true.
- `app/HomePageEnglish.tsx` passes posts to the compact English diary feed. In contrast, its project cards use `project.summaryEn` and `project.statusEn`; the earlier project-card localization finding is corrected to identify the homepage diary feed instead.

This establishes a source-level localization defect and confirms that the current extracted English production pages contain Arabic diary/story content. Extraction confirms rendered text and page metadata but does not replace a manually controlled interactive browser session.

## Latest CI evidence — PR head `96d0ed6`

Quality workflow `50682687063` failed only after the earlier 36 steps passed; the failing step was About V2 acceptance capture at the Arabic nav bounds assertion. The remaining About evidence verification, Organizations captures, bilingual content matrix and artifact uploads were skipped. Projects Center v2 verification `50682687039` passed. Therefore lint/typecheck/build and the preceding targeted checks passed, but the overall quality workflow is not green and the required visual acceptance evidence is incomplete.

## Release assessment

Do not mark PR #206 ready or merge solely from this interim audit. Correct the acceptance test's visible-vs-hidden link logic and rerun it; complete the bilingual content checks and production performance/accessibility measurements. The Vercel success status does not override a failed quality workflow.

## Audit files

- [Scorecard](PUBLIC_EXPERIENCE_SCORECARD.md)
- [Performance results](PUBLIC_EXPERIENCE_PERFORMANCE_RESULTS.md)
- [UX and visual findings](PUBLIC_EXPERIENCE_UX_VISUAL_FINDINGS.md)
- [Defect register](PUBLIC_EXPERIENCE_DEFECT_REGISTER.md)
- [Improvement backlog](PUBLIC_EXPERIENCE_IMPROVEMENT_BACKLOG.md)
