# M.GH.AL Public Experience — Final Test Strategy

**Status:** Planned only. No comprehensive test campaign has been run as part of planning.  
**Target standard:** WCAG 2.2 AA; mobile-first functional and visual acceptance.

## 1. Test phases

The complete regression campaign starts only after implementation tasks are complete. During implementation, developers may run focused checks for their own change, but those do not replace the final campaign.

## 2. Automated checks

Run against the final candidate commit and record exact command, exit code, duration and log artifact:
- `npm run typecheck`
- `npm run lint` (note: root script delegates to `mghal-backend`)
- `npm run audit:design`
- `npm run test:navigation`
- `npm run test:accessibility`
- `npm run test:project-navigation-accessibility`
- `npm run test:seo`
- `npm run test:sitemap`
- `npm run test:clean-urls`
- `npm run test:security-headers`
- `npm run test:structured-data`
- `npm run test:image-optimization`
- `npm run test:photos`
- `npm run test:skills-explorer`
- `npm run test:labs-explorer`
- `npm run test:research-portfolio`
- `npm run test:certificate-pages`
- `npm run test:diaries`
- `npm run test:posts-publishing`
- `npm run test:api-runtime`
- `npm run test:project-pages`
- `npm run test:about-cv-responsive`
- final `npm run build` (build itself includes the repository's long pre-build audit/test chain and `next build`).

Before execution, re-check `package.json` for script names because scripts may change during implementation. Do not run build twice unnecessarily; capture the full output once on final candidate.

## 3. Integration and route tests

- Direct navigation and refresh for every canonical public route and nested detail route.
- Verify `/certificates` redirect and `/credentials` canonical archive.
- Verify Arabic/English cookie selection and explicit `/en/*` route parity.
- Test contact submission success, validation failure, server failure and duplicate-submit handling.
- Test published-only visibility for Posts/Diaries.
- Verify project/organization/credential detail links, external links and copy/share actions.
- Verify search and navigation grouped routes.
- Verify API methods, response status, headers, error handling and cache isolation for public endpoints.

## 4. Visual regression matrix

Capture screenshots on the same browser/version and candidate commit:
- viewport **375px** and **1440px**;
- Arabic RTL and English LTR;
- dark and light themes;
- Home, About, Skills, Projects, Labs, Research, Credentials, Photos, Contact, Diaries, Organizations, Institutions, Posts;
- representative project, credential, diary, post and organization detail pages.
Compare against approved design specs; attach screenshots and issue list to PR.

## 5. Accessibility

Automated scan plus manual:
- landmarks, heading order and semantic controls;
- full keyboard navigation, visible focus, logical focus order;
- native disclosure expanded/collapsed state;
- dialogs focus trap, Escape, restore focus and scroll lock;
- input labels, descriptions, required and error association;
- meaningful alt text and decorative empty alt;
- contrast for text, controls, focus and statuses;
- 200% zoom/reflow and no loss of function;
- reduced motion;
- screen reader smoke test for navigation, tabs, gallery, PDF viewer and form.
Automated pass alone is not WCAG certification.

## 6. Performance

- Lighthouse/mobile and desktop with consistent throttling.
- Field CWV where enough real-user data exists; otherwise clearly label lab data.
- Measure LCP, INP, CLS, TTFB, JS/CSS transfer, image bytes, PDF viewer bytes, request count and long tasks.
- Inspect API response size, cache headers, duplicate calls and endpoint latency.
- Inspect DB query count and query plan only through authorized read-only access.
- Compare before/after on the same route, device, network and commit conditions.

Targets: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at 75th percentile when field data is available. These are target thresholds, not current status.

## 7. Security and privacy

- Ensure secrets are absent from client bundles and public files.
- Verify no admin-only data or private responses are served to anonymous visitors.
- Verify shared caches do not store private/authenticated responses.
- Validate external links, upload/media URL handling, content escaping and error messages.
- Check security headers and service-worker caching boundaries.
- Do not test or alter admin application beyond confirming public app separation.

## 8. Release evidence checklist

For every failure, record severity, reproduction, route, viewport/locale/theme, screenshot/log and linked task. Release is blocked by any P0/P1 failure, broken canonical route, exposed private data, inaccurate public claim, inaccessible primary journey, or failed build/typecheck/lint. Preserve the final candidate SHA and test artifacts.

## 9. Existing CI/CD evidence snapshot — PR #206

Checked against PR head `61c07c93e73e9d0b60db89872fd9bafef63e434a` on 2026-12-21. This is an existing GitHub Actions run, not a newly executed local test campaign.

- Quality workflow run [50685177077](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685177077): **FAILED** at job `validate`, step 37, About V2 Playwright acceptance.
- Projects Center v2 verification run [50685177191](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685177191): **PASSED**.
- In the quality workflow, steps 1–36 passed: dependency installation and production dependency audit; credential/profile/design/PWA audits; API runtime, security headers and structured data; SEO, sitemap, clean URLs, diaries, admin panel/static build, certificates, project pages, navigation and search tests; backend dependency installation/audit; lint; typecheck; production build; Chromium setup; admin acceptance at 375/1440; certificate archive/detail at 375/1440; diaries/reels/homepage mobile captures; and About track captures for AR/EN × dark/light × 375/1440.
- The failure is `AssertionError: ar navigation link is clipped/outside the nav: المنشورات` at `scripts/capture-about-acceptance.mjs:78`. The About track screenshots were captured first; subsequent About evidence verification, Organizations captures, the 9-route bilingual matrix and artifact uploads were skipped.
- Source review indicates the script measures seven links inside the closed More disclosure. The current evidence classifies this as a CI acceptance-harness defect pending the visibility-aware retest, not as proof of production clipping.
- A successful build, lint, typecheck, selected test steps or Vercel status does not override the failed workflow conclusion. Do not report the overall quality pipeline as green.

### CI/CD closure criteria

1. Repair the acceptance assertion without weakening coverage: test visible direct links and More summary while closed; expand More and test all secondary links, bounds, keyboard access and focus behavior.
2. Prevent one route capture failure from suppressing unrelated evidence: isolate independent route/theme/viewport groups into separate jobs or ensure diagnostics/artifact upload run with an appropriate always condition.
3. Preserve per-job summaries and artifacts even when a sibling matrix entry fails; fail the workflow overall when any required acceptance job fails.
4. Rerun on one exact candidate SHA and record workflow URL, job/step conclusions, artifacts and commit SHA.
5. Only then mark the CI navigation blocker resolved. Final regression remains a later Gate 4 activity after implementation is complete.

## 10. Superseding CI snapshot — PR head `33634570ee75131b74a1e639a2de3edb356d9f36` (2026-12-21)

This section supersedes earlier CI status snapshots above for the current PR head; those older runs remain historical evidence.

- Quality workflow [50685660233](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660233), run #2209: **FAILED** in job `validate`, step 37, `Capture About V2 acceptance screenshots`.
- Steps 1–36 passed, including dependency installation and audit, credential/profile/design/PWA/API/security/structured-data/SEO/sitemap/clean-URL/diary/admin/certificate/project/navigation/search checks, backend dependency audit, lint, typecheck, production build, Chromium setup, admin captures at 375/1440, certificate captures at 375/1440, diaries/reels/homepage at 375px, and About AR/EN × dark/light × 375/1440 captures.
- Failure: `AssertionError: ar navigation link is clipped/outside the nav: المنشورات` at `scripts/capture-about-acceptance.mjs:78`. About evidence verification, Organizations captures, bilingual route matrix and artifact uploads were skipped.
- Source confirms six direct navigation anchors and seven secondary anchors inside a closed `details.mghal-nav-more`. The script enumerates all 13 anchors without opening the disclosure or filtering visible elements, then checks all rectangles against the nav. This is a test-harness defect; visible clipping is not established.
- Projects Center v2 verification [50685660111](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660111), run #689: **PASSED**, including lint, typecheck, SEO/sitemap, build, project screenshots and artifact upload.
- Overall quality CI remains failed. The passing Projects Center workflow does not override it.
- Required implementation tasks: PE-041 (visibility-aware assertion, preserving all coverage) and PE-046 (independent capture jobs/artifact retention). Re-run on one immutable SHA after those changes.

The planning task did not execute a local test campaign and did not modify workflow or application code.

## 11. Latest completed follow-up run — documentation commit `05cb6ca99dab1fdb4fcf775bc59a73dc0b357078`

- Quality workflow [50686586426](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50686586426), run #2217: **FAILED** at the same About V2 capture step 37 with the same assertion `ar navigation link is clipped/outside the nav: المنشورات` at `scripts/capture-about-acceptance.mjs:78`. The log confirms the failure; earlier steps through build passed. The later About review, Organizations captures, bilingual route matrix and artifact uploads did not run.
- Projects Center v2 workflow [50686586428](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50686586428), run #697: **CANCELLED**, not passed.
- This rerun confirms the same test-harness failure remains. It does not establish a visible clipping defect.
- The final docs HEAD has since advanced to `821732f04e676b51d9a63c7c5e6116550d8172ed` through documentation-only commits. No workflow run was returned for that exact SHA. The application/test source was unchanged, so the same code-level CI defect remains applicable.

## 12. Current PR HEAD CI result — `5580214b26e3f83b9a154708775f860ccddb13a6`

- Quality run [50687258804](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258804): **FAILED** at step 37 with the same `المنشورات` hidden-anchor bounds assertion. Steps 1–36 passed; subsequent review/capture/artifact steps were skipped.
- Projects Center v2 run [50687258806](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258806): **PASSED**.
- These results are for the current PR HEAD. The required quality workflow remains failed until PE-041 and PE-046 are implemented and the same full acceptance campaign passes on one candidate SHA.
