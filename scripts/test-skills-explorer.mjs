import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';

const read=(path)=>readFileSync(new URL(path,import.meta.url),'utf8');
const page=read('../app/skills/page.tsx');
const explorer=read('../app/skills/SkillsExplorer.tsx');
const css=read('../app/globals.css');
const packageJson=JSON.parse(read('../package.json'));
const projectData=read('../data/projects.ts');

const domainBlocks=[...explorer.matchAll(/items:\[([^\]]*)\]/g)];
const skills=domainBlocks.flatMap(match=>[...match[1].matchAll(/'([^']+)'/g)].map(item=>item[1]));
assert.equal(domainBlocks.length,5,'The directory must retain five technical domains.');
assert.equal(skills.length,34,'The capability directory must expose 34 curated technologies and practices.');
assert.equal(new Set(skills).size,34,'Skill entries must be unique across domains.');

const evidenceBlock=explorer.match(/const skillEvidence:Record<string,SkillEvidence>=\{([\s\S]*?)\};/);
assert.ok(evidenceBlock,'Every skill must have an explicit evidence classification.');
const evidenceKeys=[...evidenceBlock[1].matchAll(/^\s*'?(.*?)'?:'(project|practice|learning)'[,]?$/gm)].map(match=>match[1]);
assert.deepEqual([...evidenceKeys].sort(),[...skills].sort(),'Every displayed skill must have exactly one evidence classification.');
assert.ok(explorer.includes('href="/credentials#credly-skills-wallet"'), "Skills page must link to the separate Credly Skills Wallet section.");
const projectStacks=[...projectData.matchAll(/stack:\[([^\]]*)\]/g)].flatMap(match=>[...match[1].matchAll(/'([^']+)'/g)].map(item=>item[1]));
const projectEvidenceKeys=[...evidenceBlock[1].matchAll(/^\s*'?(.*?)'?:'project'[,]?$/gm)].map(match=>match[1]);
for(const skill of projectEvidenceKeys)assert.ok(projectStacks.includes(skill),'Project evidence must match an exact technology in at least one recorded project stack: '+skill+'.');
assert.ok(evidenceBlock[1].includes("'C#':'learning'"),'Unverified C# proficiency must remain classified as a learning focus.');
assert.ok(evidenceBlock[1].includes("TypeScript:'project'"),'Verified project-stack technologies must be marked as project records.');

assert.ok(explorer.includes("['waynah','mghal-digital-os','alnasr-supermarket-erp']"),'Skills in Practice must show three representative projects across distinct product areas.');
assert.ok(explorer.includes('aria-controls={`sk-domain-${domain.id}`}'),'Skill disclosure controls must reference their controlled regions.');
assert.ok(explorer.includes('role="region" aria-label={en?domain.en:domain.title} hidden={!isOpen}'),'Expanded skill groups must expose accessible named regions and remain hidden when collapsed.');
assert.ok(explorer.includes('aria-live="polite"'),'Search/filter result updates must be announced politely.');
assert.ok(explorer.includes('aria-pressed={active===filter.id}'),'Domain filters must expose their active state.');
assert.ok(explorer.includes('const hasQuery=query.trim().length>0;'),'Only a non-empty trimmed search term may force matching skill groups open.');
assert.ok(explorer.includes('expanded.includes(domain.id)||hasQuery'),'Whitespace-only search must preserve the manually selected disclosure state.');
assert.ok(explorer.includes('evidenceLabels[en?\'en\':\'ar\']'),'Evidence labels must be localized.');
assert.ok(explorer.includes('className="sk-project-status"')&&explorer.includes('className="sk-project-stack"'),'Project cards must show status and technology context.');
assert.ok(explorer.includes("evidenceFor(skill)==='project'&&catalogProjects.some(project=>project.stack.includes(projectSkillName(skill)))"),'Project-backed technologies must only link to projects whose recorded stack contains that exact technology, including localized skill labels.');
assert.ok(explorer.includes("catalogProjects.filter(project=>project.stack.includes(projectSkillName(skill))).map(project=>("),'Every matching project record must be exposed from its skill card.');
assert.ok(explorer.includes("href={'/projects/'+project.slug}"),'Skill evidence links must lead to the corresponding project detail page.');
assert.ok(explorer.includes('en?project.statusEn:project.status')&&explorer.includes('en?project.summaryEn:project.summary'),'Featured project summaries and statuses must be localized in English.');

assert.ok(page.includes("localizedAlternates('/skills'"),'Skills page must retain localized canonical and hreflang metadata.');
assert.ok(page.includes('localizedSocialMetadata'), 'Skills page must retain localized social metadata.');
assert.ok(packageJson.scripts.build.includes('npm run test:skills-explorer'),'The skills regression test must run as part of the production build.');
assert.ok(packageJson.scripts['test:skills-explorer']==='node scripts/test-skills-explorer.mjs','The skills regression test command must be registered.');

const skillsCss=css.slice(css.indexOf('.sk-page'),css.indexOf('RESEARCH PORTFOLIO'));
assert.ok(skillsCss.includes('html[data-mghal-theme="light"] .sk-page:before'),'Skills page must define its light-theme surface.');
for(const color of ['#FFFFFF','#0F2958','#1E3A8A','#E5850A','#D4AF37'])assert.ok(skillsCss.toLowerCase().includes(color.toLowerCase()),'Skills theme is missing approved brand color '+color+'.');
assert.ok(skillsCss.includes('.sk-level.is-project')&&skillsCss.includes('.sk-level.is-practice')&&skillsCss.includes('.sk-level.is-learning'),'Evidence states must have distinct semantic styles.');
assert.doesNotMatch(skillsCss,/rgba\(107,171,145|#(?:16a34a|22c55e|10b981)/i,'Skills status colors must not use green.');
assert.ok(skillsCss.includes('.sk-domain-toggle:focus-visible')&&skillsCss.includes('@media(prefers-reduced-motion:reduce)'),'Keyboard focus and reduced-motion preferences must be supported.');
assert.ok(css.includes('.sk-skill-projects>a')&&css.includes('html[data-mghal-theme="light"] .sk-skill-projects>a'),'Project evidence links must remain legible in dark and light themes.');
assert.ok(skillsCss.includes('text-align:start'),'Domain controls must respect both RTL and LTR reading directions.');
assert.ok(skillsCss.includes('@media(max-width:390px)'),'The skills page must include a narrow mobile layout check.');

console.log('Skills Explorer checks passed: 34 unique skills, evidence labels, bilingual metadata, accessible disclosures, representative projects, responsive layout, and approved dark/light palettes.');
