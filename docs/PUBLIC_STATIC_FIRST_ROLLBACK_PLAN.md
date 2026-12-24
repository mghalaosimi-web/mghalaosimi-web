# Public Static-First Rollback Plan

Status: procedural plan; no rollout or rollback has been executed.

## Scope and safety

This plan applies only to the public website repository and its Vercel deployment. It does not authorize changes to the admin Worker, DNS, Neon schema/data, production secrets, account permissions, or paid infrastructure.

## Release identification

For every future release, record:
- Git commit SHA.
- Vercel deployment ID and immutable deployment URL.
- Public alias target before and after promotion.
- Build/workflow run IDs and artifact references.
- Cache behavior and route smoke-test results.

Current inspected production reference (not a rollback target recommendation): deployment `dpl_CHr8MSn91zB11qAGEeFDAshppTxh`, application SHA `aa7798a8453602d7efbfd8345ecd84e9e160fc97`.

## Rollback triggers

Stop rollout and evaluate rollback if any of these occur:
- Critical public route returns persistent 5xx or incorrect content.
- Arabic/English route mapping, canonical, or hreflang regression affects discoverability or navigation.
- Private, draft, hidden, archived, session, or visitor-specific data appears in shared cache.
- Hydration/runtime failures affect core navigation or content.
- Accessibility regression blocks keyboard or assistive-technology operation.
- Material LCP/INP/CLS regression against comparable baseline with reproducible evidence.
- Publish/unpublish invalidation leaves stale or incorrectly exposed content.

## Procedure

1. Freeze further rollout; do not mutate production data.
2. Identify the last known-good public deployment from Vercel deployment history and confirm its source SHA.
3. Confirm that the candidate rollback is the public website deployment, not the admin Worker.
4. Verify the candidate's build status and route compatibility.
5. Restore the public alias using the established Vercel deployment promotion/rollback mechanism only after the operator confirms the exact deployment ID and impact.
6. Verify Arabic and English critical routes, metadata, cache headers, API no-store boundary, and absence of private content.
7. Purge/revalidate only cache tags/routes supported by the deployed implementation. If no safe invalidation mechanism exists, document natural TTL expiry and avoid broad destructive cache operations.
8. Record alias target, deployment ID, SHA, verification output, incident timeline, and follow-up fixes.

## Database and event safety

- Do not roll back Neon schema or production data as part of an application rollback.
- Do not replay publish events blindly.
- Any invalidation retry must be authenticated, idempotent, and scoped to known public resource tags/routes.
- If event delivery is not proven, treat the content freshness path as degraded and escalate rather than claiming successful invalidation.

## Current status

No Static-First release has been deployed, so no Static-First production rollback was required or executed.
