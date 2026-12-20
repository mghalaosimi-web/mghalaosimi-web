# Public Experience Baseline Audit

**Audit date:** 2026-12-20  
**Baseline:** `main` at `b5fb2e752f2d272eef07dbdfe7569b8949f892aa`  
**Scope:** Read-only inspection of key public frontend files; this is not a full browser or runtime audit.

## Confirmed repository structure

- The application uses the Next.js App Router under `app/`; there is no `src/app/` tree.
- `app/layout.tsx` imports several global presentation layers: `globals.css`, `mghal-portfolio.css`, `certificates/certificate-ui.css`, `site-experience-v1.css`, and `ecosystem-redesign.css`.
- The global layout mounts `SiteHeader`, `SiteExperience`, and `MobileBottomNav`.
- The approved portrait path currently referenced in the root metadata is `/profile-gallery/mghal-official-portrait-2026.png`.
- The home page already composes project, credential, diary, editorial, ecosystem-organization, and institution sections.
- A shared public experience layer and a later ecosystem redesign layer both exist, so their overlapping selectors/tokens need a deliberate conflict audit before further global styling.
- Homepage styling is separately maintained in `app/home.css`.
- Certificate styling is a large dedicated stylesheet (`app/certificates/certificate-ui.css`); avoid layering another competing certificate design on top of it without consolidation.

## Confirmed route/navigation observations

- The shared header currently contains destinations beyond the ten primary routes, including `/posts`, `/organizations`, `/institutions`, and `/credentials`.
- `/certificates` is currently a locale-aware redirect to `/credentials`; therefore the canonical credential archive must be audited before changing route behavior.
- `/projects` has separate Arabic and English page components.
- `/diaries` currently declares `dynamic = "force-dynamic"` and calls `getDailyPosts`; this is a high-priority candidate for request/caching analysis, but must not be changed until its freshness, personalization, and API behavior are understood.
- Organizations and institutions already have separate components. Endlover classification must be checked against the underlying content/source records before editing its label or relationship.

## Confirmed build/test characteristics

- The root `build` script runs a long chain of project-specific audits and tests before `next build`, including admin-panel, education, ecosystem links, profile, organizations, accessibility, credentials, design, contact inbox, PWA, navigation, search, security headers, structured data, SEO, sitemap, image optimization, photos, skills, labs, research, certificate pages, diaries, publishing, API runtime, and About responsiveness.
- The root `lint` script delegates to `mghal-backend`.
- The root `typecheck` script runs `tsc --noEmit`.
- Do not run the entire build chain repeatedly during each small edit; preserve the agreed consolidated final test campaign.

## Initial engineering risks / opportunities

1. **Global style overlap:** multiple global CSS layers may create competing tokens, overrides, and route-specific drift. Build a token/component ownership map before consolidation.
2. **Navigation density:** the header contains many top-level destinations. Evaluate grouping, overflow strategy, and mobile discoverability while preserving useful canonical destinations and SEO.
3. **Route taxonomy:** public navigation exposes more than the ten primary pages. Preserve and classify approved supporting routes; do not silently remove posts, organizations, institutions, or credentials.
4. **Certificates canonical route:** treat `/credentials` as the currently implemented archive and `/certificates` as a compatibility redirect unless the route audit proves otherwise.
5. **Dynamic diary rendering:** investigate `force-dynamic`, API caching, and data freshness. Convert to cached/static behavior only if content visibility and publishing invalidation remain correct.
6. **Media delivery:** inspect actual asset sizes and PDF delivery before setting compression thresholds. Keep originals intact and serve optimized derivatives.
7. **Project visual consistency:** audit project data for project-specific logos/images and normalize the card contract without assigning incorrect generic imagery.
8. **Organization/institution semantics:** inspect Endlover and all affiliation records before reclassification; use only supported source facts.
9. **Performance/resource baseline:** measure browser payload, request count, API calls, database query count, image/PDF weight, Vercel usage, and Neon usage where access permits. No numeric baseline is asserted in this read-only audit.

## Immediate implementation sequence

1. Map CSS token and selector ownership across the global stylesheets and shared shell.
2. Audit header navigation at desktop/mobile and reduce cognitive load without removing approved destinations.
3. Define shared card/page primitives and normalize one representative route at a time.
4. Audit Home and About composition and remove duplicated/competing sections only when content remains represented.
5. Audit Projects card data/assets and unify visual structure.
6. Inspect credentials archive and document/image delivery.
7. Investigate diaries dynamic behavior and implement targeted cache/revalidation only after confirming API semantics.
8. Verify organizations/institutions source records, especially Endlover.
9. Complete remaining routes and shared service states.
10. Run the consolidated final acceptance campaign and only then prepare one production deployment.

## Limitations

This audit used repository file reads only. It does not establish that the live production site was visually inspected, that the pages were exercised in a browser, that the database was queried, that provider resource metrics were retrieved, or that any test passed. Those require the corresponding runtime/browser/provider access and must be recorded separately.
