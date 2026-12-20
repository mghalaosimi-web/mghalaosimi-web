# M.GH.AL Public Experience — Risk Register

**Date:** 2026-12-21  
**Status:** Living register; no risk is closed by documentation alone. Project owner accepts residual material risks.

| ID | Risk | Probability | Impact | Severity | Mitigation / evidence required | Owner gate |
|---|---|---|---|---|---|---|
| R-01 | Global CSS cascade conflicts cause visual regressions across routes | High | High | Critical | Selector/import ownership map; migrate one layer at a time; screenshots and rollback | Design review |
| R-02 | Over-consolidation removes route-specific meaning | Medium | High | High | Shared primitives and page-family templates; route acceptance | UX acceptance |
| R-03 | Legacy HTML/CSS/JS has hidden route or external consumers | Medium | High | High | Reference graph, sitemap and inbound-link review; preserve compatibility until proven unused | Before deprecation |
| R-04 | Cache changes hide newly published content or leak private responses | Medium | Critical | Critical | Endpoint data classification, auth, cache headers, freshness SLA and invalidation tests | Data-path review |
| R-05 | Dynamic server rendering adds latency or repeated API/DB calls | Medium | High | High | Measure route TTFB, API/DB call counts, payloads and waterfall | Performance gate |
| R-06 | Images/PDF payloads are excessive or derivatives degrade originals | Medium | High | High | Byte/dimension inventory, immutable originals, quality review and lazy viewer | Asset audit |
| R-07 | Locale/theme combinations diverge or produce unreadable RTL/LTR | Medium | High | High | Full locale/theme/viewport matrix and bidi testing | Visual acceptance |
| R-08 | Navigation grouping hides important destinations | Medium | High | High | Route inventory; desktop/mobile discoverability, active state and keyboard tests | UX acceptance |
| R-09 | Incorrect entity classification, affiliation or project claims damage public credibility | Medium | High | High | Verify primary source records and owner-approved facts; no assumptions | Content review |
| R-10 | Credential duplicate or incorrect issuer/verification data is exposed | Medium | High | High | Reconcile source files, issuer and verification identifiers before display | Credentials review |
| R-11 | Automated tests miss browser defects | Medium | High | High | Real browser journeys, screenshots, console/network inspection and assistive technology | QA gate |
| R-12 | CI does not run on the feature branch | Medium | High | High | Inspect workflow filters; run final checks manually if CI coverage is absent | CI gate |
| R-13 | Third-party scripts affect privacy/performance | Medium | Medium | Medium | Inventory scripts, purpose, consent/retention expectations and measured cost | Security/performance |
| R-14 | Theme bootstrap introduces flash or hydration mismatch | Medium | Medium | Medium | Compare cookie/localStorage strategies under throttled browser conditions | Theme gate |
| R-15 | API catch-all change affects admin or exposes internal data | Low | Critical | High | Keep admin excluded; no API contract/auth/schema change without separate approval | Scope gate |
| R-16 | Unsupported content claims enter during redesign | Medium | High | High | Evidence ledger, source links and owner review for every factual claim | Content gate |
| R-17 | Performance targets are reported as current measurements | Medium | Medium | Medium | Separate target from baseline; preserve raw measurements and test conditions | Performance report |
| R-18 | Production deployment occurs before final acceptance | Low | Critical | High | Keep PR unmerged/not-ready; owner release approval and one controlled deployment | Release gate |
| R-19 | Asset cleanup breaks external links or overwrites source material | Medium | High | High | No deletion; immutable originals, reference scan, derivative map and checksums | Media gate |
| R-20 | Scope expands into database, admin, auth or paid infrastructure work | Medium | High | High | Enforce exclusions; separate approved change request for out-of-scope work | Scope review |

## Severity handling

- **Critical:** block dependent work/release until mitigation evidence exists or owner explicitly accepts the residual risk.
- **High:** require documented mitigation, rollback/preservation strategy and verification.
- **Medium:** track and address according to priority; do not ignore if it affects a primary journey.
- A low-probability/high-impact event remains material and needs mitigation.
- Every update must include date, evidence and changed owner gate.
