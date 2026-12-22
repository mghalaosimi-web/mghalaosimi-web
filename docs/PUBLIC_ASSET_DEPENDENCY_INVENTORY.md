# Public asset dependency inventory

## Purpose

This inventory is generated from the current repository source. It is a safety gate before deprecating, moving, renaming, or consolidating any public asset. It does not authorize deletion.

## Run

```bash
npm run audit:public-assets
```

For a CI gate that fails when a discovered local asset path is missing:

```bash
node scripts/audit-public-asset-references.mjs --strict-missing
```

## Scope and interpretation

- Scans source and reference-bearing files under `app/`, `components/`, `lib/`, `scripts/`, `data/`, `public/`, and `docs/`.
- Enumerates files under `public/`.
- Collects literal public asset paths, common HTML `href/src/poster` references, local legacy HTML/CSS/JS/PDF/image/font references, and external HTTP(S) references.
- Reports resolved and unresolved local paths, unreferenced public files, and external URLs with their source owners.
- Dynamic path construction, CMS/database content, runtime-generated URLs, external inbound links, and references in excluded build/dependency directories cannot be proven by this static scan. Those require runtime crawl or external analytics evidence.
- An unreferenced file is not necessarily unused: it may be linked externally, referenced by content stored in the database, or assembled dynamically. Retain it until those consumers are checked.

## Change policy

1. Generate and archive the report against the exact candidate commit.
2. Investigate every unresolved local reference.
3. Classify unreferenced assets; do not delete solely because the static scan found no inbound reference.
4. Preserve legacy URLs or add an explicit redirect/compatibility mapping before any approved rename.
5. Re-run the route, sitemap, visual, and asset checks after changes.

## Evidence limitation

The script is implemented as a deterministic source-level inventory tool. A successful CI run, deployed crawl, and owner-approved legacy deprecation review are still required before this task can be marked verified.
