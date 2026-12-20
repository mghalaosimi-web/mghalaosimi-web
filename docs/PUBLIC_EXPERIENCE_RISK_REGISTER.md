# Public Experience Risk Register

**Status:** Living planning register

| ID | Risk | Impact | Mitigation / evidence required | Owner gate |
|---|---|---|---|---|
| R-01 | Global CSS cascade conflicts | Visual regressions across routes | Selector ownership map; route screenshots before/after | Design review |
| R-02 | Over-consolidation removes route-specific meaning | Content/UX regression | Shared primitives, not forced identical layouts | Route acceptance |
| R-03 | Cache changes hide newly published content | Stale diaries/posts | Trace freshness and invalidation before cache changes | Data-path review |
| R-04 | Dynamic server rendering adds latency | Slow navigation / resource cost | Measure route TTFB, API and DB calls | Performance gate |
| R-05 | Image/PDF payloads are excessive | Slow mobile experience | Inventory bytes, optimize derivatives, preserve originals | Asset audit |
| R-06 | Locale/theme combinations diverge | Broken RTL/LTR or unreadable theme | Full locale/theme viewport matrix | Visual acceptance |
| R-07 | Navigation grouping hides important destinations | Discoverability loss | Test mobile and desktop paths, active states and keyboard | UX acceptance |
| R-08 | Incorrect entity classification or project claims | Public credibility damage | Verify against source records and owner-approved facts | Content review |
| R-09 | Automated tests miss browser defects | Production-visible bugs | Real browser journeys, console/network inspection | QA gate |
| R-10 | CI does not run on feature branch | Unverified release | Correct workflow trigger in a separately approved implementation task | CI gate |
| R-11 | Third-party scripts affect privacy/performance | Latency or policy risk | Inventory, justify and measure external scripts | Security/performance |
| R-12 | Unplanned production or data changes | Irreversible impact | Feature branch, review, backup/rollback and single release gate | Release owner |

## Severity handling
Blocker and Critical risks must be resolved before release. Major risks require a documented fix or explicit owner-approved exception. Every risk update must include evidence and date.
