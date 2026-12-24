# M.GH.AL Public Experience — Defect Register

> **HISTORICAL AUDIT SNAPSHOT (2026-12-21):** Retained for audit history. `AUDIT-001` (`More` dropdown test failure) has been superseded on `main` (current `SiteHeader.tsx` renders 10 direct links and `capture-about-acceptance.mjs` validates all 10 directly). Current unified defect/task tracking is maintained in [`docs/engineering/AUTONOMOUS_COMPLETION_MASTER_REGISTER.md`](../engineering/AUTONOMOUS_COMPLETION_MASTER_REGISTER.md).

Audit date: 2026-12-21  
Reviewed source baseline: `96d0ed6abfe1fae60838bdbfa0956b6f31491854`; latest CI candidate: `61c07c93e73e9d0b60db89872fd9bafef63e434a`

Severity definitions: P0 critical blocker/security/data-loss risk; P1 high user or release impact; P2 medium; P3 low-priority improvement.

| ID | Domain | Route / environment | Priority | Status |
|---|---|---|---|---|
| AUDIT-001 | CI acceptance / Navigation | About header, AR, Playwright 1440px | P1 | Reproduced on latest PR head; test-harness defect confirmed; UI clipping not established |
| AUDIT-002 | Content / Localization | `/en/diaries`, production | P2 | Confirmed from rendered page extraction |
| AUDIT-003 | Content / Localization | English homepage diary feed, production/source | P2 | Raw Arabic diary fields are reused in EN; project summaries themselves are localized |
| AUDIT-004 | SEO / Localization | `/en/institutions`, production | P2 | Observed; confirm metadata with persistent locale |
| AUDIT-005 | Performance / Assets | Repository asset inventory | P2 | Large source assets; actual transfer impact unmeasured |
| AUDIT-006 | Architecture / Performance | Global CSS imports and 38 CSS files | P2 | Source-level maintainability/performance risk |
| AUDIT-007 | UX / Content density | About route, CI Playwright heights | P2 | Investigate; not yet confirmed defect |

## Latest CI rerun — PR head `96d0ed6`

- Quality workflow: [run 50682687063](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50682687063), job `156391630457`.
- The run completed with failure at step 37 (`Capture About V2 acceptance screenshots`).
- Steps 1–36 passed, including install/audit, targeted source tests, lint, typecheck, build, admin acceptance (375/1440), certificates (375/1440), and diaries/reels/homepage mobile captures.
- The failure repeated at `scripts/capture-about-acceptance.mjs:78`: `ar navigation link is clipped/outside the nav: المنشورات`.
- About review evidence, organizations captures, bilingual content matrix and screenshot uploads were skipped as downstream steps.
- Projects Center v2 verification passed in run `50682687039`.

## AUDIT-001 — About acceptance test treats hidden More-menu anchors as visible

- Domain: CI acceptance / navigation geometry
- Route: `/about` in local production-build acceptance harness
- Device: Desktop viewport 1440 × 1000
- Locale: Arabic
- Priority: P1 CI blocker; not a confirmed production visual defect
- Evidence:
  - Workflow: https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50681769534
  - Job: 156388749603
  - Script: `scripts/capture-about-acceptance.mjs`
  - Error: `AssertionError: ar navigation link is clipped/outside the nav: المنشورات`
- Confirmed source behavior: `SiteHeader.tsx` renders six direct links and seven links inside a `details.mghal-nav-more` disclosure. `ecosystem-redesign.css` hides `.mghal-nav-more-links` with `display:none` until the disclosure is open.
- Test flaw: the script queries every `a` under the nav (including hidden dropdown anchors) and checks each rectangle against the nav bounds without opening More or filtering visible links. A hidden link's zero-size rectangle can fail the assertion.
- User impact: quality CI fails and blocks later acceptance evidence. Actual visible navigation clipping is not proven by this failure.
- Likely files: `scripts/capture-about-acceptance.mjs`, `app/components/SiteHeader.tsx`, `app/ecosystem-redesign.css`.
- Fix direction: test six direct links and More summary while closed; open More and separately test all seven menu links, keyboard focus and bounds. Do not remove the More grouping or weaken checks.
- Verification: rerun AR/EN at 1440px; verify visible direct links and expanded dropdown links; capture screenshots and upload artifacts.

## AUDIT-002 — Arabic content inside English diaries

- Domain: Content consistency / localization
- Route: `/en/diaries`
- Priority: P2
- Evidence: `getDailyPosts()` selects a single `title` and `body` pair from `daily_posts`; it does not select locale-specific fields. `StoryRail.toStory()` assigns those same values to both `titleAr/titleEn` and `altAr/altEn`. `DiariesExperience` renders `post.title` and `post.body` directly, including its English route. This is confirmed by current production extraction: `/en/diaries` has an English title/description but Arabic story descriptions, and the English homepage extraction also contains Arabic diary-feed entries. The source explains why this occurs. The extractor reports `language=en`; this remains rendered-content evidence rather than a manually controlled interactive browser session.
- Cause: diary/story content has one shared language payload and the English UI reuses it without translation or an English fallback policy.
- User impact: Arabic diary/story titles and descriptions can appear inside English routes and story viewers.
- Likely files: `lib/mghal-api-runtime.mjs`, `app/diaries/StoryRail.tsx`, `app/diaries/DiariesExperience.tsx`, diary content model/API.
- Fix direction: provide reviewed English descriptions or omit unlocalized descriptions in EN; preserve verified project status and claims.
- Verification: inspect `/en/diaries` and all English story details; assert no unintended Arabic paragraphs.

## AUDIT-003 — Arabic diary content in the English homepage feed

- Domain: Content consistency / localization
- Route: `/en` (homepage compact diary feed)
- Priority: P2
- Evidence: `HomePageEnglish.tsx` passes database posts to `<DiariesExperience posts={posts} compact en hideStories />`. The compact feed renders `post.title` and `post.body` without locale-specific mapping. The project-card section itself uses `project.summaryEn` and `project.statusEn`, so the earlier classification as Arabic project summaries is not supported by the current source and is corrected here.
- Cause: same single-language `daily_posts.title/body` payload is reused in the English compact feed.
- User impact: Arabic diary entries may appear within the English homepage despite the surrounding interface being English.
- Likely files: `app/HomePageEnglish.tsx`, `app/diaries/DiariesExperience.tsx`, `lib/mghal-api-runtime.mjs`, diary content model/API.
- Fix direction: provide reviewed locale-specific diary fields or an explicit English publication/fallback policy; do not machine-translate public claims without review.
- Verification: inspect every visible homepage diary card under a persisted English locale and assert language consistency.

## AUDIT-004 — English institutions route title mismatch

- Domain: SEO / localization
- Route: `/en/institutions`
- Priority: P2 pending confirmation
- Evidence: extraction reports language `en` and English body, but Arabic document title.
- Cause hypothesis: locale cookie/middleware rewrite and metadata generation disagree.
- Likely files: `middleware.ts`, `app/institutions/page.tsx`, `app/layout.tsx`, `lib/seo.ts`.
- Fix direction: verify persistent locale, title, canonical and alternates in a real browser before modifying metadata.
- Verification: compare AR and EN title/description/canonical/hreflang.

## AUDIT-005 — Large source assets need delivery measurement

- Domain: Performance
- Priority: P2
- Evidence: 12,221,718-byte PDF and several PNGs around 2.2–2.4 MB in PR-head Git tree.
- User impact: possible slow downloads on constrained networks if loaded eagerly or served without responsive optimization.
- Fix direction: trace consumers, inspect responsive variants/lazy loading/cache headers, then optimize only proven delivery bottlenecks.
- Verification: browser waterfall and transferred bytes at mobile/desktop; compare LCP and image decode.

## AUDIT-006 — Global stylesheet accumulation

- Domain: Architecture / performance
- Priority: P2
- Evidence: 38 CSS files; `app/globals.css` 222,127 bytes; `app/mghal-portfolio.css` 81,872 bytes; `app/certificates/certificate-ui.css` 74,249 bytes. Root layout imports multiple global styles and links two public stylesheets.
- User impact: potential cascade conflicts and maintenance cost; actual delivery overhead not measured.
- Fix direction: map ownership/selectors/route consumers and built CSS chunks. Do not delete files based on names alone.
- Verification: route-level CSS payload and visual regression.

## AUDIT-007 — Very long About document

- Domain: UX/content density
- Priority: P2 investigation
- Evidence: document heights in UX findings.
- User impact: potential excessive scrolling and diluted hierarchy.
- Fix direction: inspect captures and task findability; consider section navigation or progressive disclosure only if supported by usability evidence.
- Verification: section findability, scroll depth and mobile screenshots.

## Not classified as defects

- `force-dynamic` is not itself a defect; freshness, invalidation, authorization and privacy must be mapped before cache recommendations.
- Source file size is not network transfer size.
- Absence of CSP in one config file does not prove deployed CSP absence.
- Vercel success does not prove CWV or UX quality.


## Current CI/CD status — PR head `61c07c9`

- Quality workflow [50685177077](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685177077): **FAILED**, job `validate`, step 37.
- Steps 1–36 passed, including dependency installation/audit, targeted audits/tests, lint, typecheck, build and selected browser captures.
- Failure: `AssertionError: ar navigation link is clipped/outside the nav: المنشورات` at `scripts/capture-about-acceptance.mjs:78`.
- About AR/EN × dark/light × 375/1440 captures were produced before the assertion; downstream About evidence, Organizations, bilingual route matrix and artifact uploads were skipped.
- Separate Projects Center v2 verification [50685177191](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685177191) passed.
- Required action remains PE-041: visibility-aware assertion, expanded disclosure keyboard/focus test, then rerun the full matrix. Do not close AUDIT-001 before the rerun passes.

## Current PR-head update — `33634570ee75131b74a1e639a2de3edb356d9f36`

The latest quality workflow [50685660233](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660233) reproduced the same failure in step 37, `scripts/capture-about-acceptance.mjs:78`, after steps 1–36 passed. Projects Center v2 verification [50685660111](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660111) passed. The quality workflow remains failed; About follow-up, Organizations captures, bilingual route matrix and artifacts were skipped.

Source-level cause is confirmed: the test checks all nav anchors, including seven inside the closed More disclosure, as visible. Actual visible navigation clipping remains unproven. Keep AUDIT-001 open until PE-041 passes with direct links tested while closed and secondary links tested after expanding More. Keep PE-046 open until independent capture groups retain evidence/artifacts without hiding an overall failure.

## Follow-up CI reproduction — `05cb6ca99dab1fdb4fcf775bc59a73dc0b357078`

- Quality workflow [50686586426](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50686586426), run #2217, failed at step 37 with the same Arabic hidden More-menu anchor assertion at `scripts/capture-about-acceptance.mjs:78`.
- Projects Center v2 workflow [50686586428](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50686586428), run #697, was cancelled.
- This reproduces AUDIT-001; PE-041 and PE-046 remain open. The assertion failure is not evidence of visible clipping.
- Final documentation HEAD subsequently advanced to `821732f04e676b51d9a63c7c5e6116550d8172ed` with no application/test source changes; no workflow result was returned for that exact SHA.

## Current PR HEAD — confirmed reproduction

Quality run [50687258804](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258804) failed again at `scripts/capture-about-acceptance.mjs:78` with the Arabic More-menu anchor assertion. Projects Center verification [50687258806](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258806) passed. AUDIT-001 remains open; PE-041 must test visible direct links while closed and secondary links after expanding More; PE-046 must preserve independent capture evidence. Actual visible clipping is still unproven.
