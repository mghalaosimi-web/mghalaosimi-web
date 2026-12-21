import { mkdir, writeFile } from 'node:fs/promises';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');

const origin=process.env.PERFORMANCE_BASELINE_ORIGIN||'https://mghalaosimi-web.vercel.app';
const routes=['/','/en','/about','/en/about','/projects','/en/projects','/skills','/en/skills','/research','/en/research','/photos','/en/photos','/credentials','/en/credentials','/diaries','/en/diaries','/contact','/en/contact'];
const viewports=[{name:'mobile-375',width:375,height:812,isMobile:true,hasTouch:true},{name:'desktop-1440',width:1440,height:900,isMobile:false,hasTouch:false}];
const browser=await chromium.launch({headless:true});
const results=[];
try{
 for(const viewport of viewports){
  const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height},isMobile:viewport.isMobile,hasTouch:viewport.hasTouch});
  for(const route of routes){
   await context.clearCookies();
   const locale=route==='/en'||route.startsWith('/en/')?'en':'ar';
   await context.addCookies([{name:'portfolio-locale',value:locale,url:origin+'/'}]);
   const page=await context.newPage();
   const cdpSession=await context.newCDPSession(page);
   await cdpSession.send('Network.enable');
   await cdpSession.send('Network.setCacheDisabled',{cacheDisabled:true});
   await page.addInitScript(()=>{
    window.__mghalVitals={lcp:null,cls:0};
    window.__mghalThemeAudit={initialTheme:null,firstFrameTheme:null,changes:[]};
    document.addEventListener('DOMContentLoaded',()=>{
     const root=document.documentElement;
     window.__mghalThemeAudit.initialTheme=root.getAttribute('data-mghal-theme');
     new MutationObserver(()=>window.__mghalThemeAudit.changes.push({theme:root.getAttribute('data-mghal-theme'),at:performance.now()})).observe(root,{attributes:true,attributeFilter:['data-mghal-theme']});
     requestAnimationFrame(()=>{window.__mghalThemeAudit.firstFrameTheme=root.getAttribute('data-mghal-theme')});
    },{once:true});
    try{
     new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.__mghalVitals.cls+=entry.value}).observe({type:'layout-shift',buffered:true});
     new PerformanceObserver(list=>{const entries=list.getEntries();const last=entries[entries.length-1];if(last)window.__mghalVitals.lcp=last.startTime}).observe({type:'largest-contentful-paint',buffered:true});
    }catch{}
   });
   const started=Date.now();
   let responseStatus=null,error=null;
   try{
    const response=await page.goto(origin+route,{waitUntil:'domcontentloaded',timeout:45000});
    responseStatus=response?.status()??null;
    await page.waitForTimeout(1200);
   }catch(e){error=String(e).slice(0,500)}
   const metrics=await page.evaluate(()=>{
    const nav=performance.getEntriesByType('navigation')[0];
    const resources=performance.getEntriesByType('resource');
    const visible=resources.filter(x=>x.name.startsWith(location.origin));
    return {
     title:document.title,
     documentReadyState:document.readyState,
     domContentLoadedMs:nav?.domContentLoadedEventEnd??null,
     loadEventMs:nav?.loadEventEnd??null,
     responseStartMs:nav?.responseStart??null,
     resourceCount:resources.length,
     sameOriginResourceCount:visible.length,
     sameOriginTransferBytes:visible.reduce((sum,x)=>sum+(x.transferSize||0),0),
     sameOriginEncodedBytes:visible.reduce((sum,x)=>sum+(x.encodedBodySize||0),0),
     jsTransferBytes:visible.filter(x=>/\.m?js(?:\?|$)/.test(x.name)).reduce((sum,x)=>sum+(x.transferSize||0),0),
     cssTransferBytes:visible.filter(x=>/\.css(?:\?|$)/.test(x.name)).reduce((sum,x)=>sum+(x.transferSize||0),0),
     imageTransferBytes:visible.filter(x=>/\.(?:png|jpe?g|webp|avif|gif|svg)(?:\?|$)/i.test(x.name)||/\/_next\/image\?/.test(x.name)).reduce((sum,x)=>sum+(x.transferSize||0),0),
     firstViewportImageCount:[...document.images].filter(img=>{const rect=img.getBoundingClientRect();return rect.top<innerHeight&&rect.bottom>0&&img.complete&&img.naturalWidth>0}).length,
     firstViewportImageBytes:[...document.images].filter(img=>{const rect=img.getBoundingClientRect();return rect.top<innerHeight&&rect.bottom>0&&img.complete&&img.naturalWidth>0}).reduce((sum,img)=>sum+(performance.getEntriesByName(img.currentSrc).at(-1)?.transferSize||0),0),
     lcpMs:window.__mghalVitals?.lcp??null,
     cls:window.__mghalVitals?.cls??null,
     horizontalOverflow:document.documentElement.scrollWidth>innerWidth,
     themeAtDomContentLoaded:window.__mghalThemeAudit?.initialTheme??null,
     themeAtFirstFrame:window.__mghalThemeAudit?.firstFrameTheme??null,
     themeChanges:window.__mghalThemeAudit?.changes??[],
    };
   }).catch(e=>({evaluationError:String(e)}));
   results.push({route,viewport:viewport.name,url:origin+route,status:responseStatus,error,elapsedMs:Date.now()-started,...metrics});
   await cdpSession.detach();
   await page.close();
  }
  await context.close();
 }
}finally{await browser.close()}
const report={generatedAt:new Date().toISOString(),targetOrigin:origin,sourceCommit:process.env.GITHUB_SHA||null,environment:'deployed public site; read-only browser measurement',limitations:['Lab data from one CI runner and one pass; repeat for stable comparison.','Transfer sizes are browser-reported and may be zero for cross-origin resources without timing/size exposure.','LCP/CLS observers capture the page lifecycle available during the 1.2s post-DOMContentLoaded observation window; not field Core Web Vitals.','INP, CrUX, CPU/network throttling and authenticated journeys are not measured.'],routes,viewports:viewports.map(({name,width,height})=>({name,width,height})),results};
await mkdir('artifacts',{recursive:true});
await writeFile('artifacts/performance-baseline.json',JSON.stringify(report,null,2)+'\n');
const failed=results.filter(x=>!x.status||x.status>=400||x.error);
console.log(JSON.stringify({targetOrigin:origin,measurements:results.length,failedRoutes:failed.map(x=>({route:x.route,viewport:x.viewport,status:x.status,error:x.error})),summary:results.map(x=>({route:x.route,viewport:x.viewport,status:x.status,domContentLoadedMs:x.domContentLoadedMs,lcpMs:x.lcpMs,cls:x.cls,sameOriginTransferBytes:x.sameOriginTransferBytes,horizontalOverflow:x.horizontalOverflow}))},null,2));
if(failed.length)process.exitCode=1;
