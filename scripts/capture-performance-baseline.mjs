import { mkdir, writeFile } from 'node:fs/promises';
import { spawn } from 'node:child_process';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE || 'playwright');

const localServer=!process.env.PERFORMANCE_BASELINE_ORIGIN;
const origin=process.env.PERFORMANCE_BASELINE_ORIGIN||'http://127.0.0.1:3000';
const server=localServer?spawn(process.execPath,['node_modules/next/dist/bin/next','start','--hostname','127.0.0.1'],{stdio:'ignore',env:{...process.env}}):null;
if(server){
 let ready=false;
 for(let attempt=0;attempt<60;attempt++){
  try{const response=await fetch(origin+'/');if(response.ok){ready=true;break;}}catch{}
  await new Promise(resolve=>setTimeout(resolve,1000));
 }
 if(!ready){server.kill('SIGTERM');throw new Error('Local production server did not become ready for performance acceptance.');}
}
const routes=['/','/en','/about','/en/about','/skills','/en/skills','/projects','/en/projects','/labs','/en/labs','/research','/en/research','/credentials','/en/credentials','/photos','/en/photos','/contact','/en/contact','/diaries','/en/diaries','/institutions','/en/institutions','/organizations','/en/organizations','/edunivora','/en/edunivora'];
const viewports=[{name:'mobile-375',width:375,height:812,isMobile:true,hasTouch:true},{name:'desktop-1440',width:1440,height:900,isMobile:false,hasTouch:false}];
const browser=await chromium.launch({headless:true});
const results=[];
const safeResponseHeaderNames=['cache-control','vary','age','x-vercel-cache','cdn-cache-control','vercel-cdn-cache-control','content-type','content-length','etag','last-modified'];
try{
 for(const viewport of viewports){
  const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height},isMobile:viewport.isMobile,hasTouch:viewport.hasTouch});
  for(const route of routes){
   await context.clearCookies();
   const locale=route==='/en'||route.startsWith('/en/')?'en':'ar';
   await context.addCookies([{name:'portfolio-locale',value:locale,url:origin+'/'}]);
   const page=await context.newPage();
   const responseHeaderCaptures=[];
   page.on('response',response=>{
    const capture=(async()=>{
     const responseUrl=new URL(response.url());
     if(responseUrl.origin!==new URL(origin).origin)return null;
     const resourceType=response.request().resourceType();
     const path=responseUrl.pathname;
     const isDocument=resourceType==='document';
     const isApi=path.startsWith('/api/');
     const isSitemap=path==='/public-sitemap.xml';
     const isOptimizedImage=path.startsWith('/_next/image');
     const isStyleScriptFont=['stylesheet','script','font'].includes(resourceType);
     const isStaticMedia=['image','media'].includes(resourceType);
     if(!isDocument&&!isApi&&!isSitemap&&!isOptimizedImage&&!isStyleScriptFont&&!isStaticMedia)return null;
     const headers=await response.allHeaders();
     return {path,resourceType,status:response.status(),headers:Object.fromEntries(safeResponseHeaderNames.filter(name=>headers[name]!==undefined).map(name=>[name,headers[name]]))};
    })().catch(()=>null);
    responseHeaderCaptures.push(capture);
   });
   const cdpSession=await context.newCDPSession(page);
   await cdpSession.send('Network.enable');
   await cdpSession.send('Network.setCacheDisabled',{cacheDisabled:true});
   await page.addInitScript(()=>{
    window.__mghalVitals={lcp:null,cls:0,layoutShifts:[]};
    window.__mghalThemeAudit={initialTheme:null,firstFrameTheme:null,changes:[]};
    window.__mghalFooterAudit=[];
    new MutationObserver(records=>{for(const record of records){const footer=document.querySelector('.mghal-footer');if(record.type==='attributes'&&(record.target===footer||record.target===document.body||record.target===document.documentElement)){window.__mghalFooterAudit.push({type:'attribute',target:record.target===footer?'.mghal-footer':record.target.tagName,attribute:record.attributeName,value:record.target.getAttribute(record.attributeName)});}for(const node of [...record.addedNodes,...record.removedNodes])if(node.nodeType===1&&(node.matches?.('.mghal-footer')||node.querySelector?.('.mghal-footer'))){window.__mghalFooterAudit.push({type:record.type,action:record.addedNodes.includes(node)?'added':'removed',node:node.className||node.nodeName});}}}).observe(document,{subtree:true,childList:true,attributes:true,attributeFilter:['class','style','hidden']});
    document.addEventListener('DOMContentLoaded',()=>{
     const root=document.documentElement;
     window.__mghalThemeAudit.initialTheme=root.getAttribute('data-mghal-theme');
     new MutationObserver(()=>window.__mghalThemeAudit.changes.push({theme:root.getAttribute('data-mghal-theme'),at:performance.now()})).observe(root,{attributes:true,attributeFilter:['data-mghal-theme']});
     requestAnimationFrame(()=>{window.__mghalThemeAudit.firstFrameTheme=root.getAttribute('data-mghal-theme')});
    },{once:true});
    try{
     new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput){window.__mghalVitals.cls+=entry.value;window.__mghalVitals.layoutShifts.push({value:entry.value,startTime:entry.startTime,sources:(entry.sources||[]).map(source=>({node:source.node?.id?`#${source.node.id}`:source.node?.className?.baseVal||source.node?.className||source.node?.nodeName||null,previousRect:source.previousRect,currentRect:source.currentRect,style:source.node?(()=>{const style=getComputedStyle(source.node);return{display:style.display,position:style.position,visibility:style.visibility,opacity:style.opacity,width:style.width,height:style.height,transform:style.transform,overflow:style.overflow,contain:style.contain}})():null,outerHTML:source.node?.outerHTML?.slice(0,500)||null}))})}}).observe({type:'layout-shift',buffered:true});
     new PerformanceObserver(list=>{const entries=list.getEntries();const last=entries[entries.length-1];if(last)window.__mghalVitals.lcp=last.startTime}).observe({type:'largest-contentful-paint',buffered:true});
    }catch{}
   });
   const started=Date.now();
   let responseStatus=null,error=null;
   try{
    const response=await page.goto(origin+route,{waitUntil:'domcontentloaded',timeout:45000});
    responseStatus=response?.status()??null;
    await page.evaluate(async()=>{
     await Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,1200))]);
     const visibleImages=[...document.images].filter(image=>{const rect=image.getBoundingClientRect();return rect.top<innerHeight&&rect.bottom>0});
     await Promise.all(visibleImages.map(image=>{
      if(image.complete)return Promise.race([image.decode().catch(()=>undefined),new Promise(resolve=>setTimeout(resolve,1500))]);
      return new Promise(resolve=>{
       const finish=()=>resolve();
       image.addEventListener('load',finish,{once:true});
       image.addEventListener('error',finish,{once:true});
       setTimeout(finish,1500);
      });
     }));
    });
    await page.waitForTimeout(2500);
   }catch(e){error=String(e).slice(0,500)}
   if(route==='/'&&viewport.name==='mobile-375'){
    try{
     const sitemapResponse=await page.request.get(origin+'/public-sitemap.xml',{timeout:15000});
     const headers=sitemapResponse.headers();
     responseHeaderCaptures.push(Promise.resolve({path:'/public-sitemap.xml',resourceType:'probe',status:sitemapResponse.status(),headers:Object.fromEntries(safeResponseHeaderNames.filter(name=>headers[name]!==undefined).map(name=>[name,headers[name]]))}));
    }catch(error){responseHeaderCaptures.push(Promise.resolve({path:'/public-sitemap.xml',resourceType:'probe',status:null,error:String(error).slice(0,300),headers:{}}))}
   }
   const responseHeaderSamples=(await Promise.all(responseHeaderCaptures)).filter(Boolean);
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
     layoutShifts:window.__mghalVitals?.layoutShifts??[],
     horizontalOverflow:document.documentElement.scrollWidth>innerWidth,
     footerDisplay:document.querySelector('.mghal-footer')?getComputedStyle(document.querySelector('.mghal-footer')).display:null,
     footerRect:(()=>{const r=document.querySelector('.mghal-footer')?.getBoundingClientRect();return r?{x:r.x,y:r.y,width:r.width,height:r.height}:null})(),
     footerAudit:window.__mghalFooterAudit??[],
     bodyClass:document.body.className,
     activeStylesheets:[...document.styleSheets].map(sheet=>sheet.href||'inline'),
     printMedia:matchMedia('print').matches,
     themeAtDomContentLoaded:window.__mghalThemeAudit?.initialTheme??null,
     themeAtFirstFrame:window.__mghalThemeAudit?.firstFrameTheme??null,
     themeChanges:window.__mghalThemeAudit?.changes??[],
    };
   }).catch(e=>({evaluationError:String(e)}));
   results.push({route,viewport:viewport.name,url:origin+route,status:responseStatus,error,elapsedMs:Date.now()-started,responseHeaderSamples,...metrics});
   await cdpSession.detach();
   await page.close();
  }
  await context.close();
 }
}finally{await browser.close();server?.kill('SIGTERM')}
const report={generatedAt:new Date().toISOString(),targetOrigin:origin,sourceCommit:process.env.GITHUB_SHA||null,environment:localServer?'local candidate production build; read-only browser measurement':'explicitly configured external origin; read-only browser measurement',limitations:['Lab data from one CI runner and one pass; repeat for stable comparison.','Transfer sizes are browser-reported and may be zero for cross-origin resources without timing/size exposure.','LCP/CLS observers capture the page lifecycle available during the 2.5s post-load observation window; not field Core Web Vitals.','INP, CrUX, CPU/network throttling and authenticated journeys are not measured.'],routes,viewports:viewports.map(({name,width,height})=>({name,width,height})),results};
await mkdir('artifacts',{recursive:true});
await writeFile('artifacts/performance-baseline.json',JSON.stringify(report,null,2)+'\n');
const failed=results.filter(x=>!x.status||x.status>=400||x.error);
console.log(JSON.stringify({targetOrigin:origin,measurements:results.length,failedRoutes:failed.map(x=>({route:x.route,viewport:x.viewport,status:x.status,error:x.error})),summary:results.map(x=>({route:x.route,viewport:x.viewport,status:x.status,domContentLoadedMs:x.domContentLoadedMs,lcpMs:x.lcpMs,cls:x.cls,sameOriginTransferBytes:x.sameOriginTransferBytes,horizontalOverflow:x.horizontalOverflow}))},null,2));
if(failed.length)process.exitCode=1;
