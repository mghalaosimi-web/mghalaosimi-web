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
        await page.goto(baseURL+'/about',{waitUntil:'networkidle'});
        await page.evaluate(value=>localStorage.setItem('mghal:theme',value),theme);
        await page.reload({waitUntil:'networkidle'});
        await page.waitForSelector('.ab2',{state:'visible'});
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
        await page.reload({waitUntil:'networkidle'});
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
    await page.goto(baseURL+'/about',{waitUntil:'networkidle'});
    const header=page.locator('[data-site-header]');
    const nav=header.locator('.mghal-primary-nav');
    const allLinks=nav.locator('a');
    assert.equal(await allLinks.count(),13,'All thirteen navigation destinations, including the More disclosure destinations, must render');
    const visibleLinks=await nav.locator(':scope > a').evaluateAll(nodes=>nodes.map(node=>{
      const r=node.getBoundingClientRect();
      return {text:node.textContent.trim(),left:r.left,right:r.right,width:r.width,scrollWidth:node.scrollWidth,clientWidth:node.clientWidth};
    }));
    const navRect=await nav.boundingBox();
    assert.equal(visibleLinks.length,6,'Six primary destinations must remain directly visible');
    assert.ok(visibleLinks.some(x=>x.text===(locale.id==='ar'?'الرئيسية':'Home')),'Home link must be present in full');
    assert.ok(visibleLinks.some(x=>x.text===(locale.id==='ar'?'التواصل':'Contact')),'Contact link must be present in full');
    for(const link of visibleLinks){
      assert.ok(link.width>0&&link.left>=navRect.x-1&&link.right<=navRect.x+navRect.width+1,`${locale.id} visible navigation link is clipped/outside the nav: ${link.text}`);
      assert.ok(link.scrollWidth<=link.clientWidth+1,`${locale.id} visible navigation label is text-clipped: ${link.text}`);
    }
    const more=nav.locator('details.mghal-nav-more');
    const moreSummary=more.locator('summary');
    assert.equal(await moreSummary.isVisible(),true,'More disclosure trigger must be visible');
    await moreSummary.click();
    const moreLinks=more.locator('.mghal-nav-more-links a');
    assert.equal(await moreLinks.count(),7,'All seven secondary destinations must be available in More');
    const menuRect=await more.locator('.mghal-nav-more-links').boundingBox();
    const viewport=page.viewportSize();
    assert.ok(menuRect&&viewport&&menuRect.x>=0&&menuRect.x+menuRect.width<=viewport.width+1,'More menu must remain within the viewport');
    for(const link of await moreLinks.all()){
      await link.waitFor({state:'visible'});
      const label=await link.evaluate(node=>{
        const r=node.getBoundingClientRect();
        return {text:node.textContent.trim(),left:r.left,right:r.right,top:r.top,bottom:r.bottom,scrollWidth:node.scrollWidth,clientWidth:node.clientWidth};
      });
      assert.ok(label.clientWidth>0&&label.scrollWidth<=label.clientWidth+1,`${locale.id} More menu label is clipped: ${label.text}`);
      assert.ok(label.left>=menuRect.x-1&&label.right<=menuRect.x+menuRect.width+1,`${locale.id} More menu item escapes its disclosure bounds: ${label.text}`);
    }
    assert.ok(await moreLinks.filter({hasText:locale.id==='ar'?'المنظمات':'Organizations'}).count()===1,'Organizations link must be present in More');
    assert.ok(await moreLinks.filter({hasText:locale.id==='ar'?'المؤسسات':'Institutions'}).count()===1,'Institutions link must be present in More');
    await page.screenshot({path:outputDir+`/header-${locale.id}-1440.png`,fullPage:false,animations:'disabled'});
    await moreSummary.click();
    assert.equal(await more.evaluate(node=>node.open),false,'More disclosure must close after its trigger is activated');
    await moreSummary.focus();
    await moreSummary.press('Enter');
    assert.equal(await more.evaluate(node=>node.open),true,'More disclosure must open with the keyboard');
    assert.equal(await moreLinks.first().isVisible(),true,'Secondary navigation links must be keyboard reachable');
    await moreSummary.press('Enter');
    assert.equal(await more.evaluate(node=>node.open),false,'More disclosure must close with the keyboard');
    await context.close();
  }

  const cvContext=await browser.newContext({viewport:{width:1440,height:1050},deviceScaleFactor:1});
  const cv=await cvContext.newPage();
  await cv.goto(baseURL+'/resume.html',{waitUntil:'networkidle'});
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
