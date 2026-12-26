import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

const playwrightModule=process.env.PLAYWRIGHT_MODULE;
if(!playwrightModule)throw new Error('PLAYWRIGHT_MODULE must point to the installed Playwright package entry.');
const {chromium}=await import(pathToFileURL(playwrightModule).href);
const baseURL='http://127.0.0.1:3000';
const outputDir='artifacts/about-v2-acceptance';
await mkdir(outputDir,{recursive:true});
const server=spawn('npm',['start','--','--hostname','127.0.0.1'],{stdio:'ignore',env:{...process.env}});
let browser;
try{
  let ready=false;
  for(let attempt=0;attempt<60;attempt++){
    try{const response=await fetch(baseURL+'/about');if(response.ok){ready=true;break;}}catch{}
    await new Promise(resolve=>setTimeout(resolve,1000));
  }
  if(!ready)throw new Error('Next.js production server did not become ready for About acceptance screenshots.');
  browser=await chromium.launch({headless:true});
  const locales=[{id:'ar',path:'/about',heading:'محمد غالب ناصر العصيمي',personalName:'مسيرتي الشخصية'},{id:'en',path:'/about',heading:'Mohammed Ghaleb Alaosimi',personalName:'My Journey'}];
  const themes=['dark','light'];
  const viewports=[{id:'375',width:375,height:900},{id:'1440',width:1440,height:1000}];
  for(const locale of locales){
    for(const theme of themes){
      for(const viewport of viewports){
        const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height},deviceScaleFactor:1});
        await context.addCookies([{name:'portfolio-locale',value:locale.id,domain:'127.0.0.1',path:'/',httpOnly:true,sameSite:'Lax'}]);
        const page=await context.newPage();
        if(locale.id==='en')await page.setExtraHTTPHeaders({'x-mghal-about-acceptance':'mghal-about-v2-ci-only'});
        console.log('Capturing isolated About track:',locale.id,theme,viewport.id);
        await page.goto(baseURL+'/about',{waitUntil:'domcontentloaded'});
        await page.locator('.ab2').waitFor({state:'visible',timeout:15000});
        await page.waitForFunction(expected=>document.querySelector('.ab2-copy h1')?.textContent?.trim()===expected,locale.heading,{timeout:10000});
        await page.evaluate(value=>localStorage.setItem('mghal:theme',value),theme);
        await page.reload({waitUntil:'domcontentloaded'});
        await page.locator('.ab2').waitFor({state:'visible',timeout:15000});
        await page.waitForFunction(expected=>document.querySelector('.ab2-copy h1')?.textContent?.trim()===expected,locale.heading,{timeout:10000});
        assert.equal((await page.locator('.ab2-copy h1').textContent())?.trim(),locale.heading,locale.id+' locale content did not render');
        assert.equal(await page.locator('#ab2-professional').count(),1,'Professional track must be the default track');
        assert.equal(await page.locator('#ab2-personal').count(),0,'Personal track must not be stacked into professional view');
        const professionalHeight=await page.evaluate(()=>document.documentElement.scrollHeight);
        const professionalContent=(await page.locator('.ab2').innerText()).trim();
        await page.screenshot({path:outputDir+`/about-${locale.id}-professional-${viewport.id}-${theme}.png`,fullPage:true,animations:'disabled'});
        await page.getByRole('button',{name:new RegExp(locale.personalName)}).click();
        await page.waitForURL(/track=journey/);
        assert.equal(await page.locator('#ab2-professional').count(),0,'Professional track must disappear in personal view');
        assert.equal(await page.locator('#ab2-personal').count(),1,'Personal track must be the only content track');
        assert.equal(await page.locator('#ab2-personal .ab2-milestone').count(),5,'Personal track must show all five complete milestones');
        const personalHeight=await page.evaluate(()=>document.documentElement.scrollHeight);
        const personalContent=(await page.locator('.ab2').innerText()).trim();
        assert.notEqual(personalContent,professionalContent,'Personal and professional tracks must render distinct content');
        console.log(`Verified distinct tracks at ${viewport.id}px (${theme}): professional=${professionalHeight}px, personal=${personalHeight}px`);
        await page.screenshot({path:outputDir+`/about-${locale.id}-personal-${viewport.id}-${theme}.png`,fullPage:true,animations:'disabled'});
        await page.reload({waitUntil:'domcontentloaded'});
        assert.equal(await page.locator('#ab2-personal').count(),1,'Direct ?track=journey link must render the personal journey after reload');
        assert.equal(await page.locator('#ab2-professional').count(),0,'Direct ?track=journey link must keep the professional section hidden');
        await context.close();
      }
    }
  }

  for(const locale of locales){
    const context=await browser.newContext({viewport:{width:1440,height:1000},deviceScaleFactor:1});
    await context.addCookies([{name:'portfolio-locale',value:locale.id,domain:'127.0.0.1',path:'/',httpOnly:true,sameSite:'Lax'}]);
    const page=await context.newPage();
    if(locale.id==='en')await page.setExtraHTTPHeaders({'x-mghal-about-acceptance':'mghal-about-v2-ci-only'});
    await page.goto(baseURL+'/about',{waitUntil:'domcontentloaded'});
    await page.locator('[data-site-header]').waitFor({state:'visible',timeout:15000});
    const header=page.locator('[data-site-header]');
    const nav=header.locator('.mghal-primary-nav');
    const allLinks=nav.locator('a');
    assert.equal(await allLinks.count(),10,'The current primary navigation contract must render all ten destinations, including EduNivora.');
    const hrefs=await allLinks.evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')));
    assert.equal(new Set(hrefs).size,10,'All ten primary navigation destinations must be unique');
    const visibleLinks=await nav.locator(':scope > a').evaluateAll(nodes=>nodes.map(node=>{
      const r=node.getBoundingClientRect();
      return {text:node.textContent.trim(),left:r.left,right:r.right,width:r.width,scrollWidth:node.scrollWidth,clientWidth:node.clientWidth};
    }));
    const navRect=await nav.boundingBox();
    assert.equal(visibleLinks.length,10,'All ten destinations must be direct primary navigation links; no More disclosure is used');
    assert.ok(visibleLinks.some(x=>x.text===(locale.id==='ar'?'الرئيسية':'Home')),'Home link must be present in full');
    assert.ok(visibleLinks.some(x=>x.text===(locale.id==='ar'?'المعامل':'Labs')),'Labs link must be present in full');
    for(const link of visibleLinks){
      assert.ok(link.width>0&&link.left>=navRect.x-1&&link.right<=navRect.x+navRect.width+1,`${locale.id} visible navigation link is clipped/outside the nav: ${link.text}`);
      assert.ok(link.scrollWidth<=link.clientWidth+1,`${locale.id} visible navigation label is text-clipped: ${link.text}`);
    }
    await page.screenshot({path:outputDir+`/header-${locale.id}-1440.png`,fullPage:false,animations:'disabled'});
    await context.close();
  }

  for(const locale of locales){
    const context=await browser.newContext({viewport:{width:375,height:812},deviceScaleFactor:1,isMobile:true,hasTouch:true});
    await context.addCookies([{name:'portfolio-locale',value:locale.id,domain:'127.0.0.1',path:'/',httpOnly:true,sameSite:'Lax'}]);
    const page=await context.newPage();
    await page.goto(baseURL+(locale.id==='en'?'/en':'/'),{waitUntil:'domcontentloaded'});
    await page.locator('main#main').waitFor({state:'visible',timeout:15000});
    assert.equal(await page.locator('html').getAttribute('lang'),locale.id,locale.id+' swipe fixture must load in the requested locale');
    // Wait for SiteHeader hydration to attach the real touch listeners before dispatching a gesture.
    await page.waitForFunction(()=>document.documentElement.dataset.mghalPageSwipeReady==='true',{timeout:10000});
    const startX=locale.id==='ar'?120:220;
    const endX=locale.id==='ar'?220:120;
    await page.evaluate(({startX,endX})=>{
      const target=document.querySelector('main#main');
      if(!target||typeof Touch==='undefined'||typeof TouchEvent==='undefined')throw new Error('Synthetic touch events are unavailable in this Chromium context.');
      const start=new Touch({identifier:101,target,clientX:startX,clientY:360});
      const finish=new Touch({identifier:101,target,clientX:endX,clientY:362});
      target.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,cancelable:true,touches:[start],targetTouches:[start],changedTouches:[start]}));
      target.dispatchEvent(new TouchEvent('touchend',{bubbles:true,cancelable:true,touches:[],targetTouches:[],changedTouches:[finish]}));
    },{startX,endX});
    const expectedAboutPath=locale.id==='en'?'/en/about':'/about';
    // Next.js middleware may expose the locale prefix during a redirect or retain the
    // rewritten shared pathname. Assert the actual destination content and locale,
    // not one transient URL representation.
    await page.waitForFunction(({expectedPath,localeId})=>{
      const path=window.location.pathname;
      const pathMatches=path===expectedPath||(localeId==='en'&&path==='/about');
      const main=document.querySelector('main#main');
      const heading=main?.querySelector('h1')?.textContent||'';
      const contentMatches=localeId==='en'?heading.includes('Mohammed Ghaleb'):heading.includes('محمد غالب');
      return pathMatches&&contentMatches&&document.documentElement.lang===localeId;
    },{expectedPath:expectedAboutPath,localeId:locale.id},{timeout:10000});
    const aboutMain=page.locator('main#main');
    await aboutMain.waitFor({state:'visible',timeout:10000});
    assert.equal(await aboutMain.count(),1,'About destination must render after the swipe');
    assert.equal(await page.locator('main#main h1').textContent().then(value=>value?.includes(locale.id==='en'?'Mohammed Ghaleb':'محمد غالب')),true,locale.id+' About destination must render the correct localized heading');
    console.log('Verified emulated mobile page swipe:',locale.id,'Home → About');

    await page.goto(baseURL+'/projects/waynah',{waitUntil:'domcontentloaded'});
    await page.locator('main#main').waitFor({state:'visible',timeout:15000});
    const nestedUrl=page.url();
    await page.evaluate(({startX,endX})=>{
      const target=document.querySelector('main#main');
      if(!target)return;
      const start=new Touch({identifier:102,target,clientX:startX,clientY:360});
      const finish=new Touch({identifier:102,target,clientX:endX,clientY:362});
      target.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,cancelable:true,touches:[start],targetTouches:[start],changedTouches:[start]}));
      target.dispatchEvent(new TouchEvent('touchend',{bubbles:true,cancelable:true,touches:[],targetTouches:[],changedTouches:[finish]}));
    },{startX,endX});
    await page.waitForTimeout(250);
    assert.equal(page.url(),nestedUrl,locale.id+' nested project details must not participate in page swipes');
    await context.close();
  }

  const cvContext=await browser.newContext({viewport:{width:1440,height:1050},deviceScaleFactor:1});
  const cv=await cvContext.newPage();
  await cv.goto(baseURL+'/resume.html',{waitUntil:'domcontentloaded'});
  await cv.locator('.sheet').waitFor({state:'visible',timeout:15000});
  await cv.emulateMedia({media:'print'});
  assert.equal(await cv.locator('body').getAttribute('class'),'resume-page','CV must activate the dedicated print stylesheet');
  assert.equal(await cv.locator('.top').evaluate(el=>getComputedStyle(el).display),'none','Site header must be hidden in print output');
  assert.equal(await cv.locator('.sheet').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 255, 255)','Print sheet must have a pure white background');
  assert.equal(await cv.locator('.sheet').evaluate(el=>getComputedStyle(el).boxShadow),'none','Print sheet must not use a dark/heavy screen shadow');
  assert.equal(await cv.locator('.foot').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 255, 255)','CV footer must stay pure white in print output');
  assert.equal(await cv.locator('.item').first().evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(255, 255, 255)','CV content cards must stay white in print output');
  assert.equal(await cv.locator('.portrait').evaluate(el=>el.complete&&el.naturalWidth>0),true,'CV portrait must load in print preview');
  await cv.screenshot({path:outputDir+'/cv-print-preview.png',fullPage:true,animations:'disabled'});
  await cvContext.close();

  console.log('About V2 acceptance passed: 16 isolated-track screenshots, 2 unclipped 1440px header captures, and a clean A4 CV print preview.');
}finally{
  if(browser)await browser.close();
  server.kill('SIGTERM');
}
