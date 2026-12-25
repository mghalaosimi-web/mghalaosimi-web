import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const read = (path) => readFileSync(resolve(root, path), "utf8");
const layout = read("app/components/PublicDocument.tsx");
const inventory = read("docs/PUBLIC_CSS_CASCADE_INVENTORY.md");

const expectedImports = [
  "../globals.css",
  "../mghal-portfolio.css",
  "../certificates/certificate-ui.css",
  "../site-experience-v1.css",
  "../ecosystem-redesign.css",
  "../accessibility-contrast-fixes.css",
];
const actualImports = [...layout.matchAll(/^import\s+['"]([^'"]+\.css)['"];?$/gm)].map((match) => match[1]);
assert.deepEqual(actualImports, expectedImports, "Root stylesheet import order must match the documented cascade contract");

const linkedStyles = [...layout.matchAll(/<link\s+rel="stylesheet"\s+href="([^"]+\.css)"\s*\/>/g)].map((match) => match[1]);
assert.deepEqual(linkedStyles, ["/assets/design-tokens.css", "/assets/social-engagement.css"], "Linked public stylesheets must retain the documented order");

const localStyles = [
  ...expectedImports.map((path) => resolve(root, "app/components", path)),
  ...linkedStyles.map((path) => resolve(root, "public", path.replace(/^\//, ""))),
];
for (const path of localStyles) assert.ok(existsSync(path), "Root stylesheet is missing: " + path);

for (const path of localStyles) {
  const css = readFileSync(path, "utf8");
  const imports = [...css.matchAll(/@import\s+(?:url\()?['"]([^'"]+)['"]\)?\s*;/g)].map((match) => match[1]);
  for (const source of imports) {
    if (/^(?:https?:|data:|\/\/)/i.test(source)) continue;
    const resolved = resolve(dirname(path), source.split("?")[0]);
    assert.ok(existsSync(resolved), "Unresolved local CSS import " + source + " in " + path);
  }
}

assert.ok(inventory.includes("## 1. Root App Router load order"), "CSS ownership inventory must remain available");
assert.ok(inventory.includes("## 5. Required next-stage dependency audit"), "Selector-level audit gates must remain documented");
console.log("CSS cascade inventory passed: six ordered app stylesheets, two linked public stylesheets, all local imports resolved.");
