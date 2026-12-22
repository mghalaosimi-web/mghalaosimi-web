# Public Experience Accessibility Audit

**Status:** Required acceptance specification

## Standards
Target WCAG 2.2 AA and use automated tools as a supplement to manual testing. Confirm applicable requirements against the current standard when execution begins.

## Automated checks
Run the existing accessibility scripts and browser-based axe checks on representative routes. Record tool versions, route coverage, violations, impact and evidence. Automated zero-violation results do not prove full accessibility.

## Manual checks
- Complete navigation and primary flows using keyboard only.
- Verify logical focus order, visible focus, skip link and focus restoration after dialogs/menus.
- Confirm semantic landmarks, headings, labels, button names and link purpose.
- Test screen-reader announcements for navigation, tabs, validation and asynchronous feedback.
- Check contrast in both themes, including muted text, borders, focus indicators and disabled states.
- Verify touch target size and spacing on mobile.
- Respect `prefers-reduced-motion`; ensure animation is not required to understand content.
- Check zoom/reflow at 200% and narrow viewport behavior.
- Provide useful alt text for informative images and empty alt for decorative images.
- Ensure forms identify errors in text and associate them with their fields.

## Acceptance
Every critical user journey must be operable without a pointer. No known blocker or critical accessibility issue may remain at release. Document accepted limitations explicitly; do not suppress findings merely to produce a clean automated report.
