# Contributing to M.GH.AL

This repository is the source for the M.GH.AL public identity platform and its supporting API. Changes must preserve existing public routes, data integrity, privacy boundaries, and the approved product identity.

## Runtime and package managers

- Use **Node.js 22**. The CI workflow currently runs Node.js 22, and the Node API package declares `node >=22`.
- Use npm with the committed lockfiles.
- Do not use `npm install` to refresh dependencies unless dependency changes are intentional and reviewed.
- Install the root and backend workspaces separately:

```bash
nvm use
npm ci
npm --prefix mghal-backend ci
```

## Local development

Start the Next.js application:

```bash
npm run dev
```

The application may require environment variables for database-backed or authenticated features. Obtain values only through the approved private environment-management process. Never commit secrets or copy production credentials into local fixtures.

## Change workflow

1. Start from an up-to-date `main` branch.
2. Create a short-lived branch using one of these prefixes:
   - `feat/` — user-visible capability.
   - `fix/` — defect correction.
   - `security/` — security hardening.
   - `test/` — test-only change.
   - `docs/` — documentation/governance.
   - `chore/` — tooling and maintenance.
3. Keep each pull request scoped to one coherent change.
4. Link the relevant roadmap phase/task and explain dependencies.
5. Preserve unrelated and historical work. Never force-push shared branches or delete a branch before its unique changes are reconciled.
6. Do not merge or deploy solely because a build succeeds.

## Verification policy

The comprehensive Phase 0 baseline is a one-time evidence capture. Do not rerun the entire baseline merely because another phase begins.

For each change:
- Run focused tests for changed behavior.
- Run tests for directly affected contracts and dependent modules.
- Run critical journey smoke tests when the changed area can affect those journeys.
- Run security, accessibility, SEO, performance, migration, or recovery checks when the change touches those risk areas.
- Record command, commit SHA, environment, result, and artifacts in the engineering evidence ledger.

The final integrated acceptance suite is run against the final release candidate before release approval. Known defects in the touched area must be fixed or explicitly recorded; this policy is not permission to ignore known failures.

## Data and deployment safety

- Production and staging databases are separate. Use read-only inspection unless a specific write/migration has been explicitly approved.
- Never run `prisma db push`.
- Do not recreate Cloudflare D1.
- Do not expose environment values, tokens, private records, or personal contact details in code, logs, screenshots, or pull requests.
- Database migrations must be additive by default, reviewed, checksummed, and separately approval-gated.
- A pull request does not authorize merge, production deployment, secret rotation, infrastructure changes, or destructive operations.

## Pull request quality

Every pull request must describe:
- Goal, scope, and non-goals.
- Roadmap phase and task IDs.
- Base/head branch and affected modules.
- Data, migration, security, and privacy impact.
- Tests actually executed and exact results.
- Screenshots for UI changes at relevant viewports/locales/themes.
- Known limitations and rollback considerations.
- Whether any production action is requested.

Do not claim a test, review, deployment, or migration succeeded unless the corresponding evidence exists.
