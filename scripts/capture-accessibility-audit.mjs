import { mkdir, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');
const localServer=!process.env.ACCESSIBILITY_AUDIT_ORIGIN;
const origin=process.env.ACCESSIBILITY_AUDIT_ORIGIN||'http://127.0.0.1:3000';
const server=localServer?spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1'],{stdio:'ignore',env:{...process.env}}):null;
if(server){
 let ready=false;
 for(let attempt=0;attempt<60;attempt++){
  try{const response=await fetch(origin+'/');if(response.ok){ready=true;break;}}catch{}
  await new Promise(resolve=>setTimeout(resolve,1000));
 }
 if(!ready){server.kill('SIGTERM');throw new Error('Local production server did not become ready for accessibility acceptance.');}
}
const axePath=process.env.AXE_CORE_PATH;
if(!axePath)throw new Error('AXE_CORE_PATH is required; install axe-core alongside Playwright.');
const routes=['/','/en','/about','/en/about','/skills','/en/skills','/projects','/en/projects','/labs','/en/labs','/research','/en/research','/credentials','/en/credentials','/photos','/en/photos','/contact','/en/contact','/diaries','/en/diaries','/institutions','/en/institutions','/organizations','/en/organizations','/edunivora','/en/edunivora'];
const viewports=[{name:'mobile-320',width:320,height:740,isMobile:true,hasTouch:true},{name:'mobile-375',width:375,height:812,isMobile:true,hasTouch:true},{name:'mobile-430',width:430,height:932,isMobile:true,hasTouch:true},{name:'tablet-768',width:768,height:1024,isMobile:true,hasTouch:true},{name:'tablet-1024',width:1024,height:900,isMobile:false,hasTouch:false},{name:'desktop-1440',width:1440,height:900,isMobile:false,hasTouch:false}];
const themes=['dark','light'];
const browser=await chromium.launch({headless:true});
const results=[];
try{
 for(const viewport of viewports){
  const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height},isMobile:viewport.isMobile,hasTouch:viewport.hasTouch});
  for(const theme of themes){
   for(const route of routes){
    await context.clearCookies();
    const locale=route==='/en'||route.startsWith('/en/')?'en':'ar';
    await context.addCookies([{name:'portfolio-locale',value:locale,url:origin+'/'}]);
    const page=await context.newPage();
    await page.addInitScript(value=>{try{localStorage.setItem('mghal:theme',value)}catch{}},theme);
    let status=null,error=null,violations=[],documentTheme=null,layoutDiagnostics=null;
    try{
     const response=await page.goto(origin+route,{waitUntil:'domcontentloaded',timeout:45000});
     status=response?.status()??null;
     await page.waitForFunction(expected=>document.documentElement.getAttribute('data-mghal-theme')===expected,theme,{timeout:5000});
     documentTheme=await page.locator('html').getAttribute('data-mghal-theme');
     await page.evaluate(async()=>{
      await Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,1200))]);
     });
     await page.addScriptTag({path:axePath});
     const audit=await page.evaluate(async()=>window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}}));
     violations=audit.violations.map(item=>({id:item.id,impact:item.impact,help:item.help,helpUrl:item.helpUrl,nodes:item.nodes.map(node=>({target:node.target,summary:node.failureSummary}))}));
     if(route==='/'&&theme==='dark'&&viewport.name==='mobile-320'){
      layoutDiagnostics=await page.evaluate(()=>{
       const selectors=['header[data-site-header]','.mghal-logo','.mghal-menu-toggle','.mghal-primary-nav','.search','.mghal-search-trigger','.mghal-theme-toggle','.mghal-language','.mghal-header-cta'];
       const inspect=selector=>{
        const element=document.querySelector(selector);
        if(!element)return {selector,found:false};
        const rect=element.getBoundingClientRect();
        const style=getComputedStyle(element);
        const points=[0.1,0.25,0.5,0.75,0.9].map(ratio=>{
         const x=rect.left+rect.width*ratio,y=rect.top+rect.height/2;
         return {x:Math.round(x*100)/100,stack:document.elementsFromPoint(x,y).slice(0,5).map(node=>({tag:node.tagName,className:typeof node.className==='string'?node.className:'',ariaLabel:node.getAttribute('aria-label'),position:getComputedStyle(node).position,zIndex:getComputedStyle(node).zIndex,pointerEvents:getComputedStyle(node).pointerEvents}))};
        });
        return {selector,found:true,rect:{x:rect.x,y:rect.y,width:rect.width,height:rect.height,right:rect.right,bottom:rect.bottom},display:style.display,position:style.position,zIndex:style.zIndex,gridArea:style.gridArea,overflow:style.overflow,transform:style.transform,points};
       };
       return {viewport:{width:innerWidth,height:innerHeight},direction:getComputedStyle(document.documentElement).direction,headerChildren:Array.from(document.querySelector('header[data-site-header]')?.children||[]).map(element=>({tag:element.tagName,className:typeof element.className==='string'?element.className:'',rect:(()=>{const r=element.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom}})(),display:getComputedStyle(element).display,gridArea:getComputedStyle(element).gridArea,position:getComputedStyle(element).position,zIndex:getComputedStyle(element).zIndex})),elements:selectors.map(inspect)};
      });
      await mkdir('artifacts',{recursive:true});
      await page.screenshot({path:'artifacts/mobile-header-diagnostic.png',fullPage:false,animations:'disabled'});
     }
    }catch(e){error=String(e).slice(0,500)}
    results.push({route,locale,theme,documentTheme,viewport:viewport.name,url:origin+route,status,error,violations,...(layoutDiagnostics?{layoutDiagnostics}:{})});
    await page.close();
   }
  }
  await context.close();
 }
}finally{await browser.close();server?.kill('SIGTERM')}
const counts={critical:0,serious:0,moderate:0,minor:0};
for(const result of results)for(const violation of result.violations)counts[violation.impact||'minor']=(counts[violation.impact||'minor']||0)+1;
const report={generatedAt:new Date().toISOString(),targetOrigin:origin,sourceCommit:process.env.GITHUB_SHA||null,standard:'axe-core WCAG 2.0/2.1/2.2 A/AA tags',environment:localServer?'local candidate production build; read-only browser audit':'explicitly configured external origin; read-only browser audit',measurements:results.length,violationInstances:counts,results,limitations:['Automated axe results do not replace manual keyboard, screen-reader, zoom, motion or cognitive accessibility review.','This run audits initial route states; open dialogs, menus, search, form validation and dynamic interaction states need dedicated journey checks.',...(localServer?['This audit runs against the local candidate production build; it does not validate the live production deployment.']:['This audit reads the explicitly configured external origin and does not prove conformance in every interactive state or user environment.'])]};
await mkdir('artifacts',{recursive:true});
await writeFile('artifacts/accessibility-audit.json',JSON.stringify(report,null,2)+'\n');
const failed=results.filter(x=>!x.status||x.status>=400||x.error);
console.log(JSON.stringify({measurements:report.measurements,violationInstances:counts,failedRoutes:failed.map(x=>({route:x.route,theme:x.theme,viewport:x.viewport,status:x.status,error:x.error})),topViolations:results.flatMap(x=>x.violations.map(v=>({route:x.route,theme:x.theme,viewport:x.viewport,id:v.id,impact:v.impact,nodes:v.nodes.length}))).slice(0,100)},null,2));
if(failed.length)process.exitCode=1;
if((counts.critical+counts.serious)>0){
 console.error(`Accessibility acceptance failed: ${counts.critical} critical and ${counts.serious} serious violations remain.`);
 process.exitCode=1;
}
