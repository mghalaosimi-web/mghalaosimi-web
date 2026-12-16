# M.GH.AL performance review — 2026-12-17

## Scope and repository baseline

- Repository: `mghalaosimi-web/mghalaosimi-web`
- Shared working branch: `feature/mghal-audit-implementation-2026-12-17`
- Default branch at review: `main`
- Main commit observed: `ba0f95d310a336a9896acd953e1e934c7a9aded4`
- The shared branch was ahead of main and not behind it when checked. Work from the UX and data streams was already present; this stream limited its code change to `app/page.tsx`.

## Implemented change

The homepage previously awaited the locale cookie and then awaited the optional diary query sequentially. These two reads are independent. The homepage now resolves them through `Promise.all([cookies(), getDailyPosts(50)])`, avoiding additive wait time between the two operations.

Commit: `d9e05fcb13b5e3f2ea9754dd0c67d52fd0802d9a`.

This is a low-risk latency improvement, not a claim that the homepage is statically rendered or that database latency has been eliminated. The page still reads request cookies and awaits diary data before returning the homepage tree.

## Findings from source inspection

- The Arabic homepage hero portrait already uses Next.js `Image` with `priority`, `fill`, and responsive `sizes`. The existing image optimization regression test checks this contract.
- `scripts/test-image-optimization.mjs` also verifies local images remain on the Next.js optimizer and the photos gallery supplies responsive `sizes`.
- `next.config.ts` does not globally disable image optimization.
- `app/layout.tsx` imports several global stylesheets and two additional stylesheet links in the document head. This may contribute to render-blocking CSS, but splitting/removing them without a CSS dependency audit risks visual regressions across the many routes.
- The homepage still awaits the diary query before rendering. A larger follow-up should isolate the diary region behind a streaming/Suspense boundary or provide a carefully bounded cache/fallback, after checking freshness requirements and error behavior.
- No speculative image preload, font preload, cache header, CSP, or animation changes were made. The inspected code did not provide enough evidence to safely alter those behaviors in this narrow stream.

## Performance evidence and limitations

The previously supplied external audit reported a homepage Lighthouse snapshot of mobile Performance 51, FCP 1.4 s, LCP 14.1 s, TBT 883 ms, CLS 0; desktop Performance 61, FCP 0.359 s, LCP 2.447 s, TBT 88.5 ms, CLS 1.0. These are historical supplied measurements, not measurements produced by this code change. They must be rerun against the same deployed build and Lighthouse settings before/after comparison. TBT is a lab metric and is not INP.

No Lighthouse run, browser viewport run at 375px/1440px, `npm run lint`, `npm run typecheck`, project test suite, or production build was executed in this run. GitHub Actions returned no push workflow runs for this commit at verification time. Therefore no test or visual regression pass is claimed.

## Recommended next validation

1. Run `npm run typecheck`, `npm run lint`, `npm run test:image-optimization`, then `npm run build` in a Node environment with dependencies installed.
2. Capture Lighthouse mobile and desktop traces on the same deployment/configuration, inspect the actual LCP element and request waterfall.
3. Test 375px and 1440px in Arabic/English and light/dark themes.
4. Profile CSS coverage before splitting global CSS; profile JavaScript and animation cost before removing client code.
5. Consider streaming the diary section separately from the hero, preserving a useful no-database fallback and current diary freshness semantics.
6. Review cache headers and CSP in a staging deployment before changing response behavior.

No changes were made to `main`, no production deployment was triggered, and no database migrations were added.
