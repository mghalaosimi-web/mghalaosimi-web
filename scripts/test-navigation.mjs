import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

const header = readFileSync(new URL("../app/components/SiteHeader.tsx", import.meta.url), "utf8");
const bottom = readFileSync(new URL("../app/components/MobileBottomNav.tsx", import.meta.url), "utf8");
const shell = readFileSync(new URL("../app/mghal-portfolio.css", import.meta.url), "utf8");

const topRoutes = ["/", "/about", "/projects", "/credentials", "/institutions", "/organizations", "/edunivora", "/research", "/skills", "/labs"];
for (const route of topRoutes) assert.ok(header.includes(`href: '${route}'`), `Top navigation is missing ${route}`);
assert.ok(!header.includes("mghal-nav-more") && !header.includes("moreRoutes") && !header.includes("moreOpen"), "No More dropdown may remain.");
const bottomRoutes = ["/", "/diaries", "/posts", "/photos", "/contact"];
for (const route of bottomRoutes) assert.ok(bottom.includes(`href: '${route}'`), `Bottom navigation is missing ${route}`);
assert.ok(!bottom.includes("حساب الزائر") && !bottom.includes("UserRound"), "The visitor placeholder must be removed.");
assert.ok(header.includes("aria-current={active ? 'page' : undefined}"), "The active route must be exposed accessibly.");
assert.ok(header.includes("touchstart") && header.includes("touchend"), "Horizontal swipe navigation must remain available.");
assert.ok(header.includes("dataset.mghalPageSwipeReady"), "Swipe acceptance must expose and clean up an explicit hydration-readiness signal.");
assert.ok(readFileSync(new URL("../scripts/capture-about-acceptance.mjs", import.meta.url), "utf8").includes("dataset.mghalPageSwipeReady"), "About acceptance must wait for hydrated swipe listeners before dispatching touch events.");
assert.ok(header.includes("isEn ? dx < 0 : dx > 0"), "Swipe direction must respect RTL/LTR.");
assert.ok(header.includes("data-horizontal-scroll"), "The top rail must be a native horizontal scroll surface.");
assert.ok(shell.includes("overflow-x:auto") && shell.includes("touch-action:pan-x"), "The top rail must scroll horizontally on constrained screens.");
assert.ok(header.includes("<SiteSearch isEn={isEn}/>"), "Site search must remain available.");
console.log("Navigation tests passed: ten top routes, five bottom destinations, no dropdown, RTL/LTR and responsive scrolling.");
