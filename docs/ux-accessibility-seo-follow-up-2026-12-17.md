# UX, accessibility and SEO follow-up — 2026-12-17

## Repository state

- Repository: `mghalaosimi-web/mghalaosimi-web`
- Working branch: `feature/mghal-audit-implementation-2026-12-17`
- Main at comparison: `ba0f95d310a336a9896acd953e1e934c7a9aded4`
- Final branch HEAD after this pass: `19fb6af575cd65153a89565d0db9fdecd6e4261a`
- Branch comparison: 13 commits ahead, 0 behind main; merge base equals the observed main commit.
- No PR currently represents this shared branch in the recent open-PR listing. No merge or deployment was performed.

## Work completed in this pass

### StoryViewer focus containment

The existing StoryViewer already had an accessible modal role, Escape handling, initial focus, a basic Tab/Shift+Tab boundary wrap, body-scroll locking and focus restoration. The missing case was focus moved programmatically or by another script outside the dialog: the previous keyboard handler only wrapped when focus was exactly on the first or last control.

- Added a capturing `focusin` guard that returns outside focus to the first visible dialog control.
- Excluded hidden and `aria-hidden` controls from the focusable set.
- Added a safe fallback to focus the dialog itself when no visible control exists.
- Removed the listener during cleanup and retained scroll restoration and return-focus behavior.
- Added regression assertions to `scripts/test-accessibility.mjs` for modal semantics, focus containment, cleanup, Escape, focus restoration and Tab boundary recovery.

Commits:
- `24fcd8bf8c793e45dc21832bb35d40d6d3b3a6ed` — StoryViewer focus containment.
- `19fb6af575cd65153a89565d0db9fdecd6e4261a` — accessibility regression assertions.

## UX findings — inspected, not changed

- The global layout already reserves `pb-20` (80px) below page content while the mobile bottom bar is 64px high. The bottom bar also accounts for `env(safe-area-inset-bottom)` and horizontal safe-area insets. No evidence from source alone justified changing these dimensions.
- The bottom navigation uses `z-index:40`; the sticky header uses `z-index:50`; StoryViewer intentionally uses `z-index:1000`. No source-level stacking collision was established.
- The header CTA is a GitHub external link in the top header grid, not a bottom-fixed CTA. The primary navigation is a native horizontal scroll rail with RTL/LTR route-aware swipe guards.
- There is no current “More” menu or overflow-menu component in the inspected shared header. The rail currently contains 11 destinations. Adding a new “More” menu without an explicit information architecture and interactive browser evidence would be speculative.
- CSS already has mobile breakpoints and reduced-motion rules. No visual browser was available to prove clipping, overlap or scroll trapping at 375px/1440px.

## SEO findings — existing release work and unresolved review

- `next.config.ts` contains legacy project redirects and shared security headers; `middleware.ts` handles retired profile URLs and English locale routing.
- Both `/credentials` and `/certificates` currently have page components that render the credentials archive and publish page metadata. The current clean-URL regression test expects `/credentials` to be the canonical archive and excludes the `/certificates` landing URL from the sitemap. This deserves a single explicit redirect/canonical decision before release.
- Open PR #134 already proposes excluding the `/certificates` alias from the sitemap while preserving all detail URLs, but it is based on an older main SHA and was reported non-mergeable in the open-PR listing. Do not merge it blindly; reconcile its intended change against current main and the current route metadata.
- Open PR #140 addresses server-rendered photo-gallery indexability and is separate from this branch.
- Open PR #141 addresses the Person JSON-LD portrait mismatch and is separate from this branch.
- No changes were made to sitemap, robots, canonical, hreflang, redirects, cache headers or CSP in this pass because the available inspection did not establish a safe, non-conflicting production correction. In particular, CSP Report-Only requires a controlled deployment and review of actual violation reports; no report collector or verified deployment target was available here.

## Validation and evidence limits

- GitHub source reads and branch comparison succeeded.
- The final commit's combined status reports the Vercel check as pending; the commit workflow-runs query returned no push runs. This is not a successful CI result.
- The runtime HTTP probe for the published Vercel domain failed before receiving an HTTP response because DNS resolution was unavailable in the execution environment. Therefore no current production status code, headers, HTML metadata, redirect chain, or sitemap response is claimed.
- No browser automation/session was available. 375px/1440px, Arabic/English, RTL/LTR and dark/light visual acceptance remains unverified.
- No Search Console or Google indexing access was used; no indexing claim is made.
- No database, migration, environment variable, production setting, main branch or deployment was changed.

## Required follow-up before release

1. Run the full accessibility and SEO scripts plus typecheck/build in the repository's supported Node environment; confirm the pending Vercel check resolves.
2. Reconcile PR #134 with current main and decide whether `/certificates` should permanently redirect to `/credentials` while keeping `/certificates/{slug}` detail URLs.
3. Verify page-specific Open Graph images and metadata inheritance on the generated HTML for both locales.
4. Run a real browser matrix at 375px and 1440px, Arabic/English, RTL/LTR and dark/light; inspect bottom safe-area, sticky header rail, CTA reachability and content clearance.
5. Inspect production response headers and CSP reports in a controlled staging environment before any CSP/cache-policy change.
