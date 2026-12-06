# Implementation Plan — About and CV Responsive Polish

1. Add a focused regression test that checks the existing About component exposes a CV link, both CV pages use the current portrait and current verified credential/project counts, and the CV print controls remain available.
2. Run the new test and confirm it fails for the expected stale content/missing About CV action.
3. Update About V2 actions with an accessible CV link for Arabic and English; keep the existing contact-card, share, and GitHub actions.
4. Append isolated responsive About styles: larger portrait, balanced hero width, readable type, two-column facts, stable action layout, refined decorative grid/section accents, and no horizontal overflow at 320–430px.
5. Refresh Arabic and English CV content and navigation, replace the obsolete portrait path with the current About portrait, update only supported facts (26 credentials and 19 projects), and remove the obsolete credential breakdown.
6. Refactor the CV theme to the M.GH.AL navy/blue/gold academic visual system; tune screen/mobile and A4 print styles, including print-only controls and photo handling.
7. Run the new regression test, existing SEO/sitemap/accessibility/resume-related checks, lint, typecheck, and production build. Verify route and sitemap files remain unchanged.
8. Open a Draft PR against main, inspect the diff and preview deployment, and report the exact preview URL and checks. Do not merge or deploy production without a separate explicit instruction.
