# M.GH.AL — Open Pull Request Disposition Register

**Snapshot:** 2026-12-18 before creation of PR #164.  
**Governing reference:** [Master Engineering Roadmap](../../M.GH.AL_MASTER_ENGINEERING_ROADMAP.md).  
**Rule:** No PR is merged, closed, retargeted or rebased by this register.

The baseline search returned 25 open PRs. PR #164 was created afterward to hold Phase 0 evidence and is therefore tracked separately at the end.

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

## Current documentation PR

- [PR #164](https://github.com/mghalaosimi-web/mghalaosimi-web/pull/164) — Phase 0 supporting evidence, architecture and schema docs.
- It is a Draft PR, documentation-only, based on current `main`.
- It does not change the canonical roadmap PR #163.
- It must not be merged without review.

## Disposition vocabulary

- KEEP AS CANONICAL REFERENCE
- REUSE AFTER REBASE AND REVIEW
- EXTRACT UNIQUE CHANGE
- SUPERSEDED
- BLOCKED BY DEPENDENCY
- REQUIRES OWNER DECISION

The initial dispositions above are provisional until patch-level comparison and CI/dependency review are complete.