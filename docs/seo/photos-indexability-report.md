# Photo gallery crawlability and image SEO audit

- Audit date: 2026-12-16
- Production URL: https://mghalaosimi-web.vercel.app/photos
- Repository baseline: 84050e26ecc9ca573a8e2c01662ac210307cd98a

## Verified production baseline

- `/photos` returns HTTP 200 and is allowed by the live `robots.txt`.
- The live document exposes a self-referencing canonical URL and reciprocal `ar`, `en`, and `x-default` alternates.
- The page has an H1, descriptive image alt text, an `ImageGallery` JSON-LD graph with nine `ImageObject` entries, and nine curated source image URLs in the image sitemap for each locale route.
- The 100-URL sitemap is unique, contains both `/photos` and `/en/photos`, and has matching root and public copies. No `.html` URLs or redirect-only `/certificates` entry are present.
- The production gallery initially server-renders only the six personal photographs. The three identity/design images are withheld from the initial HTML until a visitor changes the client-side tab, even though they are in JSON-LD and the image sitemap. This creates a mismatch between advertised image inventory and the crawlable gallery content.

## Changes in this PR

1. Make the initial gallery state show all nine curated items, preserving the personal and identity filters as optional tabs. This puts all image cards and their descriptive alt/caption text in the initial server-rendered HTML.
2. Use the currently approved official portrait for the page's Open Graph and Twitter image metadata, matching the site's primary identity image.
3. Refresh `lastmod` for both localized photo gallery routes to `2026-12-16`, because their rendered content and social metadata change in this commit.
4. Keep `sitemap.xml` and `public/sitemap.xml` byte-for-byte synchronized.
5. Extend the existing photo gallery regression test to protect the all-images initial state and the social image asset.

## Unchanged and intentionally preserved

- No gallery assets were removed or renamed. All nine image files remain checked against the local public asset directory by the existing test.
- No new URLs or synthetic text pages were introduced.
- The current canonical, language alternates, robots policy, and JSON-LD image inventory remain intact.
- No Google Search Console settings were changed and no indexing or sitemap submission request was made.

## Validation

- The live page was fetched on 2026-12-16 and its HTTP status, canonical, alternates, robots directive, JSON-LD, and server-rendered content were inspected.
- Automated repository test: `npm run test:photos` (included in the production build pipeline); CI must report the result on this PR.
- Production deployment and post-deploy smoke checks are intentionally deferred until CI and the protected merge/deploy process succeed.

## Limitation

A discovered-not-indexed classification is ultimately a Google selection/crawl decision. These changes remove the concrete server-rendering gap found in the gallery, but cannot guarantee indexing or establish that Google has recrawled the URL.
