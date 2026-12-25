import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path)=>readFileSync(new URL(path,import.meta.url),'utf8');
const page=read('../app/research/ResearchPageView.tsx');
const css=read('../app/globals.css');
const packageJson=JSON.parse(read('../package.json'));
const capture=read('../scripts/capture-content-matrix.mjs');
const count=(source,needle)=>source.split(needle).length-1;

const block=page.match(/const researchPrograms\s*=\s*\[([\s\S]*?)\n\];/);
assert.ok(block,'Research program registry must exist.');
const ids=[...block[1].matchAll(/id:\s*['"]([^'"]+)['"]/g)].map(match=>match[1]);
assert.deepEqual(ids,['01','02','03'],'The research portfolio must retain its three documented directions.');
for(const field of ['categoryEn:','titleEn:','statusEn:','summaryEn:','questionEn:','methodEn:','outcomeEn:','tags:']){
  assert.equal(count(block[1],field),3,'Every research direction must have bilingual '+field+' content.');
}
assert.ok(/tone:\s*'interest'/.test(block[1])&&/statusEn:\s*'Academic & practical interest'/.test(block[1]),'The third research direction must retain its distinct academic-interest status.');
assert.ok(/<i className="interest"\s*\/>/.test(page),'The status legend must include the third research status.');
assert.ok(/\{!en\s*&&\s*<small className="rs-paper-en">\{item\.titleEn\}<\/small>\}/.test(page),'English cards must not repeat the same English title twice.');
assert.ok(page.includes("href={`${prefix}/contact`}")||page.includes("href={en?'/en/contact':'/contact'}"),'The research footer must preserve the visitor locale when navigating to Contact.');
assert.ok(/\{en\s*\?\s*<ArrowUpRight size=\{14\}\s*\/>\s*:\s*<ArrowUpLeft size=\{14\}\s*\/>\}/.test(page),'The footer direction icon must match LTR and RTL.');
assert.ok(page.includes("localizedAlternates('/research'")&&page.includes('localizedSocialMetadata'),'Research metadata and locale alternates must remain configured.');
assert.ok(page.includes('0009-0000-6007-3170')&&page.includes('https://orcid.org/0009-0000-6007-3170'),'The official ORCID identifier and link must remain visible.');
assert.equal(count(page,'target="_blank" rel="noopener noreferrer"'),6,'The ORCID and five reference links must open safely in a new tab.');
assert.ok(page.includes('not presented as completed theses')&&page.includes('لا تُقدَّم على أنها رسائل مكتملة'),'Research directions must not be misrepresented as completed or published papers.');
assert.ok(page.includes('SiteEditorialDepth section="research"'),'The shared editorial depth module must remain included.');

const start=css.indexOf('/* Research portfolio palette refinement:');
const lightStart=css.indexOf('/* Light theme: editorial white surfaces',start);
const nextSection=css.indexOf('/* Clear, button-like section navigation',lightStart);
const darkPalette=css.slice(start,lightStart);
const lightPalette=css.slice(lightStart,nextSection);
assert.ok(start>=0&&lightStart>start&&nextSection>lightStart,'Research theme overrides must be grouped in the research CSS section.');
assert.ok(lightPalette.includes('html[data-mghal-theme="light"] .rs-page'),'Research must support the site light theme.');
for(const color of ['#FFFFFF','#0F2958','#1E3A8A','#E5850A','#D4AF37']){
  assert.ok(lightPalette.toLowerCase().includes(color.toLowerCase()),'Research light theme is missing approved brand color '+color+'.');
}
assert.ok(darkPalette.includes('.rs-live-dot,.rs-identity-footer i{background:#E5850A')&&darkPalette.includes('.rs-status-legend i.active{background:#E5850A'),'Research status accents must use amber rather than green.');
assert.ok(darkPalette.includes('.rs-paper-outcome{border-color:rgba(49,90,133,.32);background:rgba(49,90,133,.1)}'),'Expected outputs must use the approved blue/navy accent rather than green.');
assert.ok(darkPalette.includes('.rs-orcid{border-color:rgba(49,90,133,.3)'),'The ORCID panel must use the site palette while retaining the official ORCID mark.');
assert.ok(css.includes('.rs-orcid-mark{display:grid;place-items:center;width:43px;height:43px;flex:0 0 43px;border-radius:50%;background:#a6ce39'),'The official ORCID brand mark must retain its green identity.');
assert.ok(darkPalette.includes('.rs-page a:focus-visible')&&css.includes('@media(prefers-reduced-motion:reduce){.rs-page *'),'Research links must expose keyboard focus and reduced-motion support.');
assert.ok(capture.includes("['research','/research']"),'Research must remain in the bilingual responsive acceptance matrix.');
assert.ok(packageJson.scripts.build.includes('npm run test:research-portfolio'),'The Research regression test must run in the production build.');
assert.equal(packageJson.scripts['test:research-portfolio'],'node scripts/test-research-portfolio.mjs','The Research regression command must be registered.');

console.log('Research portfolio checks passed: three bilingual directions, status legend, ORCID, source references, locale navigation, disclosure accuracy, and dark/light themes.');

const publishedResearch=read('../app/research/PublishedResearch.tsx');
assert.ok(publishedResearch.includes("posts/${encodeURIComponent(article.slug)}"), 'Published research cards must link to canonical localized post detail routes.');
assert.ok(publishedResearch.includes('listPublicArticles(locale, 12)'), 'Published research must use the shared public article cache facade.');
