# M.GH.AL — Open Pull Request Disposition Register

**Snapshot:** 2026-12-18 before creation of PR #164.  
**Governing reference:** [Master Engineering Roadmap](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md).  
**Rule:** No PR is merged, closed, retargeted or rebased by this register.

The baseline search returned 29 open PRs. PR #164 was created afterward to hold Phase 0 evidence and is therefore tracked separately at the end.

| PR | Title / scope | Base | Head | Initial disposition |
|---:|---|---|---|---|
| #163 | Canonical Master Engineering Roadmap | main | docs/mghal-single-source-of-truth-2026-12-18 | Governing roadmap; keep open for owner review; do not merge without approval |
| #134 | Canonical certificate archive/sitemap alias | main | fix/seo-canonical-sitemap-alias | Compare canonical route, sitemap and redirects against current main |
| #115 | Exact uploaded portrait across identity surfaces | main | fix/official-profile-portrait-all-surfaces | Verify exact approved asset provenance and every reference before reuse |
| #109 | Google-backed follow header CTA | main | feat/google-backed-follow-header-cta | Require full browser OAuth, callback, consent and production credential acceptance |
| #87 | Credential archive, details and stories | main | feat/phase-3-credentials-main | Reconcile route ownership with #134 and current credentials implementation |
| #85 | Homepage community bar and follow cards | main | feat/phase-2-compact-community | Reconcile API behavior and privacy with current engagement endpoints |
| #83 | Mobile navigation, theme switch and smart back | main | feat/phase-1-mobile-shell-theme-back-v2 | Review against #72 and current shared layout; avoid duplicate UI work |
| #78 | Post-deploy accessibility and credential asset fixes | main | fix/phase1-postdeploy-accessibility-assets-2026-11-26 | Validate fixes against current main and current production commit |
| #72 | Mobile navigation affordance and touch targets | main | feat/mghal-ui-ux-parallel-2026-11-22 | Overlaps #83; compare changed files and keep only verified unique improvements |
| #70 | Public-page Figma audit | main | feat/public-pages-figma-alignment-2026-11-22 | Preserve as design evidence; compare with current approved design tokens |
| #47 | Knowledge Hub plan | fix/english-project-routes-hreflang-2026-11-15 | feat/mghal-knowledge-hub-2026-11-15 | Supporting plan only; non-main base; reconcile to canonical roadmap before reuse |
| #41 | Replace legacy static HTML with bilingual React routes | main | fix/privacy-catalog-and-project-routes-2026-11-14 | High-risk divergent architecture proposal; inspect route, SEO and privacy changes individually |
| #31 | Phase 1 recovery/history/architecture audit | fix/vercel-native-neon-api | recovery/phase1-history-architecture-2026-11-10 | Historical evidence; non-main base; validate every infrastructure claim against current state |
| #26 | Phase-one comparison and low-risk fixes | feat/node-postgres-backend-2026-11-08 | audit/phase1-mghal-arfat-2026-11-08 | Historical audit branch; non-main base; extract only still-relevant fixes |
| #22 | Official brand system on interior pages | main | fix/mghal-official-light-brand-system-2026-11-07 | Compare palette and components with current approved brand system; do not bulk merge |
| #16 | Optional Google identity linking | feat/mghal-social-engagement-2026-11-07 | feat/mghal-google-identity-linking-2026-11-07 | Non-main base; reconcile with #15/#109; require OAuth acceptance |
| #15 | Anonymous follow and reactions | feat/mghal-ai-platform-free-tier-2026-11-06 | feat/mghal-social-engagement-2026-11-07 | Non-main base; review consent, guest identity and event semantics |
| #14 | Isolated AI provider foundation | fix/owner-bootstrap-proxy-2026-11-06 | feat/mghal-ai-platform-free-tier-2026-11-06 | Defer until core architecture, data provenance, security and privacy foundations are accepted |
| #12 | Credentials, projects and research expansion | feat/mghal-complete-platform-2026-11-01 | feat/mghal-credentials-projects-expansion-2026-11-05 | Non-main base; compare against current main and catalog-unification work |
| #11 | Dual-platform deployment hardening | feat/mghal-complete-platform-2026-11-01 | fix/mghal-dual-deploy-hardening-2026-11-05 | Conflicts with current Vercel-first direction where it requires permanent Render parity; preserve historical evidence only |
| #10 | Bilingual homepage/public experience rebuild | feat/mghal-complete-platform-2026-11-01 | feat/mghal-visual-redesign-completion-2026-11-04 | Historical design implementation; compare only unique still-valid changes |
| #9 | Bilingual public experience redesign | feat/mghal-complete-platform-2026-11-01 | feat/mghal-visual-redesign-2026-11-03 | Overlaps #10; non-main base; do not merge independently |
| #8 | Complete platform build phases 1–8 | fix/site-quality-audit-2026-10-31 | feat/mghal-complete-platform-2026-11-01 | Historical platform branch; conflicts with current Neon/Vercel constraints in parts; no bulk merge |
| #5 | Engineering portfolio and verified credentials hub | main | fix/site-quality-audit-2026-10-31 | Historical baseline; preserve useful provenance and tests, not as a current release candidate |
| #4 | Profile imagery and bilingual credential gallery | main | feat/profile-media-and-credentials | Historical baseline; inspect unique assets and attribution only |

## Branch and overlap notes

- PR #47, #31, #26, #16, #15, #14, #12, #11, #10, #9 and #8 target non-main base branches. Their base dependency must be resolved before any integration decision.
- PR #83 and #72 overlap on mobile navigation.
- PR #87 and #134 overlap on credential archive/canonical route behavior.
- PR #109 and #16 overlap on Google identity/follow behavior.
- PR #9 and #10 overlap on the redesign/public experience.
- PR #11 and #8 preserve older dual-host/D1 assumptions that must not override current Vercel + Neon constraints.
- PR #41 is a large static-to-React route architecture proposal; its branch is substantially divergent and requires route-by-route review.

## Current additional PRs created after the baseline snapshot

- [PR #164](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/164) — Draft, 18 documentation files supporting Phase 0 and architecture; no source-code changes; no GitHub Actions run returned for its head; Vercel check reports build-rate-limit.
- [PR #165](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/165) — Ready for Review, one test-only file correcting the deferred duplicate portrait assertion; one commit ahead of main; no GitHub Actions run returned for its head; Vercel check reports build-rate-limit.
- Neither PR changes canonical roadmap PR #163.
- Neither PR is merged; both require evidence/review before integration.

## Disposition vocabulary

- KEEP AS CANONICAL REFERENCE
- REUSE AFTER REBASE AND REVIEW
- EXTRACT UNIQUE CHANGE
- SUPERSEDED
- BLOCKED BY DEPENDENCY
- REQUIRES OWNER DECISION

The initial dispositions above are provisional until patch-level comparison and CI/dependency review are complete.

## Patch-level footprint inventory

The GitHub PR patch endpoint was used to retrieve the changed-file patch set for all 25 baseline open PRs. File counts below are the actual returned patch file counts. This confirms the file-level footprint; full semantic review of every changed hunk remains a separate task.

| PR | Patch files | Patch bytes | High-level overlap / risk |
|---:|---:|---:|---|
| #163 | 1 | 86,478 | Canonical roadmap only |
| #134 | 11 | 73,698 | Credentials route, SEO paths, sitemap, certificate tests |
| #115 | 25 | 117,127 | Overlaps #134 on credentials, sitemap, SEO and tests; also homepage/profile/photo assets |
| #109 | 8 | 18,165 | Header, homepage and social-engagement API/client files |
| #87 | 17 | 133,238 | Credentials archive/detail, sitemap and Vercel routing; overlaps #134/#115 |
| #85 | 7 | 40,554 | Social engagement API, hydration and component assets; overlaps #109 domain |
| #83 | 4 | 19,160 | Mobile controls, layout, CSS and navigation tests |
| #78 | 6 | 33,131 | Header/search, credentials/photos and accessibility; overlaps #115/#134 |
| #72 | 4 | 12,245 | Mobile navigation CSS and test; overlaps #83 |
| #70 | 23 | 127,016 | About/projects UI, design audit, project images and image tests |
| #47 | 1 | 17,141 | Knowledge Hub plan document only |
| #41 | 109 | 936,271 | Static-to-React migration, admin route, middleware, route files and legacy HTML; very high conflict surface |
| #31 | 9 | 97,252 | Recovery and architecture audit documents only |
| #26 | 11 | 43,453 | Legacy Node/Worker backend, workflows and project generation; non-main base |
| #22 | 26 | 364,402 | Legacy HTML and brand assets; overlaps #9/#10/#11/#12 |
| #16 | 9 | 60,490 | Legacy social engagement and D1 migration/Worker files; non-main base |
| #15 | 8 | 100,148 | Legacy social engagement and static assets; non-main base |
| #14 | 5 | 10,151 | AI provider module and tests; non-main base |
| #12 | 102 | 986,504 | Historical complete platform, static pages, Worker/D1 and Render config; overlaps #8/#9/#10/#11 |
| #11 | 69 | 925,046 | Historical dual deployment/static platform; overlaps #8/#9/#10/#12 |
| #10 | 66 | 919,049 | Historical visual redesign/static platform; overlaps #9/#11/#12 |
| #9 | 34 | 488,215 | Historical visual redesign/static pages; overlaps #10/#11/#12 |
| #8 | 78 | 666,390 | Historical complete platform, admin, D1/Worker and static pages; overlaps #5/#11/#12 |
| #5 | 98 | 866,468 | Historical original platform foundation, Worker/D1, static pages and workflows; overlaps #8/#12 |
| #4 | 4 | 58,510 | Early static profile and credential gallery pages |

### High-confidence overlap groups

1. **Credentials and SEO:** #134, #115, #87 and #78 share credential routes, SEO paths, sitemap and acceptance tests. Resolve one canonical route design and one test contract before selecting changes.
2. **Mobile navigation:** #83 and #72 both change navigation/layout styles and navigation tests. Select unique fixes after comparing current main behavior.
3. **Social/identity:** #109 and #85 overlap the engagement API/client surface; #16/#15 are older Worker/D1 implementations on non-main bases.
4. **Static redesign/platform lineage:** #4, #5, #8, #9, #10, #11, #12 and #22 share broad static HTML/assets/Worker/Render changes. They form historical lineage and must not be merged independently.
5. **Static-to-React migration:** #41 touches 109 files including `app/admin/page.tsx`, middleware, locale catch-all routes and legacy HTML. It must be evaluated as a dedicated architectural migration, not cherry-picked wholesale.

No patch from these PRs was merged or applied to main.
## 7. Supplemental semantic review — high-impact open PRs (2026-12-18)

The following review is based on current PR metadata and selected file-level patches. It is a disposition update only; no PR was merged, closed, retargeted or rewritten.

### PR #109 — Google-backed Follow CTA (draft, targets main)

- Scope includes the active shared API handler, social-engagement client, header/navigation and regression tests.
- Its account-linking merge path now transfers project follows, reactions and comments from an anonymous follower to the Google-linked follower, then marks the prior follower unsubscribed. It also reactivates the target follower and clears its unsubscribe timestamp.
- **Risk:** reactivation semantics need an explicit consent/unsubscribe policy. A verified Google sign-in should not silently override a previously expressed unsubscribe choice unless that behavior is intentionally specified and tested. The multi-record transfer must be proven atomic under the active PostgreSQL adapter and covered for duplicate reactions/follows, comments, blocked users, retries and partial failure.
- **Disposition:** retain as draft; do not merge until consent semantics, transaction behavior, PostgreSQL adapter compatibility and real OAuth end-to-end tests are demonstrated. No exact-head CI evidence was established in this review.

### PR #16 — historical Google identity implementation (draft, targets a feature branch)

- Its base is feat/mghal-social-engagement-2026-11-07, not main; it includes historical Worker production code and the historical mghal-backend/migrations/0006_google_follower_identity.sql artifact.
- Its Worker-specific SQL/DB batch behavior is not evidence of compatibility with the active Vercel Node + Neon runtime.
- It overlaps the later main-targeted PR #109 and must not be merged as a separate stack.
- **Disposition:** preserve as historical implementation evidence; do not merge or retarget wholesale. Reuse only individually reviewed logic proven compatible with the current PostgreSQL adapter.

### PR #115 — portrait, credentials URLs and SEO changes

- It changes the official portrait reference, photos content, credential canonical/alternate metadata, sitemap entries and multiple SEO tests/workflows.
- **Risk:** the portrait asset's provenance and exact match to the owner's latest approved upload must be verified; credential route changes must preserve the current canonical /credentials policy and legacy redirects; sitemap and localized alternates require one consistent route contract.
- **Disposition:** do not merge as a bundle. Review image provenance separately from SEO route work, then split or reconcile overlapping files against current main and PR #134. No live visual/browser acceptance is established by this patch review.

### PR #134 — certificate sitemap alias correction (draft)

- The patch removes the pull_request trigger from .github/workflows/mghal-live-production-smoke.yml while retaining workflow_dispatch and push triggers.
- **Risk:** this disables automatic PR execution of the live-production smoke workflow for its watched paths, weakening regression coverage precisely where route/canonical behavior is changing.
- It also overlaps PR #115's certificate URL, metadata and sitemap changes.
- **Disposition:** do not merge as-is. Preserve PR smoke coverage; resolve canonical /credentials and legacy /certificates behavior with one tested SEO implementation.

### Cross-PR conclusion

- PRs #109 and #16 are overlapping generations of the Google identity feature with different runtime assumptions and base branches.
- PRs #115 and #134 overlap on certificate URL/sitemap/SEO behavior; #134 additionally removes a PR CI trigger.
- None of these PRs has been approved for integration by this review. Each remains subject to fresh exact-head checks and complete regression evidence.


## 8. Open PR inventory refresh — 2026-12-18

A fresh repository-wide open-pull-request query returned 29 open PRs. This is the current inventory at the snapshot; all remain unmerged unless a later live check proves otherwise.

| PR | Head | Base | Disposition |
|---:|---|---|---|
| 165 | `fix/phase0-portrait-matrix-assertion-2026-12-18` | main | Ready for review; no exact-head Actions run returned; Vercel build-rate-limit status |
| 164 | `docs/phase0-baseline-architecture-2026-12-18` | main | Draft; documentation only; no exact-head Actions run; Vercel build-rate-limit status |
| 163 | `docs/mghal-single-source-of-truth-2026-12-18` | main | Open, non-draft; canonical roadmap source; not merged |
| 134 | `fix/seo-canonical-sitemap-alias` | main | Draft; removes PR trigger from live-production smoke workflow; do not merge as-is |
| 115 | `fix/official-profile-portrait-all-surfaces` | main | Draft; portrait provenance and route/SEO overlap require separation and proof |
| 111 | `vercel/install-and-configure-vercel-w-g2dsx0` | main | Draft; broad legacy static-page rewrite plus Vercel Analytics dependency/integration; split and verify route/SEO/static-output parity before acceptance |
| 109 | `feat/google-backed-follow-header-cta` | main | Draft; consent reactivation, transactional merge, PostgreSQL compatibility and OAuth E2E gates open |
| 87 | `feat/phase-3-credentials-main` | main | Draft; credential phase contribution; must be reconciled with current credential source-of-truth and active Phase 0 data evidence |
| 85 | `feat/phase-2-compact-community` | main | Open; community/follow surface; depends on identity/consent API contract review |
| 83 | `feat/phase-1-mobile-shell-theme-back-v2` | main | Open; UI integration; route and accessibility regression proof required |
| 78 | `fix/phase1-postdeploy-accessibility-assets-2026-11-26` | main | Open; historical post-deploy fix; revalidate exact head against current main and assets |
| 72 | `feat/mghal-ui-ux-parallel-2026-11-22` | main | Draft; overlaps broader shell/navigation changes; isolate unique fixes before integration |
| 70 | `feat/public-pages-figma-alignment-2026-11-22` | main | Draft; design audit contribution; documentation/visual acceptance needed |
| 47 | `feat/mghal-knowledge-hub-2026-11-15` | `fix/english-project-routes-hreflang-2026-11-15` | Draft; non-main base; do not merge until retarget/rebase and full route review |
| 41 | `fix/privacy-catalog-and-project-routes-2026-11-14` | main | Open; legacy React route migration; verify privacy visibility and all route redirects before acceptance |
| 31 | `recovery/phase1-history-architecture-2026-11-10` | `fix/vercel-native-neon-api` | Draft; historical recovery documentation, not current mainline implementation |
| 26 | `audit/phase1-mghal-arfat-2026-11-08` | `feat/node-postgres-backend-2026-11-08` | Draft; historical audit against legacy base; preserve evidence, not a mainline merge candidate |
| 22 | `fix/mghal-official-light-brand-system-2026-11-07` | main | Draft; visual system contribution; verify against current official tokens before integration |
| 21 | `design/extra-reference-styling-2026-11-07` | main | Draft; historical styling contribution; compare against current design system and avoid broad legacy override |
| 16 | `feat/mghal-google-identity-linking-2026-11-07` | `feat/mghal-social-engagement-2026-11-07` | Draft; historical Worker implementation, not compatible by assumption with current Vercel/Neon runtime |
| 15 | `feat/mghal-social-engagement-2026-11-07` | `feat/mghal-ai-platform-free-tier-2026-11-06` | Draft; legacy stacked base; preserve for history, isolate any still-needed logic |
| 14 | `feat/mghal-ai-platform-free-tier-2026-11-06` | `fix/owner-bootstrap-proxy-2026-11-06` | Draft; legacy stacked base; not a mainline integration candidate without architecture review |
| 12 | `feat/mghal-credentials-projects-expansion-2026-11-05` | `feat/mghal-complete-platform-2026-11-01` | Draft; legacy stacked base; reconcile data and routes before extracting content |
| 11 | `fix/mghal-dual-deploy-hardening-2026-11-05` | `feat/mghal-complete-platform-2026-11-01` | Draft; legacy dual-deploy hardening; reconcile against Vercel-only deployment direction |
| 10 | `feat/mghal-visual-redesign-completion-2026-11-04` | `feat/mghal-complete-platform-2026-11-01` | Draft; historical design branch; no wholesale merge |
| 9 | `feat/mghal-visual-redesign-2026-11-03` | `feat/mghal-complete-platform-2026-11-01` | Draft; historical design branch; no wholesale merge |
| 8 | `feat/mghal-complete-platform-2026-11-01` | `fix/site-quality-audit-2026-10-31` | Open; historical platform build; do not merge without source and runtime reconciliation |
| 5 | `fix/site-quality-audit-2026-10-31` | main | Draft; historical audit contribution; extract only still-valid evidence/fixes |
| 4 | `feat/profile-media-and-credentials` | main | Draft; old profile-media/credential work; overlaps newer credential and portrait PRs |

The classifications above are risk dispositions, not approvals or merge instructions. The exact branch and PR head metadata must be refreshed immediately before any later integration.

## 9. Additional semantic patch review — feature and migration PRs (2026-12-18)

### PR #87 — credential archive and detail pages

- Adds a 26-record hard-coded credential data module, detail pages, story UI, sitemap generation and associated tests.
- It changes the SEO path registry so `/certificates` becomes canonical and `/credentials` redirects to it. This directly conflicts with the current approved canonical contract recorded in the mainline baseline: `/credentials` is canonical and `/certificates` is legacy.
- The patch also emits 54 localized archive/detail URLs and adds a sitemap generator. These URLs must be reconciled against the DB-backed credential catalogue and current route contract; a hard-coded catalogue cannot silently become the source of truth.
- **Disposition:** do not merge as-is. Preserve the UI work for extraction after canonical route and data ownership are resolved.

### PR #85 — compact community and reactions

- Adds page-level clap/like reactions through analytics event types, changes the public community UI and adds client route-change hydration behavior.
- The implementation stores reaction state in `analytics_events` rather than the dedicated `reactions` relation used by other generations of the API. This creates competing persistence contracts and makes deduplication/count semantics dependent on session-hash/event conventions.
- **Disposition:** do not merge until one canonical reaction storage contract is selected and existing event/reaction records are reconciled. Keep anonymous and named-follow consent rules explicit.

### PR #83 — mobile shell and navigation

- Adds history-aware back behavior, route-aware mobile controls and links to Projects and Credentials.
- **Disposition:** potentially extractable low-risk UI work, but only after route mapping and keyboard/screen-reader acceptance are tested against current localized routes. Do not merge the entire branch without exact-head CI.

### PR #41 — legacy static-to-React route migration

- Reworks a broad set of static public pages and tests into the React route tree, including the admin route, project pages, search, SEO and sitemap expectations.
- **Risk:** this is a broad architectural migration with route/privacy implications. Its test changes show the intended move from generated static catalogue data to `data/projects.ts` and React route handlers, but the current production route inventory and DB-backed content contracts must remain authoritative.
- **Disposition:** retain as historical migration evidence; do not merge as a bundle. Extract only route changes still absent from main after route-by-route verification.

### PR #15 — historical social engagement backend

- Implements anonymous guest follows, named-follow consent and reactions in the Cloudflare Worker runtime, with API calls to a legacy Worker origin and tests against the Worker adapter.
- The active application runtime is the Next.js Node API + PostgreSQL adapter; Worker implementation details are not portable by assumption. The API origin in the historical frontend code also differs from the current same-origin API routing contract.
- **Disposition:** preserve as historical behavior/specification. Do not deploy or merge the Worker code. Reimplement only required behavior in the current Node/PostgreSQL runtime with explicit tests.

### PR #14 — Workers AI provider foundation

- Adds a provider abstraction and Workers AI adapter but explicitly documents that it is not connected to production routes and requires a dedicated development Worker, separate D1 database, quotas and approval gates.
- This is a provider-specific exploratory module, not an active platform feature and not evidence of an operational AI endpoint.
- **Disposition:** preserve as isolated experimental source. Do not add Workers AI or D1 to production. Revisit only after a provider-neutral architecture and budget/security controls are approved.

### PR #111 — Vercel Analytics plus broad legacy static output changes

- Adds `@vercel/analytics/next` to the root layout, but the same PR changes a very large set of legacy static HTML pages and generated `public/` output, including metadata, canonical links, route links and bilingual content.
- The patch includes legacy route and content changes in a single integration unit, which makes regression attribution difficult and creates overlap with current Next.js route generation and SEO work.
- **Disposition:** split Analytics instrumentation from static-output/SEO changes. Accept the instrumentation only after package lock, consent/privacy expectations and production build checks pass; review static output separately against the current route generator. Do not merge as a bundle.

### Cross-cutting finding

Credential route ownership is contested across PRs #87, #115 and #134: #87 proposes `/certificates` as canonical, while the accepted baseline uses `/credentials` and treats `/certificates` as legacy. This is a release-blocking SEO contract conflict and must be resolved once in the route registry, redirects, metadata, sitemap, tests and internal links.

Reaction persistence is also split between the dedicated `reactions` table and `analytics_events` event rows in different PR generations (#85 and #109/#15). One canonical contract and a data-preserving reconciliation plan are required before enabling community features.

## 10. Additional review notes — design, accessibility and legacy platform PRs

### PR #78 — post-deploy accessibility and credential asset fixes

- Touches shared header/search, credential content, photos page, social styling and accessibility assertions.
- The credential diff removes several credential records from a locally embedded archive while the current database catalogue and other PRs carry a different source. This is a content-integrity risk unless the removed records are confirmed duplicates or invalid from issuer evidence.
- **Disposition:** retain for selective review. Verify each credential against the canonical DB and issuer source before accepting removals; re-run accessibility and bilingual route checks on the exact head.

### PR #72 — UI/UX parallel refinements

- Changes project-card semantics and touch targets, including converting project cards from clickable surfaces to article-like non-clickable cards.
- **Risk:** changing interaction semantics can remove expected navigation if the card action links are not retained in every locale and responsive state.
- **Disposition:** potentially extractable; require keyboard navigation, focus, touch-target and project deep-link acceptance before merge.

### PR #70 — Figma public-page alignment

- Adds project cover artwork for numerous catalogue entries and changes About and project archive presentation.
- Its own asset inventory correctly notes that asset names/source placement do not prove image rights or factual suitability. Several covers are labelled conceptual.
- **Disposition:** visual assets are not evidence of actual screenshots or shipped product states. Keep conceptual artwork clearly labelled; verify every project slug and ownership claim against the canonical project registry before any extraction.

### PR #47 — Knowledge Hub plan

- Documentation-only implementation plan, but its base is a non-main English-route branch.
- **Disposition:** preserve as planning history. Merge only after reconciling its intended public/private publication model with current content governance and the canonical roadmap.

### PR #26 — historical Phase 1 audit and Worker implementation

- Its base is the historical Node backend branch; the patch changes Worker production code, Node API server, workflow files and project page generation/tests.
- **Risk:** mixes a historical runtime migration with audit notes from a provider state that has since changed. It is not a safe isolated fix against current main.
- **Disposition:** retain audit evidence; no wholesale merge. Any Node/Neon implementation must be based on current architecture and verified deployment mapping.

### PRs #22 and #21 — legacy brand and reference styling

- Both modify many legacy static HTML pages and shared CSS rather than the current Next.js component system.
- PR #22 also carries older host and sitemap conventions in parts of its legacy content; PR #21 is mostly broad static styling.
- **Disposition:** preserve historical design references; do not merge the legacy static page bundles into the current route architecture.

### PR #12 — legacy full-platform expansion

- This is a 102-file historical platform bundle containing static HTML, Worker/D1 implementation, `wrangler.toml`, `render.yaml`, legacy API origins, content scripts, and generated project pages.
- It includes a D1 migration and deployment assumptions that conflict with the current Vercel + Neon direction and the explicit prohibition on recreating Cloudflare D1.
- **Disposition:** historical archive only. Do not merge, deploy, or replay any migration from this PR. Reuse content only after validation against the canonical database.

### PR #4 — legacy profile-media and credential HTML

- Updates four static HTML pages and historical host/credential metadata, with no current React route/data integration.
- **Disposition:** superseded by the current React/DB-backed content path; preserve as history, do not merge.

### PRs #8, #9, #10, #11 and #5 — historical platform/design lines

- These PRs are based on earlier platform/design branches rather than a coherent current-main integration line. The older platform chain includes static-site output and legacy deployment assumptions.
- **Disposition:** keep historical branches and evidence. Do not merge the chain wholesale; extract only discrete changes proven absent from main and compatible with current Vercel/Neon architecture.

### Overall integration rule

No open PR is approved for wholesale merge by this audit. Low-risk UI changes can be extracted later, but database, identity, credentials, route, sitemap, deployment and generated-output changes require exact-head CI and acceptance evidence first.

## 11. Final legacy-stack patch findings

### PRs #11, #10 and #9 — legacy visual redesign generations

- These are broad static HTML and generated-project-page design bundles (34–69 files each), based on the pre-Next.js platform line. They share legacy static pages, CSS layers, and old route conventions.
- Their visual direction can be retained as historical reference, but the generated HTML is not the current Next.js page implementation.
- **Disposition:** no wholesale merge. Extract only isolated design tokens or accessibility improvements after comparison with current components and the official design tokens.

### PR #8 — early complete-platform/Worker + D1 generation

- The 78-file patch includes static HTML pages, Worker admin and social scripts, D1 migration history, `wrangler.toml`, generated project catalog, credential synchronization from the public API, and legacy frontend API calls.
- This branch belongs to the Cloudflare Worker/D1 architecture generation and is not compatible with the current Vercel + Node + Neon target without a complete rewrite.
- **Disposition:** archive as historical feature evidence. Do not deploy or replay its migrations; preserve content only after validation against the current database and source documents.

### PR #5 — initial portfolio foundation

- The 98-file patch creates a static-site foundation with Worker/D1 files and public output generation. Its README claims 14 Cisco Networking Academy credentials, while later verified records and current baseline use a smaller evidence-backed count. That historical count is not accepted as current truth.
- Its engineering standards explicitly describe a static-hosting architecture and reject introducing React/Next.js or a database, which conflicts with the current approved application architecture.
- **Disposition:** historical origin only; do not merge the static architecture or unsupported credential count into main.

### PR #78 — content reconciliation caution

- The patch updates the current React credential archive and shared search/header behavior. It removes several embedded credential entries; no issuer-level evidence in the patch itself proves those entries are invalid.
- **Disposition:** require a row-by-row comparison with the canonical credential catalogue and issuer verification before accepting any deletion or replacement.

### Remaining integration risk summary

- The repository contains multiple historical architecture generations: static HTML + Worker/D1, Render dual deployment, Next.js + Node/Neon, and current Vercel + Neon intent. These must not be merged together simply because their features appear related.
- PR branches are preserved. The PR register classifies integration risk and records extraction requirements; it does not authorize deletion, retargeting, merging, or deployment.


## Current status correction — 2026-12-18 after PR #166

- Current main head observed: 05c61ffa03c70fd621fda14bfe410cd6f956010e.
- Latest open-PR search: 29 open PRs. The open inventory above includes PR #21 and PR #111; PR #166 is no longer open.
- Current branch refs: 177 total including main (176 non-main). The four post-baseline branches were separately compared with current main and recorded in the Phase 0 baseline report.
- PR #163 remains open and unmerged; its branch is 5 ahead / 2 behind current main and changes only the canonical roadmap file.
- PR #164 remains draft and unmerged; current head 2d2d893d90773ac3172a43ab405cbc064861ff34, 93 ahead / 2 behind, 18 documentation files. Its current CI run failed at the deferred duplicate portrait assertion.
- PR #165 remains open and unmerged; current head 63d855dd47470d8a26f559a970739dbffdc10451, 1 ahead / 2 behind, one test-only file. No GitHub Actions run is present for that exact head; its combined status reports only the Vercel build-rate-limit provider failure.
- PR #166 — feat(admin): prepare independent Cloudflare static admin host — **MERGED** at 2026-12-18 20:07:34Z. Merge commit: a4d2f473c10d1e1c9cd21a44b5e5e4efd01f71b1. Seven files changed. The follow-up documentation commit 05c61ffa03c70fd621fda14bfe410cd6f956010e records the deployed static Worker, exact-origin CORS configuration and READY Vercel redeployment. Cloudflare API confirms the Worker and ASSETS binding; browser-level login, read-only, CRUD, RBAC and write-path acceptance remain outstanding.
- The independent admin host merge does not authorize Production database writes or retirement of existing admin routes/services. No further infrastructure action is taken by this register update.

The earlier statements above that PR #166 was open/unmerged are historical snapshots and are superseded by this current status correction.


## 2026-12-18 latest PR/head refresh

- Main HEAD: 05c61ffa03c70fd621fda14bfe410cd6f956010e.
- PR #164: open, draft, base main; current head b9de24d02b105dc07c653db6d03877466840fc02. Branch comparison: 109 ahead / 2 behind, 19 changed files. It contains the Phase 0 evidence pack and the isolated test-harness assertion correction. Exact-head workflow lookup returned no Actions run at the time of refresh; no green baseline is claimed.
- PR #163: open, non-draft, unmerged; head e0b21eb8dbfbb079060fb737f9b8846618d5282a.
- PR #165: open, non-draft, unmerged; head 63d855dd47470d8a26f559a970739dbffdc10451. Its patch is duplicated in the Phase 0 evidence branch solely to make the baseline candidate's test harness correct; #165 itself remains unverified by CI and is not merged.
- PR #166 remains merged; merge commit a4d2f473c10d1e1c9cd21a44b5e5e4efd01f71b1.
