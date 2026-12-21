# Public media inventory and responsive delivery policy

## Inventory

Run `npm run audit:media-assets` to emit a machine-readable report of every public image, vector, icon and PDF. The report includes byte size and dimensions when the file format permits safe header parsing, plus the 30 largest assets.

Supported dimension extraction: PNG, JPEG, GIF, SVG and common WebP encodings. PDF files are measured by bytes; this script does not rasterize or modify them. AVIF and ICO dimensions may remain unknown where their headers are not covered.

## Delivery policy

- Preserve original source images and PDFs; never overwrite an original as part of optimization.
- Use Next.js `Image` for raster gallery/content imagery where applicable, with accurate `sizes` and either intrinsic dimensions or a stable `fill` container.
- Keep non-critical gallery images lazy by default; reserve `priority` for verified above-the-fold LCP candidates only.
- Keep PDF/document originals as direct links unless a user explicitly opens a preview; do not load a document viewer in the initial route bundle.
- Generate derivatives only after reviewing dimensions, crop fidelity, transparency, color and source rights. Do not bulk-recompress identity portraits or certificate originals.
- A source inventory is not a browser waterfall: transfer bytes, CDN cache behavior, LCP and CLS still require deployed measurements.

## Limits

The report measures repository assets, not remote images, database media, third-party embeds or generated Next.js optimizer variants. It does not authorize asset deletion or replacement.
