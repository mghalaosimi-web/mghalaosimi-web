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
