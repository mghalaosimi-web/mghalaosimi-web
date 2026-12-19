# MGH-P7-CV-001 — Bilingual CV baseline alignment

- Phase: 7 — Core Identity & CV Modules
- Status: implementation branch; awaiting automated CI and review.
- Scope: align the Arabic and English printable CVs with the current repository baseline.
- Changes:
  - Replace the stale 26-credential summary with 33 credential records, matching the latest documented baseline (2026-12-17).
  - Remove the legacy Render platform from both public CV technology lists.
  - Extend the focused About/CV regression script to assert the synchronized count and exclusion.
- Data impact: no database writes, migrations, or external account changes.
- Deployment: not performed.
- Acceptance: GitHub CI must pass on the final PR head; production appearance remains unverified until a later authorized deployment.
