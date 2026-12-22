# M.GH.AL Public Experience — Decision Log

**Date opened:** 2026-12-21  
**Convention:** Decisions are proposals until the owner-approved status is explicitly recorded. Do not silently convert a proposal into an implementation constraint.

| ID | Date | Decision / topic | Rationale and evidence | Alternatives considered | Impact | Status / approver |
|---|---|---|---|---|---|---|
| ADR-PE-001 | 2026-12-21 | Keep public experience work isolated from `mghal-admin` | Explicit scope boundary; separate Cloudflare Worker admin app | Merge admin UI into Next app | Prevents hosting/auth/data coupling | Accepted — project instruction |
| ADR-PE-002 | 2026-12-21 | Preserve existing Neon and API/data contracts | Explicit no-new-DB/no-migration scope | Create new DB or alter schema | UI tasks remain presentation/API-consumer work | Accepted — project instruction |
| ADR-PE-003 | 2026-12-21 | Treat `public/assets/design-tokens.css` as brand primitive owner | Existing design ownership map | Define competing tokens in every global stylesheet | Single source for brand primitives | Existing documented contract; reaffirmed |
| ADR-PE-004 | 2026-12-21 | Treat `app/mghal-portfolio.css` as semantic token mapping and `ecosystem-redesign.css` as compatibility aliases | Existing ownership map and PR changes | Independent `--ux-*` palette | Avoids competing token systems | Existing documented contract; reaffirmed |
| ADR-PE-005 | 2026-12-21 | Do not delete global CSS or legacy assets during planning | 840 repository paths and coexisting public legacy asset tree; consumer graph not fully traced | Bulk cleanup | Prevents hidden route/resource breakage | Accepted — scope/safety rule |
| ADR-PE-006 | 2026-12-21 | Keep `/credentials` as archive candidate and `/certificates` as compatibility redirect pending route verification | Existing baseline audit says certificates redirects to credentials | Duplicate archive or route removal | Preserve inbound links and canonical identity | Provisional; verify redirect + SEO before change |
| ADR-PE-007 | 2026-12-21 | Keep Diaries and Posts dynamic until freshness/invalidation is proven | Both route entrypoints declare `force-dynamic` and call API runtime methods | Static/ISR conversion now | Avoid stale/unintended publication exposure | Accepted as safe interim; revisit after endpoint audit |
| ADR-PE-008 | 2026-12-21 | Use Server Components by default; client components only for interaction | Current architecture already separates server pages and client explorers | Broad client-side rendering | Limits client JS and preserves server data boundaries | Proposed target; confirm during design |
| ADR-PE-009 | 2026-12-21 | Use page-family templates, not one universal page template | Routes have materially different purposes | One generic page layout | Consistency without monotony | Proposed target; owner design approval |
| ADR-PE-010 | 2026-12-21 | Preserve official real portrait and original media | User's explicit content/identity constraint | Generated portrait, avatar or placeholder | Prevents identity/content damage | Accepted — project instruction |
| ADR-PE-011 | 2026-12-21 | WCAG 2.2 AA is the target baseline | Explicit project requirement | Basic visual-only accessibility | Makes accessibility testable | Accepted target; not a compliance claim |
| ADR-PE-012 | 2026-12-21 | No production deployment until final gate | Explicit release rule | Incremental production deployment | One controlled release after full acceptance | Accepted — project instruction |
| ADR-PE-013 | 2026-12-21 | Do not reclassify Endlover without primary evidence | Current source classification not confirmed in static inspection | Infer from current directory position | Prevents inaccurate affiliation taxonomy | Open; blocks PE-018 |
| ADR-PE-014 | 2026-12-21 | No cache TTL or revalidation interval set during planning | Data freshness and publish invalidation are not yet traced | Set global TTL by guess | Prevents stale/private cache defects | Open; depends on PE-030/031 |
| ADR-PE-015 | 2026-12-21 | Keep existing route and locale behavior until canonical matrix is verified | Cookie locale and explicit `/en/*` paths coexist | Route restructuring now | Avoids canonical and inbound-link regression | Open; PE-001/023 |
| ADR-PE-016 | 2026-12-21 | Do not add font or UI dependencies before inventory | Existing font assets/dependencies not fully measured | Add new font/UI package | Avoids unnecessary weight and style drift | Open; design phase |

## Final planning decisions — 2026-12-21

| ID | Decision | Rationale | Status |
|---|---|---|---|
| ADR-PE-017 | Retain the existing declared font stack; no new font dependency until font-file, coverage, licensing and transfer audit | Avoid unneeded downloads and glyph/weight regressions | Accepted planning target |
| ADR-PE-018 | Adopt the numeric type, spacing, radius, content-width and breakpoint target scales in the Final Master Plan | Current styles contain multiple local scales; a measurable target is required before consolidation | Accepted planning target; browser validation required |
| ADR-PE-019 | Keep six direct navigation links and group seven supporting destinations under More; preserve all destinations | Balances discoverability with current route breadth; no route removal | Accepted planning target; keyboard/mobile retest required |
| ADR-PE-020 | Until primary-source evidence exists, classify Endlover neutrally as “Organization” and omit legal/institutional/ownership claims | Avoids unsupported institutional status while preserving content discoverability | Accepted safe fallback; PE-018 remains blocked for specific classification |
| ADR-PE-021 | Use existing `/credentials` as the archive candidate and preserve `/certificates` compatibility behavior until runtime canonical/redirect checks pass | Prevents duplicate archives and broken inbound links | Provisional until PE-001/015/023 verification |
| ADR-PE-022 | No global cache TTL or revalidation interval is selected during planning | Data lifecycle, locale, privacy and invalidation differ by endpoint | Deferred to PE-030/031/037 evidence |
| ADR-PE-023 | Quality CI is not considered green while run 50685660233 fails; Projects Center run 50685660111 does not override it | Same-HEAD workflow evidence shows a failed required acceptance job | Accepted evidence rule |
| ADR-PE-024 | The About nav-bounds assertion is a test-harness defect because it measures hidden More anchors while closed; visible clipping remains unproven | Script and CSS source confirm hidden disclosure behavior | Source-confirmed diagnosis; PE-041 retest required |
| ADR-PE-025 | Planning closure requires evidence gaps and owner gate to be explicitly closed or accepted; documentation alone is insufficient | Phase-gate governance | Accepted |
