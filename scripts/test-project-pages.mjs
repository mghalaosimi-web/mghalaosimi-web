import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { resolveLocalizedAlternates } from "../lib/seo-paths.mjs";

const root = process.cwd();
const publicRoot = path.join(root, "public");
const catalog = JSON.parse(readFileSync(path.join(publicRoot, "assets/projects/catalog.json"), "utf8"));
const registry = readFileSync(path.join(root, "data/projects.ts"), "utf8");
const detail = readFileSync(path.join(root, "app/projects/[slug]/ProjectDetailView.tsx"), "utf8");
const center = readFileSync(path.join(root, "app/projects/ProjectsCenterV2.tsx"), "utf8");
const organizationCenter = readFileSync(path.join(root, "app/organizations/OrganizationsDirectory.tsx"), "utf8");
const styles = readFileSync(path.join(root, "app/projects/projects-v2.css"), "utf8");
const nextConfig = readFileSync(path.join(root, "next.config.ts"), "utf8");
const capture = readFileSync(path.join(root, "scripts/capture-projects-center-v2.mjs"), "utf8");
const generator = readFileSync(path.join(root, "scripts/generate-project-pages.mjs"), "utf8");
const layout = readFileSync(path.join(root, "app/components/PublicDocument.tsx"), "utf8");
const englishIndex = readFileSync(path.join(root, "app/en/projects/page.tsx"), "utf8");
const englishDetail = readFileSync(path.join(root, "app/en/projects/[slug]/page.tsx"), "utf8");
assert.ok(!existsSync(path.join(root, "app/en/projects/[slug]/route.ts")), "Legacy English redirect handler must not shadow the native detail page.");
const sitemap = readFileSync(path.join(publicRoot, "sitemap.xml"), "utf8");

const registrySlugs = [...registry.matchAll(/slug:'([^']+)'/g)].map(match => match[1]);
const personalSlugs = ["waynah", "debwan-live", "yemen-ai", "mghal-content-os", "humanity-system", "mghal-digital-os", "nasr-market-pro", "focusflow", "mghal-digital-automation"];
const detailUsesCentralRegistry = detail.includes('projects as projectRegistry') && detail.includes('projectRegistry.map');
assert.equal(registrySlugs.length, 19, "The public project registry must contain nineteen approved records.");
assert.equal([...registry.matchAll(/createdAt:'\d{4}-\d{2}-\d{2}T[^']+'/g)].length, 19, "Every project must include a verified GitHub repository creation timestamp.");
assert.equal([...registry.matchAll(/updatedAt:'\d{4}-\d{2}-\d{2}T[^']+'/g)].length, 19, "Every project must include a verified GitHub repository update timestamp.");
assert.ok(detailUsesCentralRegistry, "Every project detail page must be generated from the central GitHub project registry.");
assert.deepEqual(catalog.projects.map(project => project.slug), registrySlugs, "Public JSON catalogue and TypeScript project registry must contain the same repository slugs.");
const detailRoute = readFileSync(path.join(root, "app/(ar)/projects/[slug]/page.tsx"), "utf8");
assert.ok(detailRoute.includes("generateStaticParams") && detailRoute.includes("generateMetadata"), "Project detail routes must be statically enumerable and metadata-aware.");
assert.ok(detail.includes("ProjectChapters") && detail.includes("p2-chapter") && detail.includes("chapterLabels"), "Every detail page must use the shared eight-chapter expandable structure.");
assert.ok(detail.includes("galleryBySlug") && detail.includes("p2-gallery-grid"), "Verified project interfaces must render in the shared detail gallery.");
assert.ok(detail.includes("previous") && detail.includes("next") && detail.includes("p2-project-pager"), "Project details must link to adjacent projects.");
assert.ok(detail.includes("application/ld+json") || detail.includes("application/ld+json"), "Project detail pages must expose JSON-LD structured data.");
assert.ok(layout.includes("SiteHeader") && layout.includes("MobileBottomNav"), "Project routes must inherit the shared site header and five-item mobile navigation from the root layout.");
assert.ok(englishIndex.includes("ProjectsPageView") && englishDetail.includes("'en'") && englishDetail.includes("generateProjectMetadata"), "English project listing and detail pages must have native App Router routes with forced English metadata.");
assert.ok(nextConfig.includes("async redirects()") && nextConfig.includes("permanent: true"), "Legacy project HTML routes must redirect permanently.");
assert.ok(nextConfig.includes("/projects/:slug/index.html") && nextConfig.includes("/projects/:slug.html"), "Legacy HTML paths must retain 301-compatible redirect rules.");
assert.ok(nextConfig.includes("al-manar-university-schedule-system"), "The requested Al-Manar project alias must redirect to its canonical slug.");
assert.ok(!nextConfig.includes("legacyStaticProjectSlugs") && !nextConfig.includes("legacyStaticProjectSlugs.flatMap"), "Project detail URLs must no longer be rewritten to legacy HTML.");
assert.ok(!generator.includes("writeFileSync(path.join(dest") && generator.includes("No legacy HTML pages are generated"), "The sitemap generator must not create project HTML files.");
const featuredMatch = center.match(/const featuredSlugs=\[([^\]]+)\]/);
assert.ok(featuredMatch, "Featured project ordering must be explicit.");
const featuredSlugs = [...featuredMatch[1].matchAll(/'([^']+)'/g)].map(match => match[1]);
assert.equal(personalSlugs.length, 9, "The personal project registry must contain nine projects.");
assert.deepEqual(featuredSlugs, personalSlugs, "Only personal-account projects must use featured cards on the Projects page.");
assert.ok(center.includes("personalProjects=projects.filter(project=>project.division==='personal')") && center.includes("personalProjects.filter("), "The Projects page must filter out organization-owned repositories.");
assert.ok(center.includes("p2-organization-index") && center.includes("organizations.map") && center.includes("p2-account-links"), "The Projects page must show account icons and a separate organization directory preview.");
assert.ok(!center.includes("p2-org-pair"), "The Projects page must not duplicate the organization logo pair showcase.");
assert.ok(registry.includes("name:'WAYNAH | وَيْنَه؟'") && registry.includes("name:'DEBWAN LIVE'") && registry.includes("name:'Yemen AI'") && registry.includes("name:'M.GH.AL Content Studio'"), "Featured projects must use the approved names.");
assert.ok(center.includes("p2-project-number") && center.includes("p2-plan-action") && center.includes("PROJECT IDENTITY") && center.includes("هوية المشروع"), "Featured cards must show their rank, one project identity label, and prominent project-plan action.");
assert.ok(center.includes("ProjectArtwork") && center.includes("projectVisuals") && center.includes("PROJECT IDENTITY") && center.includes("هوية المشروع"), "Every project card must use its own branded vector identity artwork.");
assert.ok(center.includes("not an application screenshot") && center.includes("ليست لقطة من واجهة التطبيق"), "Project artwork must not be misrepresented as a product screenshot.");
assert.ok(center.includes("waynah:{mark:") && center.includes("ciphersphere:{mark:") && center.includes("academicos:{mark:"), "Project artwork must include distinct identity marks across the full project registry.");
assert.ok(organizationCenter.includes("ProjectArtwork") && organizationCenter.includes("org-project-visual"), "Organization-owned projects must use the same branded artwork component as personal projects.");
assert.ok(styles.includes("org-project-visual") && styles.includes("grid-template-columns:minmax(104px,1fr) minmax(0,2fr)"), "Personal and organization project cards must share the one-third image / two-thirds content layout.");
assert.ok(styles.includes("@media(max-width:700px)") && styles.includes("grid-template-columns:minmax(88px,.9fr) minmax(0,2fr)") && styles.includes("grid-template-rows:minmax(210px,auto)"), "Tablet and mobile project cards must keep explicit artwork/content columns without creating an implicit blank grid column.");
assert.ok(center.includes("libraryTab") && center.includes("libraryTab==='projects'?\"p2-project-grid\":\"p2-repository-list\"") && center.includes("visibleLibraryItems=libraryItems") && center.includes("Share2") && center.includes("navigator.share"), "Project center must provide distinct project-card and compact repository-link views, while retaining sharing.");
assert.ok(center.includes("[p.name,p.label,p.summary,labelFor(p),summaryFor(p),statusFor(p),featuredTitle(p),...p.stack]"), "Project search must include localized English copy as well as the source registry.");
assert.ok(center.includes("href={projectPath(p.slug)}>{t.open}</Link>") && center.includes("p.readme"), "Library detail and README links must preserve the active locale route and open project documentation.");
assert.ok(center.includes("aria-pressed={category===item.id}") && center.includes("aria-pressed={onlySaved}"), "Project filters must expose their active state.");
assert.ok(center.includes("aria-pressed={libraryTab==="), "Project library tabs must expose their active state.");
assert.ok(capture.includes("WAYNAH") && capture.includes("matchingCard.first().waitFor") && capture.includes("English personal-project search, organization ownership listing, and locale-preserving navigation passed") && capture.includes("/en/projects/waynah") && capture.includes("organizations-directory.png"), "Responsive acceptance capture must verify personal-project search, organization ownership listing, and locale-preserving detail navigation.");
assert.ok(center.includes("try{localStorage.setItem("), "Local preference persistence must not break interactions when storage is unavailable.");
assert.ok(styles.includes("minmax(0,2fr) minmax(0,1fr)") && styles.includes("#0B1220") && styles.includes("#121C2E") && styles.includes("#D4AF37"), "Project cards must retain the 2/3-1/3 split template and navy/gold contrast tokens.");
assert.ok(existsSync(path.join(publicRoot, "assets/projects/project-placeholder.svg")), "The neutral project artwork fallback must exist.");

assert.equal(catalog.projects.length, 19, "The JSON project catalogue must contain all nineteen GitHub repositories.");
for (const project of catalog.projects) {
  assert.ok(project.slug && project.title?.ar && project.title?.en, "Catalogue projects need bilingual titles and stable slugs.");
  assert.ok(project.cover?.startsWith("/assets/projects/") && existsSync(path.join(publicRoot, project.cover.slice(1))), "Missing project cover: " + project.slug);
  assert.ok(Array.isArray(project.gallery), "Project gallery metadata must be an array.");
  for (const image of project.gallery) {
    assert.match(image.src, /^https:\/\//, "Gallery images must use HTTPS.");
    assert.ok(image.alt?.ar && image.alt?.en && image.caption?.ar && image.caption?.en, "Gallery images need bilingual alt text and captions.");
  }
  for (const locale of ["ar", "en"]) {
    const route = "/projects/" + project.slug;
    const url = (locale === "en" ? "/en" : "") + route;
    const alternate = resolveLocalizedAlternates(route, locale);
    assert.equal(alternate.canonical, url, "Project canonical mismatch: " + url);
    assert.ok(sitemap.includes("<loc>" + catalog.siteOrigin + url + "</loc>"), "Sitemap entry missing: " + url);
  }
}
for (const slug of registrySlugs) {
  const ar = resolveLocalizedAlternates("/projects/" + slug, "ar");
  const en = resolveLocalizedAlternates("/projects/" + slug, "en");
  assert.equal(ar.languages?.en, en.canonical, "Arabic route must expose its English alternate: " + slug);
  assert.equal(en.languages?.ar, ar.canonical, "English route must expose its Arabic alternate: " + slug);
}
assert.doesNotMatch(styles, /#(?:008000|00ff00|22c55e|16a34a|10b981|84cc16)/i, "Project V2 styles must not introduce green palette colors.");
assert.ok(styles.includes(".projects-v2 button:focus-visible") && styles.includes("prefers-reduced-motion:reduce"), "Project Center must provide keyboard focus and reduced-motion support.");
console.log("Project App Router tests passed: 19 total records, 9 personal projects in Projects, organization ownership separation, bilingual canonicals and sitemap parity.");
