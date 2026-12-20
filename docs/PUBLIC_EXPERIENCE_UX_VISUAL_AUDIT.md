# Public Experience UX and Visual Audit

**Status:** Required browser-based audit specification

## Audit objective
Evaluate whether the live experience is clear, coherent, visually polished, trustworthy and easy to navigate. Inspect the rendered website, not only JSX/CSS source.

## Visual review dimensions
1. Brand consistency: approved palette, typography, icon style, surfaces, borders, radii and elevation.
2. Hierarchy: page title, intro, primary action, section sequence and scanability.
3. Layout: content width, grid alignment, spacing rhythm, density and whitespace.
4. Navigation: discoverability, active state, menu depth, mobile access and route continuity.
5. Component consistency: cards, buttons, inputs, tabs, badges, dialogs, pagination and notices.
6. Content quality: concise headings, readable Arabic/English copy, no duplication or unsupported claims.
7. Media quality: correct image per content item, crop, ratio, sharpness, loading and accessibility text.
8. Interaction feedback: hover, focus, active, disabled, loading, success and error states.
9. Responsive behavior: no clipping, horizontal overflow, tiny tap targets or awkward wrapping.
10. Theme and direction: dark/light and RTL/LTR parity.

## Required capture matrix
Capture screenshots for each representative route at 375px and 1440px minimum, in both themes and both locales where available. Add 320px, 768px and 1024px captures when a defect or breakpoint transition requires them. Record exact URL and viewport in every capture.

## Defect record
Each finding must include:
- Unique ID and severity (Blocker / Critical / Major / Minor / Cosmetic).
- Exact route, viewport, locale and theme.
- Screenshot or short recording.
- Steps to reproduce.
- Expected behavior versus actual behavior.
- User impact and frequency.
- Root-cause hypothesis clearly separated from confirmed cause.
- Recommended correction and affected component/file.
- Regression checks required.

## Review standard
Do not label subjective taste as a functional defect. Explain the usability or brand-system reason behind each visual recommendation. Do not redesign working patterns without evidence that the change improves clarity or consistency.
