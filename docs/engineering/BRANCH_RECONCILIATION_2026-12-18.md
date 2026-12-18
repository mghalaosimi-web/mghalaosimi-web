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

## 8. Repository branch inventory refresh — 2026-12-18

A fresh paginated GitHub REST branch listing returned 175 refs in total: 174 non-main branches plus main. The current main SHA at this snapshot is `23854200ebc3eb8ae3a48abe0a213a1d1ac50af4`. No branch was deleted, renamed, force-updated, or rewritten.

The original Phase 0 baseline comparison covered 172 non-main branches. The two additional branches created for this Phase 0 work have now each been compared against current main:

| Branch | Ahead | Behind | Changed files | Result |
|---|---:|---:|---:|---|
| `docs/phase0-baseline-architecture-2026-12-18` | 72 | 0 | 18 | Ahead only |
| `fix/phase0-portrait-matrix-assertion-2026-12-18` | 1 | 0 | 1 | Ahead only |

The branch list below is the exact current inventory snapshot. The 172 pre-existing branches retain the comparison classifications and evidence recorded in the original baseline report; this refresh does not imply a new compare request was run for every historical branch.

| Branch | Head SHA | Inventory status | Supplemental comparison |
|---|---|---|---
| `audit/phase1-mghal-arfat-2026-11-08` | `b3cee4cb7dfa7b273631e7c6f9a2a2d670284717` | API inventory | Not re-compared in this supplemental pass |
| `audit/seo-indexing-images-2026-12-05` | `5a1f671044007a1046a09bf686e564e613720b76` | API inventory | Not re-compared in this supplemental pass |
| `backup/pre-credential-audit-2026-11-07` | `4652cb95547fc6c528bf8e063e052bdc9c9bcdf6` | API inventory | Not re-compared in this supplemental pass |
| `backup/pre-static-credential-project-audit-2026-11-07` | `da37c189fe9ed2e1bae6e6b6f42913b149393bb6` | API inventory | Not re-compared in this supplemental pass |
| `chore/main-phase1-cleanup-2026-11-12` | `0d208bd90e289a17455fe22d4c9161c717e28f65` | API inventory | Not re-compared in this supplemental pass |
| `chore/phase1-cleanup-operational-2026-11-12` | `994fa3eddd6d243b9416736d1aeb606a085e25ce` | API inventory | Not re-compared in this supplemental pass |
| `chore/phase1-credential-release-reconciliation-2026-11-13` | `09f112edad6448e601a62c45bd61990ad8b0ca9a` | API inventory | Not re-compared in this supplemental pass |
| `chore/unify-public-identity-2026-11-06` | `a6eec378a4c21266ebd742aadf026fde4bf73c4d` | API inventory | Not re-compared in this supplemental pass |
| `content/profile-photo-library-2026-11` | `2bccd990fd8526ad7d689a14fa004cb837bac8b9` | API inventory | Not re-compared in this supplemental pass |
| `design/arfat-inspired-ui-2026-11-07` | `3b046095bd46bd2db3b42c0a512528978ec0daf4` | API inventory | Not re-compared in this supplemental pass |
| `design/complete-reference-parity-2026-11-07` | `9a9d85002441a5c14184a5204bd84caaa07b6691` | API inventory | Not re-compared in this supplemental pass |
| `design/extra-reference-styling-2026-11-07` | `1b06d7d4481623cd68f31921477f4f4fb7ae9348` | API inventory | Not re-compared in this supplemental pass |
| `design/reference-details-followup-2026-11-07` | `cf0611ea878851f75f35f852919d0b691cb12c5c` | API inventory | Not re-compared in this supplemental pass |
| `docs/add-organization-links-2026-12-10` | `c2579aac61f281dc3e26d16623546e97c04482b8` | API inventory | Not re-compared in this supplemental pass |
| `docs/continuation-audit-2026-12-03` | `dae71624d0b2c65ce23faeb323b2d354d83068d0` | API inventory | Not re-compared in this supplemental pass |
| `docs/final-state-reconciliation-2026-12-03` | `84014f5de08f228f6c4c5c69906d69ed93d2d48f` | API inventory | Not re-compared in this supplemental pass |
| `docs/mghal-single-source-of-truth-2026-12-18` | `d16efcf3501bf7790f8b8a779fca7d1f764ddb0b` | API inventory | Not re-compared in this supplemental pass |
| `docs/phase0-baseline-architecture-2026-12-18` | `d7d5333b00a0d29784e9c17ee32acecaf6aefd60` | API inventory | Not re-compared in this supplemental pass |
| `docs/phase1-final-reconciliation-2026-11-21` | `783e1b234fecacdd2a4cc81c98a491b0afce0b96` | API inventory | Not re-compared in this supplemental pass |
| `docs/refresh-credentials-inventory-after-phase2` | `3bc81a5b9bdb040b8637f5e54baf8f651af02385` | API inventory | Not re-compared in this supplemental pass |
| `feat/about-cv-mobile-polish` | `49640d4ee26b5af119ceb4d65bf8921f22a0c2a7` | API inventory | Not re-compared in this supplemental pass |
| `feat/about-mghal-ecosystem-identity` | `ec83c13f52914b48a6b31f2f537882dcffa5ef5d` | API inventory | Not re-compared in this supplemental pass |
| `feat/about-page-v2` | `20d964bf4011d095236333911e0e4c220ce39781` | API inventory | Not re-compared in this supplemental pass |
| `feat/complete-credential-detail-profiles` | `b45592da0392b1b366665ccbd50e5613d7abf08b` | API inventory | Not re-compared in this supplemental pass |
| `feat/complete-project-catalog-19-repos-2026-11-14` | `d4b6761b01ee76184a9254a81ab943225a2f336a` | API inventory | Not re-compared in this supplemental pass |
| `feat/content-expansion-audit-v1` | `f7cacd7937d1593309b308ebd3c566b98e071d87` | API inventory | Not re-compared in this supplemental pass |
| `feat/credentials-badge-skills-final-2026-12-17` | `8eaa53141f2999c822e6971bfe5e2606433f8538` | API inventory | Not re-compared in this supplemental pass |
| `feat/credentials-center-design-transfer` | `dc538a3f216b8138dbd546567cd5fafb0ab41057` | API inventory | Not re-compared in this supplemental pass |
| `feat/credentials-complete-catalog-2026` | `3de84a2b5504411888068e1ed60a0c5e81d6fa9b` | API inventory | Not re-compared in this supplemental pass |
| `feat/credentials-release-final-2026-12-17` | `8eaa53141f2999c822e6971bfe5e2606433f8538` | API inventory | Not re-compared in this supplemental pass |
| `feat/credentials-release-hardening-2026-12-17` | `8ee89e2509446824b2e226d17457568f152b7997` | API inventory | Not re-compared in this supplemental pass |
| `feat/credentials-release-hardening-final-2026-12-17` | `9663ad0e8d961d85f533b960226138f4c64e8a8e` | API inventory | Not re-compared in this supplemental pass |
| `feat/education-page-v2` | `491e0a9a2451ccdf12948bf29abe4e2a99bff665` | API inventory | Not re-compared in this supplemental pass |
| `feat/global-organization-links` | `e656f00d6f24b48e4d7f10b1b66259b045a3859f` | API inventory | Not re-compared in this supplemental pass |
| `feat/google-backed-follow-header-cta` | `83606a6a924486d8a0e93c59a4a4f4590fb97ac9` | API inventory | Not re-compared in this supplemental pass |
| `feat/homepage-identity-seo-refresh-2026-12-10` | `f73ec871181c658b9b958353516dc49db25eb2ba` | API inventory | Not re-compared in this supplemental pass |
| `feat/homepage-profile-and-visual-polish` | `1e79e3e1975f1a533bc5010fdaf0a5716559cd20` | API inventory | Not re-compared in this supplemental pass |
| `feat/labs-section-v2-2026-12-12` | `c0ab653868d03031894d11336fae4562f201cc35` | API inventory | Not re-compared in this supplemental pass |
| `feat/master-credentials-refresh-2026-12-17` | `ef13d7af2da95f64097560e67465159105f0e19e` | API inventory | Not re-compared in this supplemental pass |
| `feat/mghal-ai-platform-free-tier-2026-11-06` | `ea738c972f91178313305ee19bc7d73e51ea71a0` | API inventory | Not re-compared in this supplemental pass |
| `feat/mghal-complete-platform-2026-11-01` | `bea6e75b452386c60e9bd5c434ce2189635de2ef` | API inventory | Not re-compared in this supplemental pass |
| `feat/mghal-content-catalog-unification` | `1da6a7025169141ba2481f000845a1060bbe07c4` | API inventory | Not re-compared in this supplemental pass |
| `feat/mghal-credentials-projects-expansion-2026-11-05` | `50b6de193a82799f69a56a1f160d2d0bd482b763` | API inventory | Not re-compared in this supplemental pass |
| `feat/mghal-google-identity-linking-2026-11-07` | `450e8ac10aa00aa72e0ba1e37e21e99b80403c02` | API inventory | Not re-compared in this supplemental pass |
| `feat/mghal-knowledge-hub-2026-11-15` | `56dc7219ecfee104096f49dd39bdc1dd031f6119` | API inventory | Not re-compared in this supplemental pass |
| `feat/mghal-phase2-experience-2026-11-08` | `3bf5091e4cf1d8dcd4345af3be2df24a5fa4dcf4` | API inventory | Not re-compared in this supplemental pass |
| `feat/mghal-social-engagement-2026-11-07` | `64a72af5fd7388711f735c70b9cafba2bbba88fe` | API inventory | Not re-compared in this supplemental pass |
| `feat/mghal-ui-ux-parallel-2026-11-22` | `b85b697beb5d73830872fac94f0447723685d72c` | API inventory | Not re-compared in this supplemental pass |
| `feat/mghal-visual-redesign-2026-11-03` | `f06d227bda3f95480d5d71d0f6b83beb08dd6822` | API inventory | Not re-compared in this supplemental pass |
| `feat/mghal-visual-redesign-completion-2026-11-04` | `9579e6b9cfbbc92aaa11e827306f39f7831dba52` | API inventory | Not re-compared in this supplemental pass |
| `feat/node-postgres-backend-2026-11-08` | `db46ad892234a810d98b47f148a49bf5508f3dc2` | API inventory | Not re-compared in this supplemental pass |
| `feat/organizations-section` | `b3d3e95d81614e4dc8e007ab0fce7d4526359794` | API inventory | Not re-compared in this supplemental pass |
| `feat/organizations-section-integration` | `8eaee46d93c890b29a30866c76f3d18232a9c901` | API inventory | Not re-compared in this supplemental pass |
| `feat/phase2-ux-design-system-2026-11-08` | `255531f47a40c38ed949b20575df727f6980129f` | API inventory | Not re-compared in this supplemental pass |
| `feat/phase-1-mobile-shell-theme-back` | `5bc6a46376d84575ac0a49cbb4859d78e7ab91ca` | API inventory | Not re-compared in this supplemental pass |
| `feat/phase-1-mobile-shell-theme-back-v2` | `ba59e0b963da7fbcf05b8358c8ca0df1332f1758` | API inventory | Not re-compared in this supplemental pass |
| `feat/phase-2-compact-community` | `d2615c19d197e5bc6ee37b76aea559a28ef57a48` | API inventory | Not re-compared in this supplemental pass |
| `feat/phase-3-credential-stories` | `85890d5d13d0015b99635b31243c92d8cf52d992` | API inventory | Not re-compared in this supplemental pass |
| `feat/phase-3-credentials-main` | `347b3564261125745e5b11f3deba5a337d1c9d2b` | API inventory | Not re-compared in this supplemental pass |
| `feat/phase-4-photo-gallery-stories` | `1878d6c3a387d16fb3269b6b8047828d1e881688` | API inventory | Not re-compared in this supplemental pass |
| `feat/phase-5-daily-diaries` | `1efdaa1b287cbaa4add46ed1ba7596eb82e6887e` | API inventory | Not re-compared in this supplemental pass |
| `feat/phase-5-project-stories-follow` | `e5b689b5a972805a73088101ac78714632908155` | API inventory | Not re-compared in this supplemental pass |
| `feat/phase-5-project-stories-release` | `55930400ddadee7100ee75b0b0889686f462fe16` | API inventory | Not re-compared in this supplemental pass |
| `feat/platform-phases-1-3-2026-11-01` | `547f9626e87aa731db0b9c120c5b096ef0bda931` | API inventory | Not re-compared in this supplemental pass |
| `feat/professional-credentials-center` | `87b93e07055352c1491954d1a2b9a6283db5ed90` | API inventory | Not re-compared in this supplemental pass |
| `feat/profile-media-and-credentials` | `7637b798f0d78abe64f020e209ce92603c82c92e` | API inventory | Not re-compared in this supplemental pass |
| `feat/profile-photo-seo-2026-11-09` | `39d9b5981a1ffdf52d3f256d39eb170da256d92f` | API inventory | Not re-compared in this supplemental pass |
| `feat/project-live-deployment-links` | `3f346a19050a67266ee5056f5b3ba080e24bd432` | API inventory | Not re-compared in this supplemental pass |
| `feat/projects-center-v2` | `dfb091dedec346c968baf51c4a591aee359eeab3` | API inventory | Not re-compared in this supplemental pass |
| `feat/projects-ecosystem-catalog-v2` | `32dc97750b980dc39c241c6c28872fff19bfe97b` | API inventory | Not re-compared in this supplemental pass |
| `feat/projects-unified-cards-and-github-accounts` | `f45ecb9d83f0384334c36f39decce62720da2006` | API inventory | Not re-compared in this supplemental pass |
| `feat/public-pages-figma-alignment-2026-11-22` | `812d8b3efb15ccf233f7939e736d86a736f2b3b4` | API inventory | Not re-compared in this supplemental pass |
| `feat/reference-credential-detail-pages` | `c1604b444db52f34f26d68742104c34739a21342` | API inventory | Not re-compared in this supplemental pass |
| `feat/render-project-page-tracking-2026-11-01` | `09941a8dee190c375e41c371ac1ad082d6dba276` | API inventory | Not re-compared in this supplemental pass |
| `feat/research-section-v2-2026-12-12` | `5c1f6f51f1440ca9df1572a14d5dd17d61ce7081` | API inventory | Not re-compared in this supplemental pass |
| `feat/site-experience-expansion-v1` | `7e6f9bae04656decf614a34e35d61208eca1c0a2` | API inventory | Not re-compared in this supplemental pass |
| `feat/skills-section-v2-2026-12-12` | `84c8a11f7bab730c5ae74d1856d02fe5a8548f77` | API inventory | Not re-compared in this supplemental pass |
| `feat/ui-polish-home-follow-stories-diaries` | `8f3cc366acb751a8c3a21490958e79fe9f12ee36` | API inventory | Not re-compared in this supplemental pass |
| `feat/verified-project-portfolio-2026-10-31` | `985a15e48ef4323792cef6ebd08060ae87586811` | API inventory | Not re-compared in this supplemental pass |
| `feature/digital-identity-hub-v2-completion` | `c7394e21ba405883c5f5a4e9f0eca98732b984a1` | API inventory | Not re-compared in this supplemental pass |
| `feature/digital-identity-hub-v2` | `18e791a949a2d3777c3b45bccc01cc04bd709f60` | API inventory | Not re-compared in this supplemental pass |
| `feature/edunivora-cofounder-institution-2026-12` | `d5018d42398a5d08864ca399f165498e00deb346` | API inventory | Not re-compared in this supplemental pass |
| `feature/institutions-almanar-light-2026-12` | `032254d9415319b760a2ae425517dc764750362c` | API inventory | Not re-compared in this supplemental pass |
| `feature/mghal-arfat-full-integration` | `8b1192127027f18d10d1a814189a2452cf8e6458` | API inventory | Not re-compared in this supplemental pass |
| `feature/mghal-audit-implementation-2026-12-17` | `fd40d3f35133727836588eba746f06ca9e6ddf86` | API inventory | Not re-compared in this supplemental pass |
| `feature/portfolio-expansion` | `298182bceadd5024cba45531c89b4e4e04576e37` | API inventory | Not re-compared in this supplemental pass |
| `feature/projects-catalog` | `c75bda5d0bb3a8a454c25f878ca61f886db0a2ea` | API inventory | Not re-compared in this supplemental pass |
| `fix/about-page-real-profile-photo-2026-11-14` | `2e13763438c12f17d8c52530e6bcbbd74bc9a022` | API inventory | Not re-compared in this supplemental pass |
| `fix/align-localized-social-preview-test-2026-12-12` | `211eb887f6b0c5032a72a7811f7bb72464b67c11` | API inventory | Not re-compared in this supplemental pass |
| `fix/contact-experience-neon-inbox-2026-11-21` | `e230d0d5320d6f8b05552f1ca8b8d080e2625aa8` | API inventory | Not re-compared in this supplemental pass |
| `fix/contact-inbox-admin-ux-2026-11-21` | `09014f6d3e24cf5404e642ad1d96478f6d643b67` | API inventory | Not re-compared in this supplemental pass |
| `fix/contact-inbox-hardening-2026-11-21` | `c7cb2da70a7a5995a8e0809cabbd36353d16aee0` | API inventory | Not re-compared in this supplemental pass |
| `fix/contact-inbox-owner-permissions-2026-11-21` | `0a4bf6b73160da1577e9bf3cad97b1defd327ef3` | API inventory | Not re-compared in this supplemental pass |
| `fix/contact-inbox-permissions-ux-2026-11-21` | `9a6a4784d5c692b67231f73ce2d5e2bb21491925` | API inventory | Not re-compared in this supplemental pass |
| `fix/contact-inbox-polish-2026-11-21` | `bd710654fccadfb0aa551a819f0e0522f523b461` | API inventory | Not re-compared in this supplemental pass |
| `fix/contact-layout-stability-2026-11-20` | `3425d448875e43b7e16f523bf85b960ddf8ed646` | API inventory | Not re-compared in this supplemental pass |
| `fix/contact-responsive-mainline-2026-11-20` | `cae0fccdc002b72cabc908fe94359460bd99816e` | API inventory | Not re-compared in this supplemental pass |
| `fix/credential-detail-accessibility-and-issuer-assets` | `baccb9255d7f99cbda1d0bc268f24995f5a3069e` | API inventory | Not re-compared in this supplemental pass |
| `fix/credentials-owner-audit-2026-11-07` | `59dcd80baed245cb3459873285eee933211ec1ca` | API inventory | Not re-compared in this supplemental pass |
| `fix/education-canonical-build-and-sitemap-date` | `375d9c94574a0e6f667ba328713dc6f056e4d118` | API inventory | Not re-compared in this supplemental pass |
| `fix/edunivora-independent-route-2026-12` | `29b8488263a23c1a612904e3d5d7cb6eb70f56d4` | API inventory | Not re-compared in this supplemental pass |
| `fix/english-navigation-locale-preservation-2026-12-17` | `2d60bf516cb6f80e471104cc61b387d90d464ad9` | API inventory | Not re-compared in this supplemental pass |
| `fix/english-project-routes-hreflang-2026-11-15` | `faf383e45b6aa6d2ae18dc8812756bd84a4d9869` | API inventory | Not re-compared in this supplemental pass |
| `fix/hide-private-project-pages-2026-11-14` | `b2d86cd8a507c35977e163d3c2fa202eb34a876d` | API inventory | Not re-compared in this supplemental pass |
| `fix/homepage-content-order-and-credentials-nav` | `76256cf8090287b0594eee932de4bb12a08cf7c9` | API inventory | Not re-compared in this supplemental pass |
| `fix/homepage-institutions-section-12` | `fd90cb16940c85260406112f8cc082e478218481` | API inventory | Not re-compared in this supplemental pass |
| `fix/homepage-official-portrait-png` | `892fb58abb8990564d1e91592bf656979dc6cf85` | API inventory | Not re-compared in this supplemental pass |
| `fix/i18n-legacy-static-en-2026-11-15` | `714b9555dfdf384ecabb344b9dd575a29286beed` | API inventory | Not re-compared in this supplemental pass |
| `fix/institution-education-identity` | `e8e1cda406379672d3fe4d24306f7202c1f410db` | API inventory | Not re-compared in this supplemental pass |
| `fix/institutions-direct-profile-and-edunivora-404` | `35cd570bef8f321ffa7a813b84d5350f2cb8ef88` | API inventory | Not re-compared in this supplemental pass |
| `fix/institutions-single-directory-with-edunivora` | `06f696af2fdf03fab8085b8226cd90d7ada629ee` | API inventory | Not re-compared in this supplemental pass |
| `fix/institutions-test-newline` | `f5fe9d0210948f12fb10608f2d3b7125da3cc075` | API inventory | Not re-compared in this supplemental pass |
| `fix/legacy-nav-clean-urls-2026-11-20` | `229e6501d6795cea564aa7291bdeb7f7cc5dc0f8` | API inventory | Not re-compared in this supplemental pass |
| `fix/legacy-navigation-current-routes` | `9c638fef0add710186ddad3dacb5c2a4cc7bb2cc` | API inventory | Not re-compared in this supplemental pass |
| `fix/live-production-verification-expectations-2026-12-17` | `3e8aa832f4a7e34228aae4476a1f701180372ba4` | API inventory | Not re-compared in this supplemental pass |
| `fix/mghal-dual-deploy-hardening-2026-11-05` | `d5d8239ef5dd59d9661f0350b5597512cb2f4d03` | API inventory | Not re-compared in this supplemental pass |
| `fix/mghal-hydration-engagement-2026-11-09` | `cadfebf1f14b401307eba2e74dcffb90b2f33de2` | API inventory | Not re-compared in this supplemental pass |
| `fix/mghal-official-light-brand-system-2026-11-07` | `f695747284c73fa64ebfaab76c4545dc4489ac95` | API inventory | Not re-compared in this supplemental pass |
| `fix/mghal-seo-discovery-rebased-2026-11-25` | `912400d2648b0ca70f8ffdd1409eab7f6c267485` | API inventory | Not re-compared in this supplemental pass |
| `fix/mghal-seo-indexing-audit-2026-11-22` | `39784a2d8a23780b8005f07f229caa1ec8441474` | API inventory | Not re-compared in this supplemental pass |
| `fix/nav-institutions-link-2026-12` | `3384c26309308437915e871c8c564aceb6e4a8aa` | API inventory | Not re-compared in this supplemental pass |
| `fix/official-profile-photo-uploaded-png` | `939b61fe478bdfd2604efb42742a6751171b03f6` | API inventory | Not re-compared in this supplemental pass |
| `fix/official-profile-portrait-all-surfaces` | `c844ba5027ae5a0d69247eebb2f159b4b0844632` | API inventory | Not re-compared in this supplemental pass |
| `fix/organizations-acceptance-locale` | `ace3c0d23817b57cf2202ea6a33c3ccde693aada` | API inventory | Not re-compared in this supplemental pass |
| `fix/organizations-sitemap-lastmod` | `67f3b7e38603478179cb35872b5689dc7076d748` | API inventory | Not re-compared in this supplemental pass |
| `fix/owner-bootstrap-proxy-2026-11-06` | `9ddd0d2e9745b484d798aa3f693c4fbae900bade` | API inventory | Not re-compared in this supplemental pass |
| `fix/phase0-portrait-matrix-assertion-2026-12-18` | `63d855dd47470d8a26f559a970739dbffdc10451` | API inventory | Not re-compared in this supplemental pass |
| `fix/phase1-accessibility-rebased-main-2026-11-26` | `90d2b0c5ac262ad4e3e869356e1401903a58028f` | API inventory | Not re-compared in this supplemental pass |
| `fix/phase1-alnasr-and-credential-proof-2026-11-14` | `bca7f06ccc596d8eb05e012b8a233fd6953dff24` | API inventory | Not re-compared in this supplemental pass |
| `fix/phase1-live-smoke-sitemap-2026-11-20` | `a04477359e66c304187ee8001be9440734e9b607` | API inventory | Not re-compared in this supplemental pass |
| `fix/phase1-postdeploy-accessibility-assets-2026-11-26` | `82aa3b8af2d00e9252226e5f3047d09585b4194f` | API inventory | Not re-compared in this supplemental pass |
| `fix/phase1-rate-limit-expiry-2026-11-21` | `3d8b8f37c5bfcc4a58cf9a73b4d8ed1adeb1ef39` | API inventory | Not re-compared in this supplemental pass |
| `fix/phase1-rate-limit-ssl-2026-11-20` | `741fc1e0c5a85eaf36a89140e69dfc81040eb89e` | API inventory | Not re-compared in this supplemental pass |
| `fix/phase1-seo-canonical-credentials-2026-11-14` | `86ef4f9c372a64bab1f9e786c579d0b4ec5f2e02` | API inventory | Not re-compared in this supplemental pass |
| `fix/phase1-uiux-seo-safe-2026-11-23` | `4f4474758df7cd21d58ecca16ba3775263e5b281` | API inventory | Not re-compared in this supplemental pass |
| `fix/photos-server-rendered-indexability-2026-12` | `7a581819b9e878b437593542afd1a190d0590782` | API inventory | Not re-compared in this supplemental pass |
| `fix/privacy-catalog-and-project-routes-2026-11-14` | `cd9c64fe9e70aebba1466a6973532ffbde34f819` | API inventory | Not re-compared in this supplemental pass |
| `fix/production-seo-live-verification` | `78f25bde87c2ad009ed274e18fac3fcb9a98805c` | API inventory | Not re-compared in this supplemental pass |
| `fix/production-seo-routes-sitemap-2026-11-15` | `aff71e9bbf54243b3bb6ed731f362d924a27c122` | API inventory | Not re-compared in this supplemental pass |
| `fix/project-modal-focus-and-static-links-2026-11-26` | `5bb3b1ccbe74efab61cd1fa56a93b66592a3a92d` | API inventory | Not re-compared in this supplemental pass |
| `fix/project-story-labels-arabic` | `d671a4c8a5fd7ef6d5574f843412d91f5bfe6ee6` | API inventory | Not re-compared in this supplemental pass |
| `fix/projects-center-bilingual-navigation-2026-12-12` | `b70d028c2791f981fc03e38c28292c8324924382` | API inventory | Not re-compared in this supplemental pass |
| `fix/projects-organizations-ownership-separation` | `3f637d228eba6ec45a3559e7d2048a1210f4f91d` | API inventory | Not re-compared in this supplemental pass |
| `fix/pwa-cache-stale-favicon-2026-12` | `eefdb94befbe5885c74481287c045a7a6832be2f` | API inventory | Not re-compared in this supplemental pass |
| `fix/schema-profile-image-consistency-2026-12` | `8cd72c8711b69e3db000a68b463b321c044b69d4` | API inventory | Not re-compared in this supplemental pass |
| `fix/schema-profile-image-consistency-after-main-2026-12` | `df75875b62ef9fd31115db092f6b6b44784b7e01` | API inventory | Not re-compared in this supplemental pass |
| `fix/search-index-profile-consolidation-2026-12-03` | `78be84d84f3210d2aae44785279f5c35714b7dcf` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-build-gate-2026-11-15-v2` | `f9c1ec375bb0b8072a6485ddb42ce8e5660e50f6` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-build-gate-2026-11-15` | `92fcc81e7fb6a80b879cea76070bc9f357243791` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-canonical-clean-routes-2026-11-20` | `c72bde8d13650d8b1d70ebcb06202d9bcf386cd4` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-canonical-sitemap-alias` | `1ada367839d771d4e6f4a999e8374b8471a74f3f` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-clean-urls-hub-links-2026-11-20` | `1398734010fb8cf4fa05cecd47dc08caf47ee89f` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-clean-urls-indexing-2026-11-17` | `d45c478cab4cbf05b70019b5c39005c2ad511332` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-consolidate-profile-route-2026-12-03` | `b39e71e9d918e1fbe7b40266892008b08bd0b86e` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-final-mainline-2026-11-17` | `0e2ed17cdb39dfd54ad903d6b1869eb305ce6553` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-image-sitemap-2026-11-16` | `3f19a5c6c37966ec61c32a65b11ea5f532a7ad75` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-jsonld-clean-routes-2026-11-20` | `d227222d51c717798ad8c943d1fef09c4094f2e7` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-legacy-route-canonicals-2026-12` | `f055df374e70cf0baf53937ea003b81031d7aaac` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-page-title-template-2026-11-16` | `dc9d0b194392b8693910b22d66e9e79b27f2fe93` | API inventory | Not re-compared in this supplemental pass |
| `fix/seo-sitemap-lastmod-2026-11-20` | `2a05fa7b97eb89d7bc5ff1152322745cd8356ccb` | API inventory | Not re-compared in this supplemental pass |
| `fix/site-quality-audit-2026-10-31` | `49441288aa9fc665723030ddc012193b410d7ab2` | API inventory | Not re-compared in this supplemental pass |
| `fix/sitemap-lastmod-after-phase1-2026-11-25` | `3a6dab0172227adfac8ac3b0d71c5c5c62861fbe` | API inventory | Not re-compared in this supplemental pass |
| `fix/sitemap-organizations-lastmod-2026-12` | `88320d4e571c0f9cf678bb757d906d4f7965d27a` | API inventory | Not re-compared in this supplemental pass |
| `fix/skills-trimmed-search-state` | `814242d821c968732b59b9ec2f5313c98059e711` | API inventory | Not re-compared in this supplemental pass |
| `fix/social-admin-mobile-ux-2026-11-07` | `53571e379acc53aa79080246366f4382dfe23d76` | API inventory | Not re-compared in this supplemental pass |
| `fix/vercel-native-neon-api` | `ac21c3d0113d595ccb1dbec3dc381a8454b6d9f0` | API inventory | Not re-compared in this supplemental pass |
| `perf/enable-local-image-optimization-2026-11-20` | `c58959ead2d121ef0b0444e2a924170f52b655b9` | API inventory | Not re-compared in this supplemental pass |
| `recovery/phase1-history-architecture-2026-11-10` | `fa25c4b87e822a1bf6c012284082c67854efaaec` | API inventory | Not re-compared in this supplemental pass |
| `recovery/photos-indexability-rebased-2026-12-17` | `ba8561ea2c9a61b60dcac52a46be9012603f9a28` | API inventory | Not re-compared in this supplemental pass |
| `seo/indexing-readiness-audit-2026-12-05-prod-base` | `b45592da0392b1b366665ccbd50e5613d7abf08b` | API inventory | Not re-compared in this supplemental pass |
| `seo/indexing-readiness-audit-2026-12-05` | `b45592da0392b1b366665ccbd50e5613d7abf08b` | API inventory | Not re-compared in this supplemental pass |
| `seo/unified-personal-identity-2026-11-28` | `a20271790a0ca6d27b36e8e781764565493f0722` | API inventory | Not re-compared in this supplemental pass |
| `vercel/install-and-configure-vercel-w-g2dsx0` | `112d8f15ce6caec123ffb273b90f2a36a3d4fe7f` | API inventory | Not re-compared in this supplemental pass |
| `vercel/install-vercel-speed-insights-ym01ha` | `be8a9d1566ed056855fa90b59799fa8bc1ceef98` | API inventory | Not re-compared in this supplemental pass |


## 2026-12-18 latest comparison refresh

- Current main HEAD: 05c61ffa03c70fd621fda14bfe410cd6f956010e.
- Phase 0 evidence branch HEAD: b9de24d02b105dc07c653db6d03877466840fc02.
- GitHub compare result: diverged; 109 commits ahead / 2 behind; merge base 23854200ebc3eb8ae3a48abe0a213a1d1ac50af4; 19 changed files (18 Phase 0 evidence documents plus the narrowly scoped portrait test assertion correction).
- The two commits behind main are not silently incorporated. Review their exact changes and dependencies before any rebase or merge. The branch remains unmerged.
- The isolated Phase 2 branch remains outside the accepted execution sequence and must not be merged as Phase 0 work.
