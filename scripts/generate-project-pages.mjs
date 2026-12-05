import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const root = process.cwd();
const publicRoot = path.join(root, "public");
const catalog = JSON.parse(readFileSync(path.join(publicRoot, "assets/projects/catalog.json"), "utf8"));
const origin = catalog.siteOrigin.replace(/\/$/, "");
const projectUrl = (project, locale) => origin + "/" + (locale === "en" ? "en/" : "") + "projects/" + project.slug;

let sitemap = readFileSync(path.join(publicRoot, "sitemap.xml"), "utf8");
for (const project of catalog.projects) {
  for (const locale of ["ar", "en"]) {
    const url = projectUrl(project, locale);
    if (!sitemap.includes("<loc>" + url + "</loc>")) {
      sitemap = sitemap.replace(
        "</urlset>",
        "  <url><loc>" + url + "</loc><lastmod>" + catalog.reviewedAt + "</lastmod><changefreq>monthly</changefreq><priority>0.7</priority></url>\n</urlset>"
      );
    }
  }
}

writeFileSync(path.join(publicRoot, "sitemap.xml"), sitemap, "utf8");
console.log("Updated sitemap for " + catalog.projects.length + " bilingual Next.js project routes. No legacy HTML pages are generated.");
