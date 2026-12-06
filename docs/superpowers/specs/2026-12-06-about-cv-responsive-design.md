# About and CV Responsive Polish — Design

## Intent
Improve the existing M.GH.AL About page on narrow mobile screens and refresh the existing Arabic/English CV pages so they are readable, consistent, and suitable for academic/professional sharing.

## Goals
- Give the About hero more usable width and a larger portrait on phones without causing horizontal overflow.
- Improve mobile typography, information hierarchy, facts, action buttons, and subtle scientific/editorial visual details.
- Add a clearly labeled CV entry point to the About hero.
- Refresh both existing CV documents with the current portrait, current supported counts, bilingual navigation, and a print-to-PDF action designed for A4 output.
- Keep content evidence-based and avoid unsupported experience, credentials breakdowns, or dates.

## Non-goals and safeguards
- No changes to route structure, canonical URLs, sitemap, structured-data routes, database, Neon, or backend.
- No changes to the homepage or unrelated sections.
- No production deployment or merge as part of this change; use a separate branch and Draft PR for preview/review.
- Use the existing portrait asset already used on About V2; do not generate or replace the person's face.

## Approaches
1. CSS-only mobile tweaks — lowest risk, but cannot add a clear CV action or correct the stale CV content.
2. Refresh About component/CSS and both existing CV documents — recommended; preserves existing routes and assets while addressing the full request.
3. Build a new React CV application and generate static PDF binaries — larger scope and unnecessary because the repo already has bilingual printable CV pages.

## Selected approach
Approach 2. Keep the current Next.js and static HTML architecture, preserve /resume.html and /en/resume.html, use the existing print-to-PDF flow with clearer UI, and ensure A4 print styles. All content changes must be grounded in current profile facts and existing documented records.
