# M.GH.AL — Launch Schedule | Friday, 4 December 2026

**Timezone:** Yemen (UTC+03:00). **Release mode:** Human-operated; no automatic merge, no Prisma db push, no D1, no Render production dependency.

## Timetable

| Yemen time | Release gate |
|---|---|
| 08:00–08:20 | Preflight: current main, PR status, clean tree, latest CI |
| 08:20–08:45 | Review and manually merge PR #88 into main |
| 08:45–09:00 | Set PR #89 base to main; inspect full diff and checks |
| 09:00–09:40 | Neon Production backup, checksum, isolated restore verification |
| 09:40–10:00 | Review migration 0010 SQL; confirm additive-only scope |
| 10:00–10:20 | Apply 0010 to Neon Production; verify table, indexes, ledger |
| 10:20–10:40 | Recheck and manually merge PR #89 |
| 10:40–11:10 | Verify Vercel Production deployment and merged commit |
| 11:10–11:40 | HTTP smoke tests: 9 legacy paths + diaries + certificate detail + sitemap + robots |
| 11:40–12:00 | Submit official sitemap in Google Search Console; inspect sample URLs |
| 12:00–12:15 | Record SHAs, DB verification, deployment, HTTP and GSC evidence |

## 1. Preflight — 08:00

~~~bash
git clone https://github.com/mghalaosimi-web/mghalaosimi-web.git
cd mghalaosimi-web
git fetch --all --prune
git switch main
git pull --ff-only origin main
git status --short --branch
gh pr view 88 --json state,mergedAt,baseRefName,headRefName,mergeable,statusCheckRollup
gh pr view 89 --json state,mergedAt,baseRefName,headRefName,mergeable,statusCheckRollup
~~~

Require a clean tree, PR #88 open/mergeable, PR #89 open, and latest required checks green. Historical reports are not sufficient evidence.

## 2. Merge PR #88 — 08:20

~~~bash
gh pr diff 88
gh pr checks 88
gh pr view 88 --web
~~~

After human approval, merge through GitHub or run:

~~~bash
gh pr merge 88 --merge
git switch main
git pull --ff-only origin main
git log -1 --oneline
~~~

Do not continue unless PR #88 is merged into main.

## 3. Change PR #89 base — 08:45

~~~bash
gh pr edit 89 --base main
gh pr view 89 --json baseRefName,headRefName,mergeable,commits,files
gh pr diff 89
gh pr checks 89
~~~

Confirm baseRefName is main. Inspect every changed file. Phase 4 changes must arrive through main; PR #89 should contain only intended Phase 5 and SEO work. Resolve conflicts in a reviewed feature-branch commit. Never force-push or auto-merge.

## 4. Neon recovery point — 09:00

Use a dedicated operator workstation. Set NEON_PROD_DATABASE_URL securely; never paste credentials into chat, shell history, CI logs, or this document.

~~~bash
set -euo pipefail
: "$NEON_PROD_DATABASE_URL"
mkdir -p backups
BACKUP="backups/mghal-neon-prod-before-0010-$(date -u +%Y%m%dT%H%M%SZ).dump"
pg_dump --format=custom --no-owner --no-privileges "$NEON_PROD_DATABASE_URL" --file "$BACKUP"
pg_restore --list "$BACKUP" > "$BACKUP.toc"
sha256sum "$BACKUP" | tee "$BACKUP.sha256"
test -s "$BACKUP"
~~~

Restore the dump into a newly created isolated Neon branch/database, never Production. Set NEON_RESTORE_TEST_URL to that isolated target:

~~~bash
: "$NEON_RESTORE_TEST_URL"
pg_restore --no-owner --no-privileges --exit-on-error --dbname="$NEON_RESTORE_TEST_URL" "$BACKUP"
psql "$NEON_RESTORE_TEST_URL" -v ON_ERROR_STOP=1 -c "SELECT current_database(), count(*) FROM information_schema.tables WHERE table_schema='public';"
~~~

Confirm representative application tables are readable. Keep the backup and checksum under the normal retention policy.

## 5. Review and apply migration 0010 — 09:40–10:20

~~~bash
git switch main
git pull --ff-only origin main
git show origin/feat/phase-5-daily-diaries:mghal-backend/postgres/0010_daily_posts.sql
~~~

Confirm the SQL contains only the intended additive daily_posts table, two indexes, and idempotent migration-ledger entry. Apply once:

~~~bash
psql "$NEON_PROD_DATABASE_URL" -v ON_ERROR_STOP=1 --single-transaction --file mghal-backend/postgres/0010_daily_posts.sql
~~~

Verify:

~~~sql
SELECT to_regclass('public.daily_posts') AS daily_posts_table;
SELECT indexname FROM pg_indexes WHERE schemaname='public' AND tablename='daily_posts' ORDER BY indexname;
SELECT * FROM public._mghal_migrations WHERE id='0010_daily_posts';
~~~

Expected: table exists, both expected indexes exist, and the ledger row exists. Compare index names and ledger schema against the SQL file. Do not insert production sample content as a smoke test.

## 6. Merge PR #89 — 10:20

~~~bash
gh pr checks 89
gh pr view 89 --json baseRefName,headRefName,mergeable,statusCheckRollup
gh pr diff 89
~~~

Human approval is mandatory. Require base main, reviewed diff, green checks, and successful migration verification. Then:

~~~bash
gh pr merge 89 --merge
git switch main
git pull --ff-only origin main
git log -1 --oneline
~~~

## 7. Vercel Production — 10:40

In the Vercel project dashboard, verify the Production deployment uses the just-merged main commit and is Ready. Do not promote an unrelated preview or deploy an older commit. If Vercel returns 402 api-deployments-free-per-day, pause here and do not claim deployment or live route verification.

## 8. HTTP smoke tests — 11:10

~~~bash
set -euo pipefail
BASE="https://mghalaosimi-web.vercel.app"
for path in / /about /skills /projects /labs /research /certificates /photos /contact /diaries /sitemap.xml /robots.txt; do
  code="$(curl -LsS -o /dev/null -w '%{http_code}' "$BASE$path")"
  printf '%-24s %s\n' "$path" "$code"
  test "$code" = "200"
done
~~~

Get a real slug from certificate data; never test the placeholder literally:

~~~bash
CERT_SLUG="cisco-01"
curl -fsS -o /dev/null -w "/certificates/$CERT_SLUG %{http_code}\n" "$BASE/certificates/$CERT_SLUG"
curl -fsS "$BASE/robots.txt"
curl -fsS "$BASE/sitemap.xml" | grep -E '(/diaries|/certificates/)'
~~~

The /certificates archive route is a permanent redirect to /credentials; the smoke-test loop follows redirects. Confirm the detail route returns 200; inspect canonical/metadata, robots directives, sitemap reference, XML validity, and that only canonical public URLs are listed.

## 9. Google Search Console — 11:40

1. Open the verified property for mghalaosimi-web.vercel.app.
2. In Sitemaps submit https://mghalaosimi-web.vercel.app/sitemap.xml.
3. Record submission status, Last read, Discovered pages, and fetch/parse errors.
4. Inspect /diaries and one real /certificates/[slug] URL. Request indexing only after confirming 200, canonical, and indexable status.
5. Sitemap submission is not proof of indexing or ranking.

## Stop conditions

- Before migration: if any gate fails, stop; Production DB remains unchanged.
- Migration error: stop, preserve the exact error and transaction result; do not improvise DDL or drop objects.
- After migration but before PR #89 merge: retain the additive table and ledger entry while investigating.
- Vercel failure: retain the last known-good Production deployment; rollback only with identified deployment and operator approval.
- SEO issue: fix source, redeploy, and re-inspect; do not remove canonicals or repeatedly resubmit.

## Release record

- PR #88 merge commit:
- PR #89 base confirmed as main:
- PR #89 merge commit:
- Neon backup filename and SHA-256:
- Isolated restore verification:
- daily_posts table/index/ledger verification:
- Vercel Production URL and commit:
- HTTP smoke-test results:
- Search Console status / Last read / Discovered pages:
- Outstanding warnings and owner:
