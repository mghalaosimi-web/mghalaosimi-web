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
  {id:'430x932',width:430,height:932},
  {id:'768x1024',width:768,height:1024},
  {id:'1024x900',width:1024,height:900},
  {id:'1440x1000',width:1440,height:1000}
];
await mkdir(outputDir,{recursive:true});
const server=spawn('npm',['start','--','--hostname','127.0.0.1'],{stdio:'ignore',env:{...process.env}});
let browser;
const pageErrors=[];
const externalImageCache=new Map();
const externalTransientFailures=new Set();
const FALLBACK_SVG=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><rect width="128" height="128" rx="16" fill="#172B4D"/><text x="64" y="70" fill="#D4AF37" font-family="sans-serif" font-size="18" text-anchor="middle">M.GH.AL</text></svg>');
async function fetchExternalAssetWithRetry(url){
  if(externalImageCache.has(url)) return externalImageCache.get(url);
  let lastError=null;
  for(let attempt=1;attempt<=3;attempt+=1){
    try{
      const response=await fetch(url,{signal:AbortSignal.timeout(8000),redirect:'follow'});
      if(response.ok){
        const entry={ok:true,contentType:response.headers.get('content-type')||'application/octet-stream',body:Buffer.from(await response.arrayBuffer())};
        externalImageCache.set(url,entry);
        return entry;
      }
      if(response.status===404||response.status===410){
        const entry={ok:false,transient:false,status:response.status};
        externalImageCache.set(url,entry);
        return entry;
      }
      lastError=new Error('HTTP '+response.status);
    }catch(error){
      lastError=error;
    }
    if(attempt<3) await new Promise(resolve=>setTimeout(resolve,400*attempt));
  }
  const entry={ok:false,transient:true,error:String(lastError||'transient failure')};
  externalImageCache.set(url,entry);
  externalTransientFailures.add(url);
  console.warn('Warning: external GitHub image transiently unavailable in CI ('+url+'): '+entry.error);
  return entry;
}
async function installExternalImageRoute(context){
  await context.route(/^https:\/\/(?:raw\.githubusercontent\.com|github\.com)\//,async route=>{
    const url=route.request().url();
    const result=await fetchExternalAssetWithRetry(url);
    if(result.ok){
      await route.fulfill({status:200,contentType:result.contentType,body:result.body});
      return;
    }
    if(result.transient){
      await route.fulfill({status:200,contentType:'image/svg+xml; charset=utf-8',body:FALLBACK_SVG});
      return;
    }
    await route.fulfill({status:result.status||404,contentType:'text/plain',body:'Not found'});
  });
}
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
        await installExternalImageRoute(context);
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
          const brokenImages=(await page.evaluate(()=>Array.from(document.images)
            .filter(image=>image.complete&&image.naturalWidth===0)
            .map(image=>({src:image.currentSrc||image.src,alt:image.alt}))))
            .filter(image=>!externalTransientFailures.has(image.src));
          assert.deepEqual(brokenImages,[],locale+'/'+theme+'/'+viewport.id+' '+path+' contains broken images: '+JSON.stringify(brokenImages));
          if(path==='/contact' && viewport.id==='375x812'){
            const contactForm=page.locator('form.contact-form');
            assert.equal(await contactForm.count(),1,locale+' contact form must render exactly once.');
            const submit=contactForm.locator('button[type="submit"]');
            assert.equal(await submit.isDisabled(),true,'Contact submission must stay disabled until consent is given.');
            await contactForm.locator('input[type="checkbox"]').check();
            assert.equal(await submit.isDisabled(),false,'Contact submission must enable after consent.');
            let interceptedRequests=0;
            await page.route('**/api/public/contact-messages',async route=>{
              interceptedRequests+=1;
              if(interceptedRequests===1){
                await new Promise(resolve=>setTimeout(resolve,250));
                await route.fulfill({status:503,contentType:'application/json',body:JSON.stringify({success:false,error:{message:locale==='en'?'E2E simulated failure':'فشل اختباري محاكى'}})});
              }else{
                await route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({success:true})});
              }
            });
            await submit.click();
            assert.equal(interceptedRequests,0,'An empty contact form must not send a request.');
            assert.equal(await contactForm.locator('input:invalid,textarea:invalid').count(),4,'All four required text fields must be validated before sending.');
            await contactForm.locator('input[name="name"]').fill('M.GH.AL E2E');
            await contactForm.locator('input[name="email"]').fill('e2e@example.test');
            await contactForm.locator('input[name="subject"]').fill('Public test inquiry');
            await contactForm.locator('textarea[name="message"]').fill('This is a simulated Playwright form submission.');
            const failedSubmit=submit.click();
            await page.waitForFunction(()=>document.querySelector('.contact-form button[type="submit"]')?.disabled===true,{timeout:5000});
            assert.ok((await submit.innerText()).includes(locale==='en'?'Sending…':'جارٍ الإرسال…'),'Contact form must expose its loading state.');
            await failedSubmit;
            assert.equal(interceptedRequests,1,'The first valid form attempt must be intercepted before any backend request.');
            const contactError=page.locator('.contact-form-wrap > p.form-error[role="alert"]');
            await contactError.waitFor({state:'visible',timeout:5000});
            const renderedError=await contactError.innerText();
            assert.ok(renderedError.includes(locale==='en'?'E2E simulated failure':'فشل اختباري محاكى'),
              'Contact form must render the API-provided error message in its own alert. Actual alert: '+JSON.stringify(renderedError));
            await submit.click();
            assert.equal(interceptedRequests,2,'The retry must also remain intercepted in the browser.');
            const contactSuccess=page.locator('.contact-form-wrap > p.form-success[role="status"]');
            await contactSuccess.waitFor({state:'visible',timeout:5000});
            const renderedSuccess=await contactSuccess.innerText();
            assert.ok(renderedSuccess.includes(locale==='en'?'sent successfully':'وصلت رسالتك بنجاح'),
              'Contact form must render its localized success state. Actual status: '+JSON.stringify(renderedSuccess));
            assert.equal(await contactForm.locator('input[name="name"]').inputValue(),'','Successful submission must clear the name field.');
            assert.equal(await contactForm.locator('input[type="checkbox"]').isChecked(),false,'Successful submission must reset consent.');
            assert.equal(await submit.isDisabled(),true,'Successful submission must return to the consent-required state.');
          }
          if(path==='/'){
            const portraitAlt=locale==='ar'?'محمد غالب ناصر العصيمي — M.GH.AL':'Mohammed Ghaleb Alaosimi — M.GH.AL';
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
            const labSearch=page.locator('.lx-search input');
            if(locale==='en'){
              await labSearch.fill('Purdue Model');
              firstLab=page.locator('.lx-lab-card').filter({hasText:'ICS / SCADA & OT Security'});
              await firstLab.waitFor({state:'visible',timeout:10000});
              assert.equal(await page.locator('.lx-lab-card').count(),1,'English Labs search must find only the OT lab from its detailed objectives.');
              assert.ok((await page.locator('.lx-result-count').innerText()).includes('1 of 17'),'English Labs result count must update after detailed search.');
            }else{
              await firstLab.waitFor({state:'visible',timeout:10000});
            }
            await labSearch.fill('mghal-e2e-no-match-98765');
            assert.equal(await page.locator('.lx-empty').count(),1,locale+' Labs must render the empty-search state.');
            assert.equal(await page.locator('.lx-lab-card').count(),0,locale+' Labs empty-search state must hide all cards.');
            await labSearch.fill('');
            await firstLab.waitFor({state:'visible',timeout:10000});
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
  assert.equal(screenshotCount,360,'Responsive acceptance must retain all 336 route screenshots and 24 Labs modal screenshots.');
  console.log('Bilingual responsive acceptance passed: 336 route screenshots plus 24 Labs modal screenshots across 14 routes × 2 locales × 2 themes × 6 viewports (320×740, 375×812, 430×932, 768×1024, 1024×900, 1440×1000).');
}finally{
  if(browser) await browser.close();
  server.kill('SIGTERM');
}
