# M.GH.AL — Branch Reconciliation Summary

**Snapshot:** 2026-12-18  
**Base:** `main` at `23854200ebc3eb8ae3a48abe0a213a1d1ac50af4`  
**Method:** GitHub branch pagination followed by compare-commits against `main` for every non-main branch.

## Aggregate result

- Branch records returned: 173, including `main`.
- Non-main branches compared: 172.
- Ahead of main without being behind: 2.
- Behind main with no unique commits: 24.
- Diverged from main: 146.
- No branch was deleted, reset, rewritten or merged.

The counts sum to all 172 non-main branches returned in the baseline query. The documentation branch `docs/phase0-baseline-architecture-2026-12-18` and test branch `fix/phase0-portrait-matrix-assertion-2026-12-18` were created afterward, so the current repository now has two additional non-main branches not included in these comparison totals. Both were separately compared with main: the documentation branch is 64 commits ahead/zero behind with 18 documentation files; the test branch is one commit ahead/zero behind with one test file. A machine-readable per-branch CSV with exact ahead/behind counts and changed-file classifications remains an explicit Phase 0 deliverable; this summary is not a substitute for that detailed artifact.

## Branches ahead of main

| Branch | Ahead | Behind | Changed files |
|---|---:|---:|---:|
| `docs/mghal-single-source-of-truth-2026-12-18` | 1 | 0 | 1 |
| `feat/mghal-content-catalog-unification` | 107 | 0 | 55 |
| `docs/phase0-baseline-architecture-2026-12-18` | 64 | 0 | 18 |
| `fix/phase0-portrait-matrix-assertion-2026-12-18` | 1 | 0 | 1 |

The catalog-unification branch is a substantial unmerged workstream. Its code and Neon Staging schema must be reviewed as a single dependent change set, not assumed to be production-integrated.

## Representative divergent branches

| Branch | Ahead | Behind | Changed files | Note |
|---|---:|---:|---:|---|
| `feature/mghal-audit-implementation-2026-12-17` | 21 | 27 | 15 | Current audit follow-up; compare unique code and docs |
| `feat/credentials-release-hardening-final-2026-12-17` | 98 | 13 | 23 | Credentials work; overlap with open credential PRs |
| `feat/research-section-v2-2026-12-12` | 4 | 54 | 4 | Research section changes |
| `fix/privacy-catalog-and-project-routes-2026-11-14` | 147 | 199 | 109 | PR #41; large route and static-site migration |
| `feat/mghal-complete-platform-2026-11-01` | 323 | 721 | 131 | Historical platform stack |
| `feat/projects-catalog` | 256 | 239 | 183 | Historical catalog work |
| `fix/seo-build-gate-2026-11-15-v2` | 154 | 199 | 112 | Historical SEO build-gate work |
| `fix/official-profile-portrait-all-surfaces` | 57 | 63 | 25 | PR #115; portrait references require asset provenance review |

## Behind-main branch handling

Branches behind `main` with zero unique commits are not deleted automatically. They are retained until:
- open PR dependencies are checked;
- external links or deployment configuration are ruled out;
- no unique unmerged content or evidence is found;
- owner approval is obtained for any deletion.

## Reconciliation rules

1. Compare commit ancestry and changed files, not branch names.
2. Review file-level overlap before extracting a change.
3. Preserve branch-only documentation, assets and audit evidence.
4. Do not merge large divergent branches as a substitute for selective integration.
5. Do not rewrite or force-push historical branches.
6. Do not delete branches without owner approval.
7. Re-run comparisons immediately before any future PR integration because `main` can move.

**Phase 0 status:** Aggregate comparison completed; per-branch structured export and file-level classification remain open.