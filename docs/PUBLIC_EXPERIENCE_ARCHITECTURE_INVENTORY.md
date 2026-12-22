# Public Experience Architecture Inventory

**Status:** Planning baseline  
**Branch:** `feat/public-experience-two-day-plan-2026-12-20`  
**Scope:** Public Next.js application only

## Confirmed application structure
- Next.js App Router is rooted in `app/`.
- Root layout mounts the shared header, site-experience layer, mobile bottom navigation, footer, structured data and Vercel Speed Insights.
- Global CSS layers loaded by `app/layout.tsx`: `globals.css`, `mghal-portfolio.css`, `certificates/certificate-ui.css`, `site-experience-v1.css`, and `ecosystem-redesign.css`.
- `public/assets/design-tokens.css` is linked from the document head; semantic aliases are owned by `mghal-portfolio.css`.
- The approved portrait referenced by metadata is `/profile-gallery/mghal-official-portrait-2026.png`.
- Root build executes numerous audit/test scripts before `next build`; lint delegates to `mghal-backend`; typecheck is `tsc --noEmit`.

## Known route and behavior facts
- `/certificates` is a compatibility redirect to `/credentials`.
- Projects has Arabic and English components.
- Diaries currently uses `force-dynamic` and `getDailyPosts`; caching changes require proof of freshness and publishing invalidation behavior.
- Header navigation includes supporting destinations beyond the principal routes; preserve them when restructuring navigation.
- The independent `mghal-admin` Cloudflare Worker is outside this application and scope.

## Required inspection before implementation
1. Enumerate every public route, route group, locale variant, redirect and dynamic segment from source.
2. Trace each page's server/client component boundaries and data dependencies.
3. Identify every database/API request, its call site, frequency, cache policy, timeout, fallback and error behavior.
4. Map image, font, PDF, icon and third-party assets with actual file sizes and usage.
5. Map shared shell and reusable components to their owning stylesheets.
6. Record current canonical URLs, metadata, structured data and sitemap inclusion.
7. Record current production deployment SHA and compare it with the inspected source branch.

## Non-claims
This inventory does not assert runtime performance, browser behavior, production resource usage, database query counts or test success. Those require the measurement campaign in the performance and acceptance documents.
