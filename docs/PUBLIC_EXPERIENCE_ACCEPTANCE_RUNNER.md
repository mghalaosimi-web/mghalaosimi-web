# Consolidated Public Experience acceptance

Run npm run accept:public-experience.

The runner executes the final engineering gates in order:

1. npm run lint
2. npm run typecheck
3. npm run build (the repository's static, unit, API and source regression chain followed by the Next.js production build)

It continues to the next independent gate after a failure, records each exit code and duration, and writes:

- artifacts/public-experience-acceptance/summary.json
- artifacts/public-experience-acceptance/summary.md
- one full log per command

CI must upload the acceptance folder and fail if any command fails. Candidate-build browser accessibility/performance captures and manual review remain separate gates; the CI workflow runs automated browser captures against the same candidate production build. This runner does not claim to replace manual review.
