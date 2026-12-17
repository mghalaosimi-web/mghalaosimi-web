import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const header = readFileSync(new URL("../app/components/SiteHeader.tsx", import.meta.url), "utf8");
const englishHome = readFileSync(new URL("../app/HomePageEnglish.tsx", import.meta.url), "utf8");
const mobileNav = readFileSync(new URL("../app/components/MobileBottomNav.tsx", import.meta.url), "utf8");
const storyRail = readFileSync(new URL("../app/diaries/StoryRail.tsx", import.meta.url), "utf8");
const storyViewer = readFileSync(new URL("../app/components/StoryViewer.tsx", import.meta.url), "utf8");
const diaries = readFileSync(new URL("../app/diaries/DiariesExperience.tsx", import.meta.url), "utf8");
const layoutSource = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
const shell = readFileSync(new URL("../app/mghal-portfolio.css", import.meta.url), "utf8");
const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../public/assets/design-tokens.css", import.meta.url), "utf8");
const legacyNav = readFileSync(new URL("../public/assets/section-rail.js", import.meta.url), "utf8");
const legacyCss = readFileSync(new URL("../public/assets/section-rail.css", import.meta.url), "utf8");

const routes = ["/", "/about", "/skills", "/projects", "/organizations", "/labs", "/research", "/credentials", "/photos", "/diaries", "/contact"];
for (const route of routes) {
  assert.ok(header.includes(`href: '${route}'`), `Navigation is missing route ${route}`);
}
assert.ok(header.includes("aria-current={active ? 'page' : undefined}"), "The active route must be exposed accessibly.");
assert.ok(header.includes("useRouter"), "Swipe navigation must use Next.js client routing.");
assert.ok(header.includes("touchstart") && header.includes("touchend"), "Horizontal swipe listeners are required.");
assert.ok(header.includes("Math.abs(dx) < 72"), "A deliberate horizontal swipe threshold is required.");
assert.ok(header.includes("Math.abs(dx) < Math.abs(dy) * 1.35"), "Vertical scrolling must not trigger route navigation.");
assert.ok(header.includes("isEn ? dx < 0 : dx > 0"), "Swipe direction must respect RTL/LTR reading direction.");
assert.ok(header.includes("a,button,input,textarea,select"), "Interactive controls must be excluded from swipe navigation.");
assert.ok(header.includes("dialog,[role=\"dialog\"]") && header.includes(".project-modal"), "Dialogs and project detail overlays must be excluded from swipe navigation.");
assert.ok(header.includes("video,audio,canvas,img"), "Media surfaces must not trigger page swipes.");
assert.ok(header.includes("touch.clientX < 20"), "System edge-swipe gestures must be preserved.");
assert.ok(header.includes("touchcancel"), "Cancelled touch gestures must reset swipe state.");
assert.ok(header.includes("scrollIntoView"), "The active route must be brought into view inside the horizontal rail.");
assert.ok(header.includes("<SiteSearch isEn={isEn}/>"), "The shared shell must expose site search.");
assert.ok(!header.includes("mghal-menu-toggle"), "The old expanding mobile menu must not return.");

assert.ok(shell.includes("position:sticky"), "The site header must remain pinned while scrolling.");
assert.ok(shell.includes("overflow-x:auto"), "The navigation rail must scroll horizontally.");
assert.ok(shell.includes("touch-action:pan-x"), "The rail must accept horizontal touch scrolling.");
assert.ok(shell.includes("position:static!important"), "The mobile navigation must not become a floating drawer.");
assert.ok(shell.includes("min-width:max-content!important"), "Navigation labels must retain intrinsic width.");

assert.ok(shell.includes('grid-template-areas:"brand language search cta" "nav nav nav nav"'), "Mobile navigation must occupy a visible second row rather than a hidden drawer.");
assert.ok(shell.includes("display:flex!important"), "The mobile navigation rail must remain visible.");
assert.ok(shell.includes("flex-direction:row!important"), "The mobile navigation rail must stay horizontal.");
assert.ok(shell.includes("overflow-y:hidden!important"), "The rail must not introduce vertical overflow.");
assert.ok(header.includes("data-horizontal-scroll"), "The navigation rail must be identified as a native horizontal scroll surface.");
assert.ok(layout.includes("dir={isEn?'ltr':'rtl'}"), "The global document direction must follow the selected locale.");
assert.ok(shell.includes("prefers-reduced-motion:reduce"), "Reduced-motion support is required.");
assert.ok(shell.includes(":focus-visible"), "Visible keyboard focus styling is required.");

const legacySiteScript = readFileSync(new URL("../public/assets/site.js", import.meta.url), "utf8");
assert.ok(legacySiteScript.includes('script.src = "/assets/section-rail.js"'), "The legacy runtime must load the shared section-rail navigation adapter.");
assert.ok(!legacySiteScript.includes("const items = english"), "The legacy runtime must not independently rebuild navigation; section-rail.js is the single owner.");
assert.ok(!legacySiteScript.includes("nav-resume"), "The legacy runtime must not inject a résumé CTA into the global navigation.");

for (const [name, value] of [
  ["--mghal-brand-navy", "#0B1220"],
  ["--mghal-brand-blue", "#315A85"],
  ["--mghal-brand-gold", "#D4AF37"],
  ["--mghal-state-success", "#5AAB84"],
  ["--mghal-state-danger", "#D06D6D"],
]) {
  assert.ok(tokens.includes(`${name}: ${value};`), `The shared ${name} token is required.`);
}
assert.ok(layout.includes('<SiteHeader isEn={isEn}/>'), "The shared navigation must be mounted globally.");

assert.ok(legacyNav.includes("nav.querySelector('.navlinks, .links, .cert-nav-links')"), "Legacy Arabic/English pages must reuse their existing header navigation.");
assert.ok(legacyNav.includes("aria-current"), "Legacy routes must expose the active navigation item.");
assert.ok(legacyNav.includes("scrollIntoView"), "Legacy active navigation items must remain visible.");
assert.ok(legacyNav.includes("nav.querySelector(\".nav-resume\")?.remove()"), "Legacy résumé links must not be duplicated outside the horizontal rail.");
assert.ok(legacyNav.includes("anchor.remove()"), "Legacy locale links must be normalized into the shared rail.");
assert.ok(legacyNav.includes("mghalHorizontalNav"), "Legacy pages must mark the horizontal navigation adapter.");
for (const route of ["/about", "/skills", "/projects", "/organizations", "/labs", "/research", "/credentials", "/photos", "/diaries", "/contact"]) {
  assert.ok(legacyNav.includes(`'${route}'`), `Legacy navigation must include official route ${route}.`);
}
for (const obsolete of ["/profile", "/resume", "/showcase", "/achievements", "/knowledge"]) {
  assert.ok(!legacyNav.includes(`'${obsolete}'`), `Legacy global navigation must not advertise obsolete top-level route ${obsolete}.`);
}
assert.ok(!legacyNav.includes("document.body.append(rail,mobile)"), "The former fixed sidebar must not be recreated.");
assert.ok(legacyCss.includes("position:sticky!important"), "Legacy page headers must remain sticky.");
assert.ok(legacyCss.includes("overflow-x:auto!important"), "Legacy section navigation must scroll horizontally.");
assert.ok(legacyCss.includes("touch-action:pan-x"), "Legacy navigation must support horizontal touch scrolling.");
assert.ok(legacyCss.includes("prefers-reduced-motion:reduce"), "Legacy navigation must respect reduced motion.");
assert.ok(legacyCss.includes(".site-menu-button") && legacyCss.includes("display:none!important"), "The expanding mobile menu must remain disabled.");

assert.ok(header.includes("const localizedLinks = links.map((item) => ({") && header.includes("href: isEn ? `/en${item.href === '/' ? '' : item.href}` : item.href"), "Every English navigation destination must retain its /en locale prefix.");
assert.ok(header.includes("localizedLinks.findIndex((item) => pathname === item.href)") && header.includes("router.push(localizedLinks[nextIndex].href)"), "Active route and swipe navigation must use locale-preserving destinations.");
assert.ok(header.includes("href={isEn ? '/en' : '/'}") && header.includes("{localizedLinks.map((item) => {"), "The English logo and visible navigation must remain inside the English route tree.");

for (const route of ["/en/projects", "/en/about", "/en/skills", "/en/credentials", "/en/contact"]) {
  assert.ok(englishHome.includes('href="' + route + '"'), "English homepage CTA must retain locale route " + route + ".");
}
assert.ok(englishHome.includes("href={'/en/projects/'+project.slug}"), "Featured project links must retain the English locale.");

assert.ok(mobileNav.includes("localizedHref(href)") && mobileNav.includes("const localizedHref = (href: string) => isEn"), "The mobile bottom navigation must retain the English locale.");
assert.ok(storyRail.includes('href={en?"/en/diaries":"/diaries"}'), "The English story rail must link to English diaries.");
assert.ok(storyViewer.includes("localizedPath(item.detailUrl)") && storyViewer.includes("localizedPath(item.shareUrl||\"/diaries\")"), "Story detail and share links must preserve the selected locale.");
assert.ok(diaries.includes("localizedPath(\"/diaries\",en)") && diaries.includes("localizedPath(post.projectUrl,en)") && diaries.includes("localizedPath(\"/certificates\",en)"), "Diary story, share, and project destinations must preserve the selected locale.");
assert.ok(layoutSource.includes("const localizedPath=(path:string)=>isEn?") && layoutSource.includes("href={localizedPath('/about')}") && layoutSource.includes("href={localizedPath('/credentials')}"), "Global footer links and logo must retain the English locale.");
assert.ok(header.includes("pathname === '/en' || pathname === '/en/'") && header.includes("pathname.startsWith('/en/')"), "English rewrite paths must normalize to their canonical route before active navigation renders.");
assert.ok(header.includes("window.getComputedStyle(ancestor)") && header.includes("ancestor.scrollWidth > ancestor.clientWidth + 1"), "Nested horizontal scrollers must not be intercepted by page-swipe navigation.");
console.log("Next.js navigation tests passed: 9 routes, sticky horizontal rail, RTL/LTR swipe, control guards, edge gestures, and shared brand tokens.");
