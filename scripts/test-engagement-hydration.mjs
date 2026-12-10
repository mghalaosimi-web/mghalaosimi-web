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
const nextHomeEn = read('../app/HomePageEnglish.tsx');
const mobileNav = read('../app/components/MobileBottomNav.tsx');
const portfolioStyles = read('../app/mghal-portfolio.css');
const engagementStyles = read('../public/assets/social-engagement.css');
const storyRail = read('../app/diaries/StoryRail.tsx');
const siteHeader = read('../app/components/SiteHeader.tsx');

// React must own a stable, empty mount point; legacy scripts must not be injected
// by Next Script during the initial server render.
assert.ok(layout.includes('<SiteExperience/>'), 'The post-hydration experience component must be mounted.');
assert.ok(siteHeader.includes('href="/#mghal-home-follow-slot"') && siteHeader.includes('Follow M.GH.AL') && siteHeader.includes('متابعة M.GH.AL'), 'The header corner CTA must open the real follow section in Arabic and English.');
assert.ok(engagement.includes("a.mghal-header-cta") && engagement.includes("returnPath:'/#mghal-home-follow-slot'") && engagement.includes("accounts.google.com/"), 'The header follow CTA must start the Google account chooser directly when Google OAuth is configured.');
assert.ok(engagement.includes('if(!config.enabled)throw new Error(words.googleDisabled);'), 'A disabled Google OAuth configuration must not redirect the visitor to the follow choices.');
assert.ok(engagement.includes("feedback.setAttribute('role','status')") && engagement.includes("feedback.setAttribute('aria-live','polite')"), 'Header OAuth failures must be announced accessibly.');
assert.ok(!engagement.includes('location.assign(link.href)'), 'The header OAuth flow must never fall back to the name/anonymous follow section.');
assert.ok(api.includes('INSERT INTO follower_project_follows(follower_id,project_slug,created_at) SELECT ?,project_slug,created_at FROM follower_project_follows WHERE follower_id=? ON CONFLICT(follower_id,project_slug) DO NOTHING') && api.includes('DELETE FROM follower_project_follows WHERE follower_id=?'), 'Merging Google identities must preserve project follows and remove the old follower links.');
assert.ok(layout.includes('id="mghal-engagement-slot"'), 'A stable engagement mount point must exist.');
assert.ok(layout.includes('suppressHydrationWarning'), 'The externally populated mount point must suppress expected hydration noise.');
assert.ok(layout.includes('pb-20 md:pb-0'), 'Main page content must clear the fixed mobile navigation.');
assert.ok(layout.includes('<MobileBottomNav isEn={isEn}/>'), 'The fixed mobile navigation must be mounted in the global layout.');
assert.ok(mobileNav.includes("href: '/diaries'") && mobileNav.includes("href: '/credentials'") && mobileNav.includes("normalized === '/certificates'") && mobileNav.includes("href: '/projects'") && mobileNav.includes("href: '/photos'"), 'Mobile navigation must include all five required destinations.');
assert.ok(portfolioStyles.includes('.mghal-mobile-bottom-nav{position:fixed;inset-inline:0;bottom:0;z-index:40') && portfolioStyles.includes('height:64px'), 'Mobile navigation must be fixed, high priority, and 64px tall.');
assert.ok(portfolioStyles.includes('html[data-mghal-theme=light] .mghal-mobile-bottom-nav-item[aria-current=page]{color:#0F2958') && portfolioStyles.includes('.mghal-mobile-bottom-nav-item[aria-current=page]{color:#D4AF37'), 'Active navigation colors must adapt to dark and light themes.');
assert.ok(!layout.includes("from 'next/script'") && !layout.includes('visitor-tracking.js') && !layout.includes('social-engagement.js'),
  'Legacy engagement scripts must not be injected from the server-rendered root layout.');

// Script loading must happen after hydration, only once, and in dependency order.
assert.ok(experience.includes("if (process.env.NODE_ENV !== 'production') return;"),
  'Engagement scripts must stay disabled in development.');
assert.ok(experience.includes('data-mghal-experience'), 'Script loading must detect an existing script element.');
assert.ok(experience.includes("await loadScript('/assets/visitor-tracking.js');") &&
  experience.includes("await loadScript('/assets/social-engagement.js');"),
  'Visitor initialization must load before social engagement.');
assert.ok(experience.includes("document.readyState === 'complete'") && experience.includes("window.addEventListener('load', launchEngagement, { once: true })"),
  'DOM-mutating engagement scripts must wait until the document load event.');
assert.ok(experience.includes('}, 1500);') && experience.includes('window.clearTimeout(launchTimer)'),
  'DOM-mutating engagement scripts must be deferred after load and their pending timer must be cleaned up.');
assert.ok(experience.includes("document.body.appendChild(script)"), 'Scripts must be appended client-side after hydration.');

// The external widgets must mount outside React-owned page content and must not
// enhance homepage project cards by mutating React-managed DOM.
assert.ok(engagement.includes('function HomeCompactFollowBar()') && engagement.includes("const main=$('main.home-v2')"), 'HomeCompactFollowBar must target the homepage only.');
assert.ok(!engagement.includes("const main=$('main');if(!main"), 'The follow form must never mount on secondary pages.');
assert.ok(engagement.includes('nameLabel.hidden=true') && engagement.includes('nameOption.textContent'), 'The public-name field must remain hidden until the visitor explicitly requests name-based following.');
assert.ok(engagementStyles.includes('.mghal-home-compact-follow [hidden]{display:none!important}'), 'Hidden follow fields must remain visually hidden despite component display styles.');
assert.ok(engagement.includes("section.insertBefore(reactions,form)"), 'Homepage bar must include the like and applaud counters.');
assert.ok(engagement.includes("window.addEventListener('mghal:route-change'"), 'Homepage engagement must remount after client-side navigation.');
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
assert.ok(tracking.includes('window.__mghalVisitorPromise') || tracking.includes('__mghalVisitor'),
  'Visitor tracking must expose a shared initialization promise for dependent widgets.');

const portraitAr = nextHome.indexOf('hv-portrait-visual');
const portraitEn = nextHomeEn.indexOf('hv-portrait-visual');
const followSlotAr = nextHome.indexOf('id="mghal-home-follow-slot"');
const followSlotEn = nextHomeEn.indexOf('id="mghal-home-follow-slot"');
assert.ok(engagement.includes("mountSlot=main?.querySelector('#mghal-home-follow-slot')") && portraitAr >= 0 && portraitEn >= 0 && followSlotAr > portraitAr && followSlotEn > portraitEn, 'The compact follow bar must mount in a stable homepage-only slot immediately after the personal portrait in both locales.');
assert.ok(storyRail.includes('leading-normal py-0.5 mb-1'), 'Story labels must reserve vertical line-height and padding so Arabic glyphs are not clipped.');

console.log('Engagement hydration tests passed: stable mount point, mobile navigation, homepage-only compact engagement, post-hydration script order, idempotency, and React DOM ownership guards.');
