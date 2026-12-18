# M.GH.AL — Quality and Deployment Baseline

**Snapshot:** 2026-12-18  
**Main HEAD:** `23854200ebc3eb8ae3a48abe0a213a1d1ac50af4`  
**Status:** Current quality run captured; overall gate FAILS.

## 1. GitHub Actions — current main

Workflow run: [50125680935](https://github.com/mghalaosimi-web/mghalaosimi-web/actions/runs/50125680935)  
Workflow: M.GH.AL Next.js quality checks  
Commit: `23854200ebc3eb8ae3a48abe0a213a1d1ac50af4`  
Final result: **FAILURE**.

Observed successful steps include:
- dependency installation and production dependency audit;
- credential, profile, design and PWA audits;
- API runtime, security-header and structured-data tests;
- project-page generation and URL normalization;
- SEO, sitemap, clean-URL, diaries, certificate, project, navigation and search tests;
- backend dependency installation and audit;
- lint;
- TypeScript typecheck;
- Next.js production build;
- certificate archive/detail browser captures;
- diaries and homepage captures;
- About V2 captures and artifact checks;
- Organizations directory/detail captures and artifact checks.

The only failing step in the observed job was:
`Capture bilingual content acceptance matrix (9 routes × 2 locales × 2 themes × 2 viewports)`.

The failure log shows:
- The authentic homepage portrait loaded at 337×337.
- A second hidden/deferred duplicate image had `complete:false`, zero dimensions and an empty source.
- The assertion treated the hidden duplicate as a failed portrait.

Therefore lint, typecheck and build passed on this main commit, but the complete workflow did not pass. The screenshot matrix needs a test correction that validates the visible/loaded image without weakening the requirement that the authentic approved portrait load.

## 2. Vercel production metadata

Project: `mghalaosimi-web`.

| Deployment | Commit | State | Alias evidence |
|---|---|---|---|
| `dpl_6frNejou9QHMWyEpuThnJUSLGaAu` | `236fca5956be1687869b2891c0270fda3aa8ded9` | READY | Canonical `mghalaosimi-web.vercel.app` alias present |
| `dpl_45ySYhBMUcEE3BFddnaCwrFGW1aj` | `ed98c2f07d2f79ed985fdeba15a2868867087a82` | ERROR | No canonical production alias in returned metadata |

The ERROR deployment log reports a JavaScript syntax error in `scripts/test-organizations.mjs` at line 68. This deployment is from an older commit than current main.

The current main HEAD `23854200...` has Vercel status checks reporting `build-rate-limit`. No successful Vercel deployment for the exact current main SHA was established in this snapshot.

The current canonical alias was attached to the earlier READY deployment at commit `236fca...`; this is not proof that current main is deployed.

## 3. PR #164 documentation check

PR #164 is Draft and documentation-only. Its Vercel status check reports `build-rate-limit`; no GitHub Actions workflow run was returned for its documentation head at the time checked. This status is not a source-code test result.

## 4. Browser acceptance evidence

Current main workflow:
- About V2 acceptance: passed, 16 isolated track screenshots, two header captures and CV print preview.
- Organizations acceptance: passed, 24 screenshots covering two organizations, ten projects, search/filter, images, dark/light, RTL/LTR, 375px/1440px, keyboard focus and reduced motion.
- Certificate archive/detail captures: passed at 375px and 1440px.
- Diaries/home captures: passed at 375px.
- Full 9-route bilingual/theme/viewport matrix: failed on duplicate hidden image assertion.

A successful run on a separate feature branch is not substituted for the current main result.

## 5. Read-only production smoke tests

The official canonical domain returned:
- `/api/health`: `status=ok`, database connected.
- `/api/ready`: `status=ready`, database connected.
- `/api/admin/bootstrap/status`: `available=false`, `ownerExists=true`, `rotationRequired=false`.
- Content extraction succeeded for Home, About, Projects, Organizations, EduNivora, WAYNAH detail, Credentials, Credential detail, Skills, Research, Labs, Diaries and English Projects.
- `/institutions` returned 404 while current main contains `app/institutions/page.tsx`.

These were read-only fetches. No login, bootstrap, form submission or data mutation occurred. The 404 is a production route mismatch requiring investigation; it must not be silently attributed to a specific cause.

## 6. Environment and integration configuration

- Vercel production has a Google client ID and `GOOGLE_AUTH_ENABLED` setting, but no Production-scoped `GOOGLE_CLIENT_SECRET` entry was returned by the metadata query.
- The live public Google OAuth config endpoint returns `enabled=false`.
- The only configured Google client-secret entry is scoped to the isolated `feat/google-backed-follow-header-cta` preview branch.
- Several encrypted Vercel `DATABASE_URL` records have connector metadata `readable-secret`; values were not decrypted. This requires security review and does not itself prove public exposure.
- Render's active Node/Postgres preview service has `DATABASE_URL` and `OWNER_BOOTSTRAP_TOKEN` key names; values and target database scope were not read.

See [environment and secrets inventory](../operations/ENVIRONMENT_AND_SECRETS_INVENTORY_2026-12-18.md).

## 7. Not yet measured or verified

- Public production HTTP smoke test for all canonical routes and API health/readiness.
- Current Core Web Vitals and route-level performance baseline.
- Current Lighthouse or equivalent accessibility report.
- WCAG keyboard/screen-reader acceptance across the admin interface.
- Full Arabic/English × dark/light × 375/1440 matrix on the current main after test correction.
- Database backup and restore rehearsal.
- Real browser Google OAuth flow.
- Production admin owner recovery flow.
- Current Search Console indexing and sitemap fetch evidence.

## 8. Quality gate

Phase 0 quality gate remains **FAIL / PARTIAL**:
- Typecheck: PASS (observed GitHub Actions step).
- Lint: PASS (observed GitHub Actions step).
- Build: PASS (observed GitHub Actions step).
- Unit/integration checks preceding screenshot matrix: PASS (observed workflow steps).
- Screenshot acceptance matrix on main: FAIL; correction PR #165 is Ready for Review but has no own Actions run yet.
- Vercel deployment for current main: NOT VERIFIED; build-rate-limit status.
- Live production smoke: NOT RUN / NOT VERIFIED.

Do not report the platform as fully tested or production-ready based only on a passing build.

## Supplemental CI workflow inspection — 2026-12-18

The current `.github/workflows/mghal-next-quality.yml` on the PR #165 head defines a `pull_request` trigger for base branch `main` and a `push` trigger for selected integration branches. It runs the root `npm run build`, which chains the project's test/audit suite and `next build`, then installs Chromium and runs responsive acceptance capture scripts. The workflow does not define `workflow_dispatch`.

PR #165 targets `main`, so its base branch matches the workflow's pull-request filter. However, GitHub Actions returned no workflow run for its exact head SHA `63d855dd47470d8a26f559a970739dbffdc10451` at this inspection. The combined commit status still reports a Vercel failure with the build-rate-limit target. Therefore the portrait assertion fix remains UNTESTED in CI, not accepted. There is no authorized manual-dispatch route for this workflow in its current YAML.

The root quality workflow currently expects a local production server and browser automation. The content matrix script covers 9 routes × 2 locales × 2 themes × 3 viewport sizes (375×812, 768×1024, 1440×1000), plus Labs modal interaction checks. Its successful execution and screenshot artifacts are required evidence; source inspection alone is not acceptance.

The backend and Node API workflows separately define `workflow_dispatch`, but they are not substitutes for the root Next.js quality workflow and are not relevant to the portrait-only change unless a future patch touches their configured paths.


## 2026-12-18 latest verification

- PR #164 current head at last check: 7094b842b0368985619100a35e922ea6a3037ca5. The immediately preceding test run on head 9b3ccaeca8653b71fba09debcc9f87086cb3141a (run 50379952727) failed at the portrait assertion. The approved 337×337 image loaded; a deferred duplicate image with the same alt text had empty src and zero dimensions.
- PR #165's assertion patch addresses the observed false failure by requiring at least one loaded approved image. No GitHub Actions run exists on exact PR #165 head 63d855dd47470d8a26f559a970739dbffdc10451; fix remains unverified and is not present in PR #164.
- A later documentation-only PR #164 head has no workflow run returned at time of refresh; Vercel combined status reports build-rate-limit. Do not call the baseline green.
- Admin static host unauthenticated page returns noindex,nofollow,noarchive. /api, /api/health and /login return 404. Browser login, API CORS, RBAC and CRUD acceptance remain outstanding.


- Phase 0 branch commit 4ad36be58e7e17a4d322321c816d678003891336 applies the test-only portrait assertion correction. It does not modify application code. No GitHub Actions run is available for that exact head yet, so this change is implemented but unverified.
