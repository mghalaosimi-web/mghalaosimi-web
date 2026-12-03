# Testing Report

- Audit date: 2026-12-03
- Scope: GitHub Actions quality CI, Vercel Production, Search Console, Neon read-only inspection, and repository audits.

## Release and CI

- PR #80 was merged; application-code release: `cfd1175e272cefefbc5398f4a60833eb3496be60`.
- Production deployment: `dpl_6bZW1MMvpsM4fciXG5ZAj9GoCVmk`, state READY, official alias attached.
- Quality workflow: run `47161952794` — success.
- Production live verification workflow: run `47161952653` — success.
- Main HEAD subsequently advanced to `60da3d39fd6dd8e771a96eb3c6f448ea7c8977fe` with a documentation-only commit. The latest Vercel Production deployment for that commit is READY; it does not change the application-code release.

## Live Production checks — 2026-12-03

The authenticated Vercel fetch integration returned HTTP 200 for:

- `/`
- `/photos`
- `/sitemap.xml`
- `/robots.txt`
- `/api/ready`

The `/api/ready` body reported `status: ready` and `database: connected`. The robots file allows crawling and declares the official sitemap URL. The sitemap contains 66 URL locations, includes `/photos` and `/labs`, and excludes `/profile` and `/en/profile`.

The four legacy profile variants resolve to the appropriate localized homepage canonical in the release verification. The Vercel fetch integration follows same-origin redirects and reports the final 200 response; it did not expose intermediate status/Location headers. Automated route/configuration tests assert the permanent redirect behavior.

## Search Console

Property: `https://mghalaosimi-web.vercel.app/`.

- Google knows the sitemap URL `https://mghalaosimi-web.vercel.app/sitemap.xml`.
- Last submission: 2026-11-20.
- Last download: 2026-11-29T13:20:55Z — before the 2026-12-03 Production release.
- Google reports 68 submitted web URLs and 25 image entries, with zero processing errors and zero warnings. The sitemap has not yet been re-downloaded after this release.
- Homepage: Submitted and indexed; last crawl 2026-12-01T11:22:15Z; Google canonical is the homepage.
- `/profile`: still Submitted and indexed with Google and user canonicals pointing to `/profile`; last crawl 2026-12-01T23:10:00Z. This crawl predates the release redirects.
- `/photos` and `/labs`: URL is unknown to Google; inspection has no page fetch, robots, or indexing verdict because Google has not inspected these URLs yet.
- Search Console is read-only through the connected integration. Sitemap resubmission and Request Indexing were not performed.

## Neon read-only inspection

- Production public application tables: 29.
- `public._mghal_migrations`: nine applied ledger rows, IDs 0001–0009.
- Backup branch `phase1-pre-migration-backup-2026-11-21` currently reports state READY. No restore was attempted.
- No Production SQL write, migration, or data mutation was performed.

## Credentials, skills, and media

- Native credentials page: 26 records (14 Cisco, 6 Edraak, 1 OpenJS JSNAD, 5 EMC Shiraa).
- Skills page: 34 technologies/practices across five domains.
- Photo gallery: 12 referenced image files exist and each has Arabic/English alt text.
- Repository tree shows 12 distinct blob SHAs for those 12 gallery files; this rules out exact byte-identical duplicates only, not visual similarity.
- Human visual review and issuer-side verification for three Cisco records without individual Credly badge image/verification fields remain open.

## Limitations and outstanding tests

- No authenticated interactive browser session or mobile device viewport was available for a full visual/console/network acceptance pass in this audit.
- Core Web Vitals field data and a current lab performance profile were not obtained.
- Search Console does not expose the full Page Indexing URL inventory through the connected read-only methods.
- Production business write paths were not tested with disposable records.
- Render dependencies, DNS traffic, and rollback reliance still need explicit verification before retirement.

No secret values were read, no environment variables were changed, and no Production database writes or migrations were performed.
