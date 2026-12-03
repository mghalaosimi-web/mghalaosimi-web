import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const header = readFileSync(new URL("../app/components/SiteHeader.tsx", import.meta.url), "utf8");
const shell = readFileSync(new URL("../app/mghal-portfolio.css", import.meta.url), "utf8");
const layout = readFileSync(new URL("../app/layout.tsx", import.meta.url), "utf8");
const mobileControls = readFileSync(new URL("../app/components/SiteMobileControls.tsx", import.meta.url), "utf8");
const tokens = readFileSync(new URL("../public/assets/design-tokens.css", import.meta.url), "utf8");
const legacyNav = readFileSync(new URL("../public/assets/section-rail.js", import.meta.url), "utf8");
const legacyCss = readFileSync(new URL("../public/assets/section-rail.css", import.meta.url), "utf8");

const routes = ["/", "/about", "/skills", "/projects", "/labs", "/research", "/credentials", "/photos", "/contact"];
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
assert.ok(legacySiteScript.includes('["Identity", "/en/profile"]'), "English runtime navigation must use clean profile URLs.");
assert.ok(legacySiteScript.includes('["Credentials", "/en/credentials"]'), "English runtime navigation must use clean credential URLs.");
assert.ok(legacySiteScript.includes('["الهوية", "/profile"]'), "Arabic runtime navigation must use clean profile URLs.");
assert.ok(legacySiteScript.includes('["الشهادات", "/credentials"]'), "Arabic runtime navigation must use clean credential URLs.");
assert.ok(legacySiteScript.includes('a.href = prefix + "/resume"'), "The runtime résumé link must use its clean canonical route.");
assert.ok(!legacySiteScript.includes('["Identity", "/en/profile.html"]') && !legacySiteScript.includes('["الهوية", "/profile.html"]'), "Runtime navigation must not inject legacy .html profile links.");

for (const [name, value] of [
  ["--mghal-brand-navy", "#172B4D"],
  ["--mghal-brand-blue", "#315A85"],
  ["--mghal-brand-gold", "#B69A62"],
  ["--mghal-state-success", "#5AAB84"],
  ["--mghal-state-danger", "#D06D6D"],
]) {
  assert.ok(tokens.includes(`${name}: ${value};`), `The shared ${name} token is required.`);
}
assert.ok(layout.includes('<SiteHeader isEn={isEn}/>'), "The shared navigation must be mounted globally.");
assert.ok(layout.includes('<SiteMobileControls isEn={isEn}/>'), "Mobile controls must be mounted in the shared layout.");
assert.ok(layout.includes("suppressHydrationWarning"), "The pre-hydration theme attribute must not cause a hydration mismatch.");
assert.ok(layout.includes("localStorage.getItem('mghal-theme')"), "The saved theme must be applied before first paint when storage is available.");
assert.ok(mobileControls.includes("localStorage.setItem('mghal-theme', nextTheme)"), "Theme preference must be persisted.");
assert.ok(mobileControls.includes("window.history.length > 1") && mobileControls.includes("router.back()"), "Back navigation must be history-aware.");
assert.ok(mobileControls.includes("aria-current={item.active ? 'page' : undefined}"), "Mobile navigation must expose its active route.");
assert.ok(mobileControls.includes("اليوميات/الصور") && mobileControls.includes("المشاريع") && mobileControls.includes("الشهادات") && mobileControls.includes("المزيد"), "The five mobile navigation destinations must be present.");
assert.ok(shell.includes(".mghal-mobile-nav-item") && shell.includes("min-height:56px"), "Mobile navigation touch targets must exceed the 44px minimum.");
assert.ok(shell.includes("@media(max-width:767px)") && shell.includes("@media(min-width:768px)"), "Mobile navigation must be hidden at the desktop breakpoint.");
assert.ok(shell.includes("#0B1220") && shell.includes("#D4AF37") && shell.includes("#FFFFFF") && shell.includes("#0F2958") && shell.includes("#1E3A8A") && shell.includes("#E5850A"), "Both approved theme palettes must be defined.");


assert.ok(legacyNav.includes("nav.querySelector('.navlinks, .links, .cert-nav-links')"), "Legacy Arabic/English pages must reuse their existing header navigation.");
assert.ok(legacyNav.includes("aria-current"), "Legacy routes must expose the active navigation item.");
assert.ok(legacyNav.includes("scrollIntoView"), "Legacy active navigation items must remain visible.");
assert.ok(legacyNav.includes(`nav.querySelector(".nav-resume")?.remove()`), "Legacy resume links must not be duplicated outside the horizontal rail.");
assert.ok(legacyNav.includes("anchor.remove()"), "Legacy locale links must be normalized into the shared rail.");
assert.ok(legacyNav.includes("mghalHorizontalNav"), "Legacy pages must mark the horizontal navigation adapter.");
assert.ok(!legacyNav.includes("document.body.append(rail,mobile)"), "The former fixed sidebar must not be recreated.");
assert.ok(legacyCss.includes("position:sticky!important"), "Legacy page headers must remain sticky.");
assert.ok(legacyCss.includes("overflow-x:auto!important"), "Legacy section navigation must scroll horizontally.");
assert.ok(legacyCss.includes("touch-action:pan-x"), "Legacy navigation must support horizontal touch scrolling.");
assert.ok(legacyCss.includes("prefers-reduced-motion:reduce"), "Legacy navigation must respect reduced motion.");
assert.ok(legacyCss.includes(".site-menu-button") && legacyCss.includes("display:none!important"), "The expanding mobile menu must remain disabled.");

assert.ok(header.includes("const currentIndex = links.findIndex((item) => pathname === item.href)"), "Page swipes must be limited to top-level routes and not exit nested project details.");
assert.ok(header.includes("window.getComputedStyle(ancestor)") && header.includes("ancestor.scrollWidth > ancestor.clientWidth + 1"), "Nested horizontal scrollers must not be intercepted by page-swipe navigation.");
console.log("Next.js navigation tests passed: 9 routes, sticky horizontal rail, RTL/LTR swipe, control guards, edge gestures, and shared brand tokens.");
