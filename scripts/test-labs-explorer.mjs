import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path)=>readFileSync(new URL(path,import.meta.url),'utf8');
const page=read('../app/labs/LabsPageView.tsx');
const arabic=read('../app/labs/LabsExplorer.tsx');
const english=read('../app/labs/LabsExplorerEnglish.tsx');
const css=read('../app/globals.css');
const arBaseStyles=arabic.slice(arabic.indexOf('<style jsx global>'),arabic.indexOf('</style>'));
const enBaseStyles=english.slice(english.indexOf('<style jsx global>'),english.indexOf('</style>'));
const packageJson=JSON.parse(read('../package.json'));
const capture=read('../scripts/capture-content-matrix.mjs');

const extractIds=(source)=>{
  const start=source.indexOf('const labs: Lab[] = [');
  const end=source.indexOf('\n];',start);
  assert.ok(start>=0&&end>start,'Lab registry must exist.');
  return [...source.slice(start,end).matchAll(/id: '([^']+)'/g)].map(match=>match[1]);
};
const arIds=extractIds(arabic);
const enIds=extractIds(english);
assert.equal(arIds.length,17,'The Arabic lab registry must retain all 17 tracks.');
assert.equal(enIds.length,17,'The English lab registry must retain the same 17 tracks.');
assert.deepEqual(arIds,enIds,'Arabic and English lab registries must stay in the same order.');
assert.equal(new Set(arIds).size,17,'Lab IDs must be unique.');

const detailBlock=english.match(/const englishDetails:Record<string,EnglishLabDetails>=\{([\s\S]*?)\n\};/);
assert.ok(detailBlock,'English lab detail translations must be explicitly defined.');
const detailKeys=[...detailBlock[1].matchAll(/^\s*'?([a-z0-9-]+)'?:\{/gm)].map(match=>match[1]);
assert.deepEqual([...detailKeys].sort(),[...enIds].sort(),'Every lab must have a unique, complete English detail translation.');
for(const field of ['goal:','environment:','objectives:','workflow:','safety:','outputs:']){
  assert.ok(detailBlock[1].includes(field),'English lab details must include '+field);
}
assert.ok(english.includes('...englishDetails[l.id]'),'The English modal must use each lab’s specific translated details.');
assert.ok(english.includes('const englishLabs:Lab[]=labs.map'),'The localized English lab records must be prepared before filtering.');
assert.doesNotMatch(english,/Define a controlled scope, establish clear objectives|A dedicated virtual or isolated test environment using the listed tools/,'Generic repeated English lab descriptions must be removed.');
assert.ok(english.includes('l.goal,l.environment,l.safety')&&english.includes('...l.objectives,...l.workflow,...l.outputs'),'English search must cover detailed lab content, not only titles and tools.');
assert.ok(arabic.includes('l.goal,l.environment,l.safety')&&arabic.includes('...l.objectives,...l.workflow,...l.outputs'),'Arabic search must cover detailed lab content, not only titles and tools.');

for(const [source,label] of [[arabic,'Arabic'],[english,'English']]){
  assert.ok(source.includes('aria-live="polite"'),'The '+label+' result count must be announced to assistive technology.');
  assert.ok(source.includes('aria-pressed={category==='),'The '+label+' category filters must expose active state.');
  assert.ok(source.includes('role="dialog"')&&source.includes('aria-modal="true"'),'The '+label+' lab profile must use an accessible modal dialog.');
  assert.ok(source.includes("event.key === 'Escape'")&&source.includes("event.key === 'Tab'"),'The '+label+' modal must support Escape and focus containment.');
  assert.ok(source.includes('role="tablist"')&&source.includes('aria-selected={panel==='),'The '+label+' modal panels must expose accessible tab state.');
  assert.ok(source.includes('aria-label="البحث في المعامل"')||source.includes('aria-label="Search laboratories"'),'Lab search must have an accessible label.');
}
assert.ok(arabic.includes('لا يُفحص أي عنوان عام')&&arabic.includes('لا تُرسل حمولات اختبار إلى مواقع عامة'),'Arabic safety boundaries must remain explicit.');
assert.ok(english.includes('Do not scan public IP addresses')&&english.includes('Do not send test payloads to public websites'),'English safety boundaries must remain explicit.');
assert.ok(!arabic.includes('#76b99b')&&!english.includes('#76b99b'),'The Labs status indicator must use the approved amber accent rather than green.');
assert.ok(page.includes("localizedAlternates('/labs'"),'The Labs route must retain localized canonical and hreflang metadata.');
assert.ok(page.includes('localizedSocialMetadata'),'The Labs route must retain social metadata.');
assert.ok(capture.includes("if(path==='/labs')")&&capture.includes("fill('Purdue Model')")&&capture.includes("ICS / SCADA & OT Security")&&capture.includes("const modal=page.locator('.lx-modal[role=\"dialog\"][aria-modal=\"true\"]')")&&capture.includes("focusRestored"),'Visual acceptance must exercise detailed English search, the Labs modal, tabs, Escape dismissal, and focus restoration across locale, theme and viewport combinations.');
assert.ok(!/cybersecurity specialist|cybersecurity expert/i.test(page+arabic+english),'The page must not label the owner as a cybersecurity specialist.');

const labsStart=css.indexOf('/* Labs V2:');
const labsEnd=css.indexOf('RESEARCH PORTFOLIO',labsStart);
const labsCss=css.slice(labsStart,labsEnd);
assert.ok(labsCss.includes('html[data-mghal-theme="light"] .labx-page'),'The Labs section must support the light theme.');
for(const color of ['#FFFFFF','#0F2958','#1E3A8A','#E5850A','#D4AF37'])assert.ok(labsCss.toLowerCase().includes(color.toLowerCase()),'Labs theme is missing approved brand color '+color+'.');
assert.ok(labsCss.includes('.labx-page .lx-search input:focus-visible')&&labsCss.includes('prefers-reduced-motion:reduce'),'Labs controls must support keyboard focus and reduced motion.');
assert.ok(css.includes('.labx-page{width:100%;max-width:1440px;margin:0 auto;padding:clamp(16px,2.4vw,34px) clamp(12px,2vw,28px) 64px;color:#e7e8e2;overflow:hidden}'),'Labs container geometry must be available in the initial global stylesheet to prevent hydration layout shift.');
assert.ok(!arBaseStyles.includes('.labx-page{width:100%;max-width:1440px')&&!enBaseStyles.includes('.labx-page{width:100%;max-width:1440px'),'Labs base geometry must not be injected after hydration by route-local style tags.');
assert.doesNotMatch(labsCss,/rgba\(89,141,145|rgba\(83,147,151|#(?:008000|00ff00|22c55e|16a34a|10b981)/i,'Labs theme overrides must not introduce green or teal palette colors.');
assert.ok(packageJson.scripts.build.includes('npm run test:labs-explorer'),'The Labs regression test must run in the production build.');
assert.equal(packageJson.scripts['test:labs-explorer'],'node scripts/test-labs-explorer.mjs','The Labs regression command must be registered.');

console.log('Labs Explorer checks passed: 17 bilingual lab tracks, specific English details, safety boundaries, search, modal accessibility, SEO metadata, and approved themes.');
