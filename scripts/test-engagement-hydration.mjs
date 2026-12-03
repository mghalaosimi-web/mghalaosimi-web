import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const layout = read('../app/layout.tsx');
const experience = read('../app/components/SiteExperience.tsx');
const engagement = read('../public/assets/social-engagement.js');
const tracking = read('../public/assets/visitor-tracking.js');
const legacyArabicHome = read('../public/index.html');
const legacyEnglishHome = read('../public/en/index.html');
const nextHome = read('../app/page.tsx');
const api = read('../mghal-backend/api-handler.mjs');
const socialCss = read('../public/assets/social-engagement.css');

// React must own a stable, empty mount point; legacy scripts must not be injected
// by Next Script during the initial server render.
assert.ok(layout.includes('<SiteExperience/>'), 'The post-hydration experience component must be mounted.');
assert.ok(layout.includes('id="mghal-engagement-slot"'), 'A stable engagement mount point must exist.');
assert.ok(layout.includes('suppressHydrationWarning'), 'The externally populated mount point must suppress expected hydration noise.');
assert.ok(!layout.includes("from 'next/script'") && !layout.includes('visitor-tracking.js') && !layout.includes('social-engagement.js'),
  'Legacy engagement scripts must not be injected from the server-rendered root layout.');

// Script loading must happen after hydration, only once, and in dependency order.
assert.ok(experience.includes("if (process.env.NODE_ENV !== 'production') return;"),
  'Engagement scripts must stay disabled in development.');
assert.ok(experience.includes('data-mghal-experience'), 'Script loading must detect an existing script element.');
assert.ok(experience.includes("await loadScript('/assets/visitor-tracking.js');") &&
  experience.includes("await loadScript('/assets/social-engagement.js');"),
  'Visitor initialization must load before social engagement.');
assert.ok(experience.includes("document.body.appendChild(script)"), 'Scripts must be appended client-side after hydration.');
assert.ok(experience.includes("usePathname") && experience.includes("mghal:route-change"),
  'The shared client shell must notify the external widgets after Next.js client-side navigation.');
assert.ok(engagement.includes("window.addEventListener('mghal:route-change'"),
  'External community widgets must remount or clean up after client-side navigation.');


// The external widgets must mount outside React-owned page content and must not
// enhance homepage project cards by mutating React-managed DOM.
assert.ok(engagement.includes("const main=$('main.home-v2')"), 'The homepage like panel must target the current homepage shell.');
assert.ok(engagement.includes("$('#mghal-engagement-slot')||main"), 'Engagement panels must prefer the stable external mount point.');
assert.ok(engagement.includes('main:not(.home-v2) .grid .card[data-project-slug]') &&
  engagement.includes('main:not(.home-v2) .grid .card') &&
  engagement.includes('main:not(.home-v2) .home-project-card'),
  'The legacy project enhancer must exclude React-owned homepage cards.');
assert.ok(legacyArabicHome.includes('class="home-project-card"') && legacyEnglishHome.includes('class="home-project-card"'),
  'Both legacy homepages must retain their project-card markup.');
assert.ok(nextHome.includes('className="home-v2"'), 'The React homepage must remain identifiable for the exclusion guard.');
assert.ok(engagement.includes('if(window.__mghalSocialEngagement)return;'),
  'The engagement script must be idempotent across repeated loads.');
assert.ok(engagement.includes("isCard=pathname==='/photos'||pathname==='/contact'"),
  'The compact follow card must be limited to photos and contact pages.');
assert.ok(engagement.includes("if(!isHome&&!isCard){existing?.remove();return}"),
  'The duplicated follow panel must be removed from all other public pages.');
assert.ok(engagement.includes("mghal-compact-follow-bar") && engagement.includes("mghal-follow-card"),
  'Homepage and secondary pages must use distinct compact community variants.');
assert.ok(engagement.includes("quickFollow:'متابعة سريعة'") && engagement.includes("namedFollow:'متابعة باسمك'"),
  'The follow mode switch must be bilingual and explicit.');
assert.ok(engagement.includes("nameLabel.hidden=!named") && engagement.includes("consentLabel.hidden=!named"),
  'The public-name input and consent checkbox must remain hidden until named following is selected.');
assert.ok(engagement.includes("words.followAction") && engagement.includes("متابعة M.GH.AL"),
  'The named-follow action must clearly identify M.GH.AL.');
assert.ok(!engagement.includes("clap.hidden=true"),
  'The homepage must expose both like and clap reactions.');
assert.ok(api.includes("event_type='reaction_clap'") && api.includes('counts={like:0,clap:0}'),
  'Homepage clap reactions must be persisted and read from the existing analytics_events table.');
assert.ok(api.includes('!["like","clap"].includes(b.reaction)') && api.includes('reaction_clap'),
  'The homepage reaction API must accept, deduplicate, and remove both reaction types.');
assert.ok(socialCss.includes('.mghal-compact-follow-bar') && socialCss.includes('.mghal-follow-card'),
  'Compact home and reduced-height card styles must exist.');

assert.ok(tracking.includes('window.__mghalVisitorPromise') || tracking.includes('__mghalVisitor'),
  'Visitor tracking must expose a shared initialization promise for dependent widgets.');

console.log('Engagement hydration tests passed: stable mount point, post-hydration script order, idempotency, and React DOM ownership guards.');
