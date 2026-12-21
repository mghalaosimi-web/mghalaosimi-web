import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolveLocalizedAlternates } from "../lib/seo-paths.mjs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const header = read("../app/components/SiteHeader.tsx");
const inventory = read("../docs/PUBLIC_ROUTE_INVENTORY.md");
const middleware = read("../middleware.ts");

const primary = ["/", "/about", "/skills", "/projects", "/research", "/contact"];
const secondary = ["/posts", "/organizations", "/institutions", "/labs", "/credentials", "/photos", "/diaries"];
const linksDeclaration = header.match(/const links = \[([\s\S]*?)\n\];/);
assert.ok(linksDeclaration, "SiteHeader must declare its canonical navigation links");
const declaredLinks = [...linksDeclaration[1].matchAll(/href:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]);
assert.deepEqual(declaredLinks, [...primary, ...secondary], "Header links must preserve the documented primary and More order");

const primaryFilter = header.match(/links\.filter\(\(item\) => \[([^\]]+)\]\.includes\(item\.href\)\)/);
assert.ok(primaryFilter, "Primary navigation filter must remain explicit");
const primaryFilterLinks = [...primaryFilter[1].matchAll(/['"]([^'"]+)['"]/g)].map((match) => match[1]);
assert.deepEqual(primaryFilterLinks, primary, "Primary navigation must contain exactly the six documented routes");

const menuFilters = [...header.matchAll(/links\.filter\(\(item\) => \[([^\]]+)\]\.includes\(item\.href\)\)\.map\(\(item\) => \{/g)];
assert.equal(menuFilters.length, 2, "Header must render exactly two explicit navigation groups");
const secondaryFilterLinks = [...menuFilters[1][1].matchAll(/['"]([^'"]+)['"]/g)].map((match) => match[1]);
assert.deepEqual(secondaryFilterLinks, secondary, "More navigation must contain exactly the seven documented destinations");

const swipeDeclaration = header.match(/const swipeLinks = links\.filter\(\(item\) => \[([^\]]+)\]\.includes\(item\.href\)\)/);
assert.ok(swipeDeclaration, "Swipe destinations must be explicitly allow-listed");
const swipeLinks = [...swipeDeclaration[1].matchAll(/['"]([^'"]+)['"]/g)].map((match) => match[1]);
assert.deepEqual(swipeLinks, primary, "Page swipes must traverse only the six primary destinations");

const routeFiles = [
  "../app/page.tsx",
  "../app/about/page.tsx",
  "../app/skills/page.tsx",
  "../app/projects/page.tsx",
  "../app/projects/[slug]/page.tsx",
  "../app/research/page.tsx",
  "../app/contact/page.tsx",
  "../app/posts/page.tsx",
  "../app/posts/[slug]/page.tsx",
  "../app/organizations/page.tsx",
  "../app/organizations/[slug]/page.tsx",
  "../app/organizations/edunivora/page.tsx",
  "../app/institutions/page.tsx",
  "../app/labs/page.tsx",
  "../app/credentials/page.tsx",
  "../app/credentials/[slug]/page.tsx",
  "../app/certificates/page.tsx",
  "../app/certificates/[slug]/page.tsx",
  "../app/photos/page.tsx",
  "../app/diaries/page.tsx",
  "../app/diaries/[slug]/page.tsx",
  "../app/en/projects/page.tsx",
  "../app/en/projects/[slug]/page.tsx",
  "../app/en/diaries/[slug]/page.tsx",
  "../app/api/[...path]/route.ts",
];
for (const routeFile of routeFiles) {
  assert.ok(existsSync(new URL(routeFile, import.meta.url)), `Documented route owner is missing: ${routeFile}`);
}

assert.ok(inventory.includes("## 1. Route ownership"), "The source-backed route inventory must exist");
assert.ok(middleware.includes("pathname.startsWith('/en/')"), "English prefixed routes must be handled by locale middleware");
assert.ok(middleware.includes("NextResponse.rewrite(destination"), "English prefixed routes must rewrite to their shared locale-aware page owner");
assert.ok(middleware.includes("setEnglishLocale("), "English rewrites must persist the locale cookie for server-rendered content");
assert.equal(resolveLocalizedAlternates("/", "en").canonical, "/en");
assert.equal(resolveLocalizedAlternates("/certificates", "en").canonical, "/en/credentials");
assert.equal(resolveLocalizedAlternates("/profile", "ar").canonical, "/");
assert.equal(resolveLocalizedAlternates("/projects/waynah", "en").canonical, "/en/projects/waynah");
assert.equal(resolveLocalizedAlternates("/diaries/example-entry", "en").canonical, "/en/diaries/example-entry");

console.log(`Public route inventory passed: ${routeFiles.length} route files, ${primary.length} primary destinations, ${secondary.length} More destinations, and ${swipeLinks.length} swipe destinations.`);
