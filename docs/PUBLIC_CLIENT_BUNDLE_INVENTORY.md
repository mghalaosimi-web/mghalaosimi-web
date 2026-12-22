# Client JavaScript bundle inventory

Run `npm run audit:client-bundle` after `npm run build`.

The script reads Next.js build manifests and emitted JavaScript under `.next/static/chunks`, reports the largest chunks and route-associated emitted bytes, and writes `artifacts/client-bundle-report.json` for CI artifact retention.

## Interpretation

- Sizes are uncompressed emitted file bytes, not Brotli/gzip transfer sizes.
- Manifest route associations may omit runtime-loaded dynamic chunks and third-party scripts.
- This is a repeatable source/build inventory, not a Lighthouse or DevTools network waterfall.
- Do not remove analytics, engagement, search, or service-worker behavior solely to reduce a bundle. Verify the feature's user value and deferred-loading behavior first.
- Capture the report against the exact commit SHA and compare like-for-like builds.
