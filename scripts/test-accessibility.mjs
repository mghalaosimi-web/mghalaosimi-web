import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const source = readFileSync(new URL("../public/assets/accessibility.js", import.meta.url), "utf8");

function mount(lang = "ar", hasExistingSkipLink = false) {
  const listeners = new Map();
  const main = {
    id: "",
    attributes: {},
    focused: false,
    setAttribute(name, value) { this.attributes[name] = value; },
    removeAttribute(name) { delete this.attributes[name]; },
    focus(options) { this.focused = true; this.focusOptions = options; },
    scrollIntoView(options) { this.scrolled = true; this.scrollOptions = options; },
    addEventListener(type, callback) {
      const list = listeners.get(type) ?? [];
      list.push(callback);
      listeners.set(type, list);
    },
    dispatch(type) { for (const callback of listeners.get(type) ?? []) callback(); },
  };
  const firstChild = { nodeName: "HEADER" };
  const body = {
    firstChild,
    inserted: null,
    insertBefore(node, before) { this.inserted = { node, before }; },
  };
  const skipLink = {
    className: "skip-link",
    href: hasExistingSkipLink ? "#old-target" : "",
    textContent: hasExistingSkipLink ? "Existing skip link" : "",
    dataset: {},
    listeners: new Map(),
    addEventListener(type, callback) { this.listeners.set(type, callback); },
    dispatch(type) {
      const event = { defaultPrevented: false, preventDefault() { this.defaultPrevented = true; } };
      this.listeners.get(type)?.(event);
      return event;
    },
  };
  const document = {
    body,
    documentElement: { lang },
    querySelector(selector) {
      if (selector === "main") return main;
      if (selector === ".skip-link") return hasExistingSkipLink ? skipLink : null;
      return null;
    },
    createElement(tag) {
      assert.equal(tag, "a");
      return skipLink;
    },
  };
  vm.runInNewContext(source, { document, requestAnimationFrame(callback) { callback(); } });
  return { main, body, firstChild, skipLink };
}

function assertFocusBehavior(result) {
  const clickEvent = result.skipLink.dispatch("click");
  assert.equal(clickEvent.defaultPrevented, true);
  assert.equal(result.main.attributes.tabindex, "-1");
  assert.equal(result.main.focused, true);
  assert.equal(result.main.focusOptions.preventScroll, true);
  assert.equal(result.main.scrolled, true);
  assert.equal(result.main.scrollOptions.block, "start");
  result.main.dispatch("blur");
  assert.equal("tabindex" in result.main.attributes, false);
}

const ar = mount("ar");
assert.equal(ar.main.id, "main-content");
assert.equal(ar.skipLink.className, "skip-link");
assert.equal(ar.skipLink.href, "#main-content");
assert.equal(ar.skipLink.textContent, "تجاوز إلى المحتوى الرئيسي");
assert.equal(ar.body.inserted.node, ar.skipLink);
assert.equal(ar.body.inserted.before, ar.firstChild);
assert.equal(ar.skipLink.dataset.focusBound, "true");
assertFocusBehavior(ar);

const enExisting = mount("en", true);
assert.equal(enExisting.skipLink.href, "#main-content");
assert.equal(enExisting.skipLink.textContent, "Existing skip link");
assert.equal(enExisting.body.inserted, null);
assert.equal(enExisting.skipLink.dataset.focusBound, "true");
assertFocusBehavior(enExisting);


const credentialsPage = readFileSync(new URL("../app/credentials/CredentialsCenter.tsx", import.meta.url), "utf8");
const credentialData = readFileSync(new URL("../lib/credentials-data.ts", import.meta.url), "utf8");
const searchComponent = readFileSync(new URL("../app/components/SiteSearch.tsx", import.meta.url), "utf8");
const galleryPage = readFileSync(new URL("../app/photos/PhotosPageView.tsx", import.meta.url), "utf8");
const socialStyles = readFileSync(new URL("../public/assets/social-engagement.css", import.meta.url), "utf8");
const projectStyles = readFileSync(new URL("../app/projects/projects-v2.css", import.meta.url), "utf8");
const institutionStyles = readFileSync(new URL("../app/institutions/institutions.css", import.meta.url), "utf8");
const organizationStyles = readFileSync(new URL("../app/organizations/organizations.css", import.meta.url), "utf8");

assert.ok(
  credentialsPage.includes('role="img" aria-label={provider === "Cisco" ? "Cisco Networking Academy"'),
  "Cisco issuer artwork must expose its accessible image role on the wrapper.",
);
assert.ok(
  credentialData.includes("/assets/certificates/previews/1785613862401.png") && credentialData.includes("/assets/certificates/previews/emc-05.png") && !credentialData.includes("f71427766ef253271121310e5069e7744e9faa52"),
  "Credential previews must use verified local assets, not a stale commit.",
);
assert.match(
  searchComponent,
  /aria-label=\{isEn \? 'Search' : 'بحث'\}/,
  "Search button accessible name must match its visible localized label.",
);
assert.ok(
  searchComponent.includes('<kbd aria-hidden="true">Ctrl K</kbd>'),
  "The visual keyboard shortcut must not be appended to the search button accessible name.",
);
assert.ok(
  galleryPage.includes("color: 'var(--mghal-color-text, #EEE9DF)'"),
  "Gallery headings must inherit a light, readable color on the dark shell.",
);
assert.ok(
  galleryPage.includes("color: 'var(--mghal-color-focus, #D4AF37)'"),
  "Gallery home navigation link must use a readable light accent.",
);
assert.ok(
  socialStyles.includes('html[data-mghal-theme="dark"] .mghal-social-eyebrow') &&
  socialStyles.includes('color:var(--mghal-brand-gold,#B69A62)!important;'),
  "Social eyebrow must use the accessible gold token in the dark theme.",
);
assert.ok(
  socialStyles.includes('html[data-mghal-theme="dark"] .mghal-reaction-like') &&
  socialStyles.includes('color:#9BBCE0;'),
  "Reaction buttons must use a high-contrast foreground in the dark theme.",
);

function relativeLuminance(hex) {
  const values = hex.replace("#", "").match(/.{2}/g).map((part) => parseInt(part, 16) / 255);
  const channels = values.map((value) => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}
function contrastRatio(foreground, background) {
  const values = [relativeLuminance(foreground), relativeLuminance(background)].sort((a, b) => b - a);
  return (values[0] + 0.05) / (values[1] + 0.05);
}
assert.ok(contrastRatio("#B69A62", "#111B26") >= 4.5, "Dark social eyebrow accent must meet WCAG AA.");
assert.ok(contrastRatio("#9BBCE0", "#172431") >= 4.5, "Dark reaction button text must meet WCAG AA.");
assert.ok(contrastRatio("#EEE9DF", "#0B1117") >= 4.5, "Dark gallery heading text must meet WCAG AA.");
assert.ok(contrastRatio("#D4AF37", "#0B1117") >= 4.5, "Dark gallery link text must meet WCAG AA.");


const siteHeader = readFileSync(new URL("../app/components/SiteHeader.tsx", import.meta.url), "utf8");
assert.ok(
  siteHeader.includes("const localePathname = pathname === '/en' || pathname === '/en/'") &&
  siteHeader.includes("pathname.startsWith('/en/') ? pathname.slice(3) : pathname;"),
  "English route prefixes must be stripped before building the destination for either language switch.",
);
assert.ok(
  siteHeader.includes("encodeURIComponent(arDestination)") && siteHeader.includes("encodeURIComponent(enDestination)"),
  "Both AR and EN toggles must use their explicit localized destinations.",
);
function normalizeLocalePath(pathname) {
  return pathname === "/en" || pathname === "/en/" ? "/" : pathname.startsWith("/en/") ? pathname.slice(3) : pathname;
}
assert.equal(normalizeLocalePath("/en"), "/");
assert.equal(normalizeLocalePath("/en/"), "/");
assert.equal(normalizeLocalePath("/en/projects"), "/projects");
assert.equal(normalizeLocalePath("/en/projects/waynah"), "/projects/waynah");
assert.equal(normalizeLocalePath("/projects"), "/projects");


const storyViewer = readFileSync(new URL("../app/components/StoryViewer.tsx", import.meta.url), "utf8");
assert.match(storyViewer, /role="dialog" aria-modal="true"/, "Story viewer must expose a modal dialog.");
assert.match(storyViewer, /addEventListener\("focusin",containFocus,true\)/, "Focus entering outside the story dialog must be redirected inside.");
assert.match(storyViewer, /removeEventListener\("focusin",containFocus,true\)/, "The focus containment listener must be cleaned up.");
assert.match(storyViewer, /e\.key==="Escape".*onClose\(\)/s, "Escape must close the story viewer.");
assert.match(storyViewer, /returnFocusRef\.current\?\.focus\(\)/, "Closing the story viewer must restore focus.");
assert.match(storyViewer, /e\.shiftKey&&document\.activeElement===first/, "Shift+Tab must wrap from the first control.");
assert.match(storyViewer, /!dialogRef\.current\?\.contains\(document\.activeElement\)/, "Tab must recover if focus has escaped the dialog.");


assert.ok(
  projectStyles.includes(".projects-v2 .p2-actions>a,.projects-v2 .p2-actions>button") &&
  projectStyles.includes("min-width:44px") &&
  projectStyles.includes("min-height:44px") &&
  projectStyles.includes("height:44px") &&
  projectStyles.includes("row-gap:10px"),
  "Featured project actions must retain >=44px mobile hit areas and separation.",
);
assert.ok(
  institutionStyles.includes('html[data-mghal-theme="light"] .mghal-ip-breadcrumb{color:#475569;opacity:1}') &&
  institutionStyles.includes('html[data-mghal-theme="light"] .mghal-ip-breadcrumb>a{color:#475569}'),
  "Institution breadcrumbs must retain WCAG AA contrast in light mode without opacity reduction.",
);
assert.ok(
  organizationStyles.includes('html[data-mghal-theme="light"] .org-branch-project>small{color:#854400}'),
  "Organization project category labels must use a WCAG AA foreground in light mode.",
);
assert.ok(contrastRatio("#475569", "#FFFFFF") >= 4.5, "Institution breadcrumb text must meet WCAG AA.");
assert.ok(contrastRatio("#854400", "#FFFFFF") >= 4.5, "Organization category labels must meet WCAG AA.");

console.log("Accessibility tests passed (new and pre-existing localized skip links, keyboard focus, scroll, and tabindex cleanup).");
