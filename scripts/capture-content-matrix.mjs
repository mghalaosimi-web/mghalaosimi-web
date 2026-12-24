import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,readdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

const playwrightModule=process.env.PLAYWRIGHT_MODULE;
if(!playwrightModule) throw new Error('PLAYWRIGHT_MODULE must point to the installed Playwright package entry.');
const {chromium}=await import(pathToFileURL(playwrightModule).href);
const baseURL='http://127.0.0.1:3000';
const outputDir='artifacts/content-acceptance';
const routes=[
  ['home','/'],['about','/about'],['skills','/skills'],['projects','/projects'],
  ['labs','/labs'],['research','/research'],['credentials','/credentials'],
  ['diaries','/diaries'],['posts','/posts'],['contact','/contact'],['photos','/photos'],
  ['organizations','/organizations'],['institutions','/institutions'],['edunivora','/edunivora']
];
const locales=['ar','en'];
const themes=['dark','light'];
const viewports=[
  {id:'320x740',width:320,height:740},
  {id:'375x812',width:375,height:812},
  {id:'768x1024',width:768,height:1024},
  {id:'1024x900',width:1024,height:900},
  {id:'1440x1000',width:1440,height:1000}
];
await mkdir(outputDir,{recursive:true});
const server=spawn('npm',['start','--','--hostname','127.0.0.1'],{stdio:'ignore',env:{...process.env}});
let browser;
const pageErrors=[];
try{
  let ready=false;
  for(let i=0;i<60;i++){
    try{const response=await fetch(baseURL+'/');if(response.ok){ready=true;break;}}catch{}
    await new Promise(resolve=>setTimeout(resolve,1000));
  }
  if(!ready) throw new Error('Next.js production server did not become ready for content acceptance captures.');
  browser=await chromium.launch({headless:true});
  for(const locale of locales){
    for(const theme of themes){
      for(const viewport of viewports){
        const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height},deviceScaleFactor:1});
        await context.addCookies([{name:'portfolio-locale',value:locale,domain:'127.0.0.1',path:'/',httpOnly:true,sameSite:'Lax'}]);
        await context.addInitScript(value=>localStorage.setItem('mghal:theme',value),theme);
        for(const [key,path] of routes){
          const page=await context.newPage();
          page.on('pageerror',error=>pageErrors.push({locale,theme,viewport:viewport.id,path,message:error.message,stack:error.stack||''}));
          page.on('console',message=>{if(message.type()==='error'&&/hydration|did not match|server html|react error #418/i.test(message.text()))pageErrors.push({locale,theme,viewport:viewport.id,path,console:message.text()});});
          const localizedPath=locale==='en'?'/en'+(path==='/'?'':path):path;
          const response=await page.goto(baseURL+localizedPath,{waitUntil:'networkidle',timeout:60000});
          assert.ok(response&&response.ok(),locale+'/'+theme+'/'+viewport.id+' '+path+' returned '+(response?.status()??'no response'));
          await page.locator('main#main, main, [data-main-content]').first().waitFor({state:'visible',timeout:15000});
          const metrics=await page.evaluate(()=>({
            width:document.documentElement.clientWidth,
            scrollWidth:document.documentElement.scrollWidth,
            direction:document.documentElement.dir,
            language:document.documentElement.lang,
            brandTokens:{
              navy:getComputedStyle(document.documentElement).getPropertyValue('--mghal-brand-navy').trim().toUpperCase(),
              blue:getComputedStyle(document.documentElement).getPropertyValue('--mghal-brand-blue').trim().toUpperCase(),
              gold:getComputedStyle(document.documentElement).getPropertyValue('--mghal-brand-gold').trim().toUpperCase()
            }
          }));
          assert.ok(metrics.scrollWidth<=metrics.width+1,
            locale+'/'+theme+'/'+viewport.id+' '+path+' horizontal overflow: '+JSON.stringify(metrics));
          assert.equal(metrics.language,locale,'Document language mismatch for '+path);
          assert.equal(metrics.direction,locale==='ar'?'rtl':'ltr','Document direction mismatch for '+path);
          const expectedBrandTokens=theme==='dark'
            ?{navy:'#0B1220',blue:'#315A85',gold:'#D4AF37'}
            :{navy:'#0F2958',blue:'#1E3A8A',gold:'#E5850A'};
          assert.deepEqual(metrics.brandTokens,expectedBrandTokens,
            locale+'/'+theme+'/'+viewport.id+' '+path+' computed brand token mismatch: '+JSON.stringify(metrics.brandTokens));
          const brokenImages=await page.evaluate(()=>Array.from(document.images)
            .filter(image=>image.complete&&image.naturalWidth===0)
            .map(image=>({src:image.currentSrc||image.src,alt:image.alt})));
          assert.deepEqual(brokenImages,[],locale+'/'+theme+'/'+viewport.id+' '+path+' contains broken images: '+JSON.stringify(brokenImages));
          if(path==='/'){
            const portraitAlt=locale==='ar'?'محمد غالب ناصر العصيمي — M.GH.AL':'Mohammed Ghaleb Alaosimi';
            const portraitSelector='img.hv-portrait-image[alt="'+portraitAlt+'"]';
            await page.locator(portraitSelector).first().waitFor({state:'attached',timeout:15000});
            await page.waitForFunction(alt=>{
              const image=Array.from(document.images).find(item=>item.alt===alt);
              return Boolean(image&&image.complete&&image.naturalWidth>0&&image.naturalHeight>0);
            },portraitAlt,{timeout:20000});
            const portrait=await page.locator(portraitSelector).evaluateAll(images=>images.map(image=>({
              complete:image.complete,width:image.naturalWidth,height:image.naturalHeight,alt:image.alt,src:image.currentSrc
            })));
            assert.equal(portrait.length,1,'The homepage must render exactly one canonical hero portrait for '+locale+'.');
            assert.ok(portrait.every(image=>image.complete&&image.width>0&&image.height>0),
              'The authentic homepage portrait must load successfully: '+JSON.stringify(portrait));
          }
          const safeKey=key+'-'+locale+'-'+viewport.id+'-'+theme;
          await page.screenshot({path:outputDir+'/'+safeKey+'.png',fullPage:true,animations:'disabled',timeout:60000});
          if(path==='/labs'){
            let firstLab=page.locator('.lx-lab-card').first();
            if(locale==='en'){
              await page.locator('.lx-search input').fill('Purdue Model');
              firstLab=page.locator('.lx-lab-card').filter({hasText:'ICS / SCADA & OT Security'});
              await firstLab.waitFor({state:'visible',timeout:10000});
              assert.equal(await page.locator('.lx-lab-card').count(),1,'English Labs search must find only the OT lab from its detailed objectives.');
              assert.ok((await page.locator('.lx-result-count').innerText()).includes('1 of 17'),'English Labs result count must update after detailed search.');
            }else{
              await firstLab.waitFor({state:'visible',timeout:10000});
            }
            await firstLab.click();
            const modal=page.locator('.lx-modal[role="dialog"][aria-modal="true"]');
            await modal.waitFor({state:'visible',timeout:10000});
            if(locale==='en')assert.ok((await modal.innerText()).includes('Purdue Model'),'English lab modal must show the selected track-specific objectives.');
            const tabs=modal.locator('.lx-modal-tabs [role="tab"]');
            assert.equal(await tabs.count(),3,locale+'/'+theme+'/'+viewport.id+' Labs modal must expose three tabs.');
            await tabs.nth(1).click();
            assert.equal(await tabs.nth(1).getAttribute('aria-selected'),'true','Labs modal method tab must become selected.');
            await modal.locator('[role="tabpanel"]').waitFor({state:'visible',timeout:10000});
            await page.screenshot({path:outputDir+'/'+safeKey+'-modal.png',fullPage:true,animations:'disabled',timeout:60000});
            await page.keyboard.press('Escape');
            await modal.waitFor({state:'hidden',timeout:10000});
            const focusRestored=await firstLab.evaluate(element=>element===document.activeElement);
            assert.ok(focusRestored,locale+'/'+theme+'/'+viewport.id+' Labs modal must return focus to its invoking card.');
          }
          await page.close();
        }
        await context.close();
      }
    }
  }
  assert.deepEqual(pageErrors,[],'Uncaught browser page errors: '+JSON.stringify(pageErrors,null,2));
  const screenshotCount=(await readdir(outputDir)).filter(file=>file.endsWith('.png')).length;
  assert.equal(screenshotCount,300,'Responsive acceptance must retain all 280 route screenshots and 20 Labs modal screenshots.');
  console.log('Bilingual responsive acceptance passed: 280 route screenshots plus 20 Labs modal screenshots across 14 routes × 2 locales × 2 themes × 5 viewports (320×740, 375×812, 768×1024, 1024×900, 1440×1000).');
}finally{
  if(browser) await browser.close();
  server.kill('SIGTERM');
}
