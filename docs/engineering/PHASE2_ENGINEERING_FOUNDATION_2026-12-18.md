# M.GH.AL — Phase 2 Engineering Foundation

- Date: 2026-12-18
- Roadmap: `M.GH.AL_MASTER_ENGINEERING_ROADMAP.md`
- Phase: 2 — Repository Governance & Engineering Foundation
- Status: **IN PROGRESS — initial governance artifacts prepared; implementation and acceptance remain open**
- Branch: `docs/phase2-engineering-foundation-2026-12-18`

## 1. Objective

Make the existing repository safe to evolve without destabilizing current functionality. This phase establishes repeatable contribution rules, CI expectations, environment consistency, dependency review, incremental maintainability improvements, isolated test fixtures, and local/preview documentation.

This is not a rewrite. Existing behavior and historical work must be preserved unless a scoped change proves that removal or replacement is safe.

## 2. Read-only repository findings

The following findings were read from the current `main` branch during this phase's initial inspection:

| Area | Observed state | Consequence |
|---|---|---|
| Runtime in CI | GitHub Actions uses Node.js 22 | Keep local and CI runtime aligned |
| Node API runtime | `mghal-backend/node/package.json` declares `node >=22` | Node 22 is the minimum supported major for that package |
| Root runtime declaration | No root `engines` field was present in `package.json` | Add a repository-level runtime pin/documentation |
| Runtime version file | No root `.nvmrc` was present | Added `.nvmrc` with Node 22 |
| TypeScript | Root `tsconfig.json` already has `strict: true` | Do not toggle strict mode; audit remaining compiler options and coverage incrementally |
| Package layout | Root and `mghal-backend` have separate npm package manifests and lockfile-based install steps | Preserve separate install boundaries until dependency ownership is reviewed |
| Root lint | `npm run lint` delegates to backend ESLint and its frontend config | Document the actual command; do not assume a root ESLint configuration exists |
| Build command | Root `npm run build` chains many audits/tests before `next build` | Avoid treating every local build as a focused test; separate test selection from release acceptance in a later scoped CI change |
| CI workflow | `.github/workflows/mghal-next-quality.yml` uses Node 22 and runs a broad sequence on configured PR/push branches | Review path-aware selection and branch-trigger policy before changing it |
| CI permissions | Workflow declares `contents: read` | Preserve least-privilege workflow permissions |
| Code ownership | No root or `.github/CODEOWNERS` file was found | Ownership policy is not yet machine-enforced |
| PR template | No `.github/pull_request_template.md` was found | Added an evidence-oriented PR template |
| Contribution guide | No root `CONTRIBUTING.md` was found | Added local setup and contribution rules |
| Environment example | `.gitignore` allows `.env.example`; no root `.nvmrc` existed | Audit actual required variables and safe examples before adding/changing environment contracts |

These are repository observations, not proof that all local or CI checks currently pass. No dependency audit, build, test suite, production request, database write, migration, merge, or deployment is claimed by this report.

## 3. Prepared artifacts

1. `.nvmrc` — aligns local Node selection with the existing CI and Node API runtime.
2. `CONTRIBUTING.md` — documents setup, branch conventions, evidence requirements, and data/deployment safety.
3. `.github/pull_request_template.md` — requires scope, roadmap mapping, impact analysis, exact test evidence, and separate release approvals.
4. This Phase 2 record — captures observed baseline and remaining work without changing application behavior.

## 4. Governance rules

- `main` remains the integration branch.
- Feature branches are short-lived and scoped.
- Preserve unique work before archiving or deleting any branch.
- Do not batch-merge unrelated pull requests.
- Require review of the full diff, branch base, dependencies, data/security impact, tests, and rollback.
- The repository owner/authorized maintainer is accountable for final review. A CODEOWNERS enforcement file must wait until the exact GitHub user/team review principal is verified; do not invent a team slug or assign an unverified account.
- A merge, deployment, database migration, secret change, or destructive infrastructure operation always requires its own explicit authorization.

## 5. CI and test lifecycle

The approved test lifecycle is:

1. Comprehensive Phase 0 baseline: one run against the frozen baseline candidate.
2. During implementation: focused tests for changed behavior and affected contracts.
3. Shared critical-journey smoke tests: only when relevant to the change.
4. Risk-specific checks: security, accessibility, SEO, performance, migration, and recovery when touched.
5. Final integrated acceptance: one complete suite against the final release candidate.

The current workflow still contains a broad test sequence. Path-aware test selection, required-check classification, and workflow reliability are Phase 2 implementation work; this document does not claim they are implemented.

## 6. Remaining Phase 2 work

| ID | Work item | Current status | Guardrail |
|---|---|---|---|
| MGH-P2-001 | Branch naming, preservation, and PR governance | Initial policy documented | Reconcile actual branches/PRs before archival |
| MGH-P2-002 | CI required-check and path/risk selection design | Not implemented | Preserve critical coverage; avoid redundant full runs |
| MGH-P2-003 | Code ownership and review enforcement | Policy documented; CODEOWNERS pending | Verify exact GitHub reviewer principal first |
| MGH-P2-004 | Environment validation and runtime consistency | Node 22 pin added | Inventory required variables without exposing values |
| MGH-P2-005 | Dependency health review | Pending | Use lockfiles; review direct/transitive risk before upgrades |
| MGH-P2-006 | Dead-code removal | Deferred | Remove only with reference proof and scoped regression tests |
| MGH-P2-007 | TypeScript strictness | Root strict mode already enabled | Incremental compiler coverage; no blanket rewrite |
| MGH-P2-008 | Error handling and logging standards | Pending architecture/API review | No sensitive data in logs |
| MGH-P2-009 | Domain/application/data-access boundaries | Pending Phase 1 contracts | No speculative restructuring |
| MGH-P2-010 | Isolated test fixtures | Pending inventory | Never copy production personal data/secrets |
| MGH-P2-011 | Local and preview workflow documentation | Initial local guide added | Verify preview workflow before documenting commands as guaranteed |

## 7. Exit criteria

Phase 2 is not complete until:

- Branch/PR governance is enforceable and unique work is protected.
- CI checks are repeatable, scoped, least-privileged, and produce traceable evidence.
- Review ownership is enforced using verified GitHub principals.
- Runtime and environment requirements are documented and validated.
- Dependency health has been reviewed against the committed lockfiles.
- Any dead-code or architecture changes are justified and regression-safe.
- Test fixtures are isolated from production data.
- Local and preview setup instructions are verified.
- No unexplained baseline regression is introduced.

## 8. Explicit non-actions

During this initial preparation:
- No production or staging database was modified.
- No migration was run.
- No secrets or environment values were read or changed.
- No branch was deleted or force-pushed.
- No pull request was merged.
- No deployment was initiated.
- No Render or hosting-provider migration work was included.
- No full test suite was rerun solely to relabel the phase.

## 9. Next execution order

1. Verify repository branch/PR inventory and protect unique work.
2. Define CI check classes and change-path mapping.
3. Confirm authorized GitHub review principal and add CODEOWNERS enforcement.
4. Inventory required environment variables and validate safe local/preview configuration.
5. Review dependency health from both lockfiles.
6. Add isolated fixtures and tests where missing.
7. Only then make scoped improvements to error handling, logging, and module boundaries.
8. Run change-scoped checks for every touched area and close Phase 2 only when its exit gate is evidenced.
