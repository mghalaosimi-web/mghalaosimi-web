# Public shell ownership contract

**Scope:** Next.js public experience only. This document describes the observed ownership boundaries in the current source; it does not authorize changing admin products or backend authorization.

## Ownership map

| Concern | Owner | Contract |
|---|---|---|
| Document metadata, locale direction, global providers/markup, structured data, global CSS import order, footer and shell composition | `app/layout.tsx` | Server component. Reads the locale cookie. Must not absorb page-specific data fetching or interactive state. |
| Nine direct top destinations, route-active state, search mount, theme preference, language switch and top-level touch navigation | `app/components/SiteHeader.tsx` | Client component. All nine top destinations are visible direct links; no More dropdown or hidden group. Nested detail routes do not participate in swipe navigation. |
| Route-change event, delayed legacy engagement scripts, service-worker registration and reading progress | `app/components/SiteExperience.tsx` | Client component. Optional scripts remain delayed and failures must not block navigation or content. Effects must clean up listeners, timers and observers. |
| Five-item compact mobile navigation | `app/components/MobileBottomNav.tsx` | Client component. Must retain the five requested destinations, accessible nav label, current-page state and 44px minimum target contract. |
| Route content and route-specific metadata | Individual App Router pages and their page components | Own their data dependencies and page-specific interaction; do not duplicate the global shell. |

## Required invariants

1. The root layout remains server-rendered and reads locale before emitting `lang` and `dir`.
2. The global shell is mounted once; route pages must not render duplicate global header/footer/navigation.
3. The skip link target remains available on every public route.
4. The top navigation contains exactly nine direct destinations in the approved order; the bottom navigation contains exactly five direct destinations in the approved order.
5. No More button, dropdown, hidden group, or visitor-account placeholder is rendered in either navigation.
6. Touch navigation must ignore nested detail pages, controls, dialogs, horizontal scrollers and edge gestures.
7. Optional engagement scripts and service-worker failures must not prevent core page content from rendering.
8. Theme bootstrap changes require browser evidence for first-paint flash and hydration; do not move theme state into the server layout without that evidence.
9. CSS import order is controlled separately by `docs/PUBLIC_CSS_CASCADE_INVENTORY.md`.

## Verification

Run `npm run test:public-shell-contract`, `npm run test:navigation`, and `npm run test:public-route-inventory`, plus the accessibility and responsive browser acceptance suites. Static checks prove only source contracts; keyboard, screen-reader, physical touch-device, hydration and visual behavior still require browser/device evidence.
