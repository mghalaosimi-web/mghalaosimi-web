# M.GH.AL Public Experience — Phase Gates and Authority

**Date:** 2026-12-21  
**Authority:** Project owner approves each gate. Engineering agents may recommend but may not self-approve material scope or release decisions.

## Gate 1 — Planning and analysis

**Required outputs**
- Repository/architecture audit, route/page audit, CSS ownership, data/API inventory.
- Confirmed vs unverified findings.
- Task register with IDs, priorities, dependencies, estimates and acceptance criteria.
- Risk register and decision log.
- Target design specification, performance strategy, final test plan.
- Scope and release boundaries.

**Exit criteria**
- All in-scope routes and supporting route families classified.
- Critical unknowns either resolved with evidence or explicitly accepted by owner.
- No task lacks a measurable acceptance criterion or a dependency.
- No material architecture contradiction remains undocumented.
- Owner confirms planning baseline.

**Blocks:** unverified Endlover classification, unknown cache invalidation if cache change is proposed, missing route/canonical map, missing source evidence for public claims, unreviewed legacy dependencies.

**Current assessment:** documentation and static inspection have materially advanced the gate, but runtime, source-record and dependency inventories remain incomplete. Gate 1 is not automatically passed by this commit.

## Gate 2 — Design

**Required outputs**
- Approved tokens and ownership boundaries.
- Component inventory and variants.
- Page template specifications and route-to-template mapping.
- Navigation model, responsive rules, RTL/LTR, Light/Dark.
- Image/icon/PDF and interaction-state specs.
- Representative visual compositions for mobile and desktop.

**Exit criteria**
- Numeric typography/spacing/radius/breakpoint decisions are documented.
- All page families have approved layout and component mapping.
- No unresolved major design decision.
- Owner approves design baseline.

**Blocks:** unresolved font choice, theme first-paint strategy, navigation taxonomy, page-specific exceptions, unresolved entity taxonomy.

## Gate 3 — Implementation

**Required outputs**
- Small commits grouped by task IDs.
- Component/template and route work with changelog.
- No prohibited schema/admin/auth/deployment changes.
- Updated task register and documented exceptions.

**Exit criteria**
- All approved tasks completed or explicitly descoped by owner.
- No open P0/P1 implementation task.
- Code review and focused change checks recorded.
- No destructive/irreversible change.

## Gate 4 — Final verification

**Required outputs**
- TypeScript, lint, build and scripted checks.
- Integration/route tests.
- Responsive visual screenshots at 375px and 1440px.
- RTL/LTR and Light/Dark matrix.
- Accessibility, security, SEO and performance evidence.
- Defect triage and fixes.

**Exit criteria**
- No P0/P1 defects.
- No route, content, API, data privacy, accessibility or SEO regression.
- All required checks pass on the same candidate SHA.
- Performance evidence and deviations documented.

## Gate 5 — Review and release

**Required outputs**
- Final diff review, source/content accuracy review, security review, SEO review.
- Deployment configuration and rollback review.
- Release readiness report and candidate SHA.
- Owner's explicit approval.

**Exit criteria**
- PR review complete, approved merge decision, one controlled production deployment.
- Production smoke test and rollback path confirmed.

## Governance rules

- Never mark a gate passed without linked evidence.
- Do not advance from planning to design without owner approval.
- Do not advance from design to implementation without approved design spec.
- Do not start comprehensive testing until implementation is complete.
- Do not deploy production before final verification and owner approval.
- PR #206 remains open and draft/not-ready during planning; do not merge it in this task.

## Current Gate 1 status — consolidated planning snapshot

The consolidated plan is available at [Final Master Plan](PUBLIC_EXPERIENCE_FINAL_MASTER_PLAN.md), with the formal status and blockers in [Planning Closure](PUBLIC_EXPERIENCE_PLANNING_CLOSURE.md).

**Gate 1 remains BLOCKED.** Static architecture, route-family, token ownership, design target, user journeys, performance protocol, WCAG 2.2 AA requirements, SEO/content contract, 46-task register and risk controls are documented. The following evidence is still incomplete: complete API method/auth/permission/data-source matrix (PE-036), public-media cache lifecycle (PE-037), public legacy asset reference graph (PE-040), diary query plan if authorized (PE-038), sitemap failure semantics (PE-039), route/locale/canonical runtime verification (PE-001/023/033/043), Endlover primary-source evidence (PE-018), visibility-aware CI retest and artifact resilience (PE-041/046), and explicit owner acceptance.

Latest current-head CI: quality run [50685660233](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660233) failed at About acceptance step 37; Projects Center v2 [50685660111](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50685660111) passed. Do not treat Gate 1 as passed because documentation has been consolidated. Do not start broad design/implementation until the owner accepts the remaining evidence gaps or they are resolved.


## Latest CI evidence update

Quality run [50686586426](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50686586426) reproduced the About navigation assertion failure at step 37; Projects Center verification [50686586428](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50686586428) was cancelled. The failure remains PE-041/PE-046 implementation work. It is not a planning pass and the full quality workflow is not green. The final planning HEAD is available from PR #206; no workflow run was returned for the final docs-only SHA.

## Current source/CI snapshot — `5580214b26e3f83b9a154708775f860ccddb13a6`

Quality workflow [50687258804](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258804) failed at About V2 step 37 with the hidden More-menu anchor assertion; Projects Center v2 verification [50687258806](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50687258806) passed. The workflow failure is not a visual clipping diagnosis. PE-041 and PE-046 remain implementation tasks. Overall quality CI is not green.
