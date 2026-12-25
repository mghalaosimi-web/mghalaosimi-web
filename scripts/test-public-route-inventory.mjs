import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolveLocalizedAlternates } from "../lib/seo-paths.mjs";

const read = (path) => readFileSync(new URL(path, import.meta.url), "utf8");
const header = read("../app/components/SiteHeader.tsx");
const mobile = read("../app/components/MobileBottomNav.tsx");
const inventory = read("../docs/PUBLIC_ROUTE_INVENTORY.md");
const middleware = read("../middleware.ts");

const topRoutes = ["/", "/about", "/projects", "/credentials", "/institutions", "/organizations", "/edunivora", "/research", "/skills", "/labs"];
const bottomRoutes = ["/", "/diaries", "/posts", "/photos", "/contact"];

const linksDeclaration = header.match(/const links = \[([\s\S]*?)\n\];/);
assert.ok(linksDeclaration, "SiteHeader must declare its top navigation links");
const declaredTopLinks = [...linksDeclaration[1].matchAll(/href:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]);
assert.deepEqual(declaredTopLinks, topRoutes, "Top navigation must contain exactly the ten requested destinations in order");

const primaryDeclaration = header.match(/const primaryRoutes = \[([^\]]+)\]/);
assert.ok(primaryDeclaration, "The top navigation route allow-list must remain explicit");
const primaryFilterLinks = [...primaryDeclaration[1].matchAll(/['"]([^'"]+)['"]/g)].map((match) => match[1]);
assert.deepEqual(primaryFilterLinks, topRoutes, "The top navigation allow-list must match the ten requested destinations");

const swipeDeclaration = header.match(/const swipeLinks = links\.filter\(\(item\) => primaryRoutes\.includes\(item\.href\)\)/);
assert.ok(swipeDeclaration, "Swipe destinations must be derived from the explicit top navigation allow-list");
assert.ok(header.includes("data-horizontal-scroll"), "The top navigation must expose its horizontal scroll region");
assert.ok(!header.includes("mghal-nav-more") && !header.includes("moreRoutes") && !header.includes("moreOpen"), "No More dropdown may remain in the header");

const bottomDeclaration = mobile.match(/const items: Item\[\] = \[([\s\S]*?)\n\];/);
assert.ok(bottomDeclaration, "MobileBottomNav must declare its five destinations");
const declaredBottomLinks = [...bottomDeclaration[1].matchAll(/href:\s*['"]([^'"]+)['"]/g)].map((match) => match[1]);
assert.deepEqual(declaredBottomLinks, bottomRoutes, "Bottom navigation must contain exactly the five requested destinations in order");
assert.ok(!mobile.includes("حساب الزائر") && !mobile.includes("UserRound"), "The visitor account placeholder must not appear");

const routeFiles = [
  "../app/HomePageArabic.tsx",
  "../app/about/AboutPageView.tsx",
  "../app/skills/SkillsPageView.tsx",
  "../app/projects/ProjectsPageView.tsx",
  "../app/projects/[slug]/ProjectDetailView.tsx",
  "../app/research/ResearchPageView.tsx",
  "../app/contact/ContactPageView.tsx",
  "../app/posts/PostsPageView.tsx",
  "../app/posts/PostDetailView.tsx",
  "../app/organizations/OrganizationsPageView.tsx",
  "../app/organizations/[slug]/OrganizationDetailView.tsx",
  "../app/(ar)/organizations/edunivora/page.tsx",
  "../app/edunivora/EduNivoraPageView.tsx",
  "../app/institutions/InstitutionsPageView.tsx",
  "../app/labs/LabsPageView.tsx",
  "../app/credentials/CredentialsPageView.tsx",
  "../app/credentials/CredentialDetailView.tsx",
  "../app/(ar)/certificates/page.tsx",
  "../app/(ar)/certificates/[slug]/page.tsx",
  "../app/photos/PhotosPageView.tsx",
  "../app/diaries/DiariesPageView.tsx",
  "../app/(ar)/diaries/[slug]/page.tsx",
  "../app/en/projects/page.tsx",
  "../app/en/projects/[slug]/page.tsx",
  "../app/en/diaries/[slug]/page.tsx",
  "../app/api/[...path]/route.ts",
];
for (const routeFile of routeFiles) {
  assert.ok(existsSync(new URL(routeFile, import.meta.url)), `Documented route owner is missing: ${routeFile}`);
}

assert.ok(inventory.includes("## 1. Route ownership"), "The source-backed route inventory must exist");
assert.ok(inventory.includes("### Top navigation — ten direct destinations"), "The route inventory must document the ten direct top destinations");
assert.ok(inventory.includes("### Mobile bottom navigation — five destinations"), "The route inventory must document the five bottom destinations");
assert.ok(!inventory.includes("More dropdown"), "The route inventory must not describe a removed More dropdown");

assert.ok(middleware.includes("pathname.startsWith('/en/')"), "English prefixed routes must be handled by locale middleware");
assert.ok(!middleware.includes("NextResponse.rewrite(destination"), "Static-First /en/* routes must serve explicit app/en/* pages instead of rewriting to Arabic pages");
assert.ok(!middleware.includes("setEnglishLocale("), "Static-First /en/* HTML responses must not emit Set-Cookie");
assert.equal(resolveLocalizedAlternates("/", "en").canonical, "/en");
assert.equal(resolveLocalizedAlternates("/certificates", "en").canonical, "/en/credentials");
assert.equal(resolveLocalizedAlternates("/edunivora", "en").canonical, "/en/edunivora");
assert.equal(resolveLocalizedAlternates("/profile", "ar").canonical, "/");
assert.equal(resolveLocalizedAlternates("/projects/waynah", "en").canonical, "/en/projects/waynah");
assert.equal(resolveLocalizedAlternates("/diaries/example-entry", "en").canonical, "/en/diaries/example-entry");

console.log(`Public route inventory passed: ${routeFiles.length} route files, ${topRoutes.length} top destinations, and ${bottomRoutes.length} bottom destinations.`);
