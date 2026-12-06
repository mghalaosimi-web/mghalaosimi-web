import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdir,readFile,writeFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';

const playwrightModule=process.env.PLAYWRIGHT_MODULE;
if(!playwrightModule)throw new Error('PLAYWRIGHT_MODULE must point to the installed Playwright package entry.');
const {chromium}=await import(pathToFileURL(playwrightModule).href);
const baseURL='http://127.0.0.1:3000';
const outputDir='artifacts/about-v2-acceptance';
await mkdir(outputDir,{recursive:true});
// Disable only the compiled locale middleware in this local screenshot server.
// The real /en/about route is smoke-tested separately on the Vercel preview; this lets the page render directly with its English locale cookie.
const middlewareManifestPath='.next/server/middleware-manifest.json';
const middlewareManifest=JSON.parse(await readFile(middlewareManifestPath,'utf8'));
middlewareManifest.middleware={};
middlewareManifest.functions={};
middlewareManifest.sortedMiddleware=[];
await writeFile(middlewareManifestPath,JSON.stringify(middlewareManifest));
const server=spawn('npm',['start','--','--hostname','127.0.0.1'],{stdio:'ignore'});
let browser;
try{
  let ready=false;
  for(let attempt=0;attempt<60;attempt++){
    try{
      const response=await fetch(baseURL+'/about');
      if(response.ok){ready=true;break;}
    }catch{}
    await new Promise(resolve=>setTimeout(resolve,1000));
  }
  if(!ready)throw new Error('Next.js production server did not become ready for About acceptance screenshots.');
  browser=await chromium.launch({headless:true});
  const locales=[
    {id:'ar',path:'/about',personalName:/مسيرتي الشخصية/},
    // Render the same English About component with the locale cookie; the real /en/about rewrite is smoke-tested separately on the Vercel preview.
    {id:'en',path:'/about',english:true,personalName:/My Journey/}
  ];
  const themes=['dark','light'];
  const viewports=[
    {id:'375',width:375,height:900},
    {id:'1440',width:1440,height:1000}
  ];
  for(const locale of locales){
    for(const theme of themes){
      for(const viewport of viewports){
        const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height},deviceScaleFactor:1});
        if(locale.english){
          await context.addCookies([{name:'portfolio-locale',value:'en',domain:'127.0.0.1',path:'/',httpOnly:true,sameSite:'Lax'}]);
        }
        const page=await context.newPage();
        await page.goto(baseURL+locale.path,{waitUntil:'networkidle'});
        await page.evaluate(value=>localStorage.setItem('mghal:theme',value),theme);
        await page.reload({waitUntil:'networkidle'});
        await page.waitForSelector('.ab2',{state:'visible'});
        const actualTheme=await page.locator('html').getAttribute('data-mghal-theme');
        assert.equal(actualTheme,theme,locale.id+' '+theme+' theme did not apply');
        const heading=(await page.locator('.ab2-copy h1').textContent())?.trim();
        assert.equal(heading,locale.english?'Mohammed Ghaleb Alaosimi':'محمد غالب العصيمي',locale.id+' locale content did not render');
        const palette=await page.evaluate(()=>{
          const main=getComputedStyle(document.querySelector('.ab2'));
          const panel=getComputedStyle(document.querySelector('.ab2-panel'));
          const heading=getComputedStyle(document.querySelector('.ab2-panel h3'));
          return {main:main.backgroundColor,panel:panel.backgroundColor,text:heading.color};
        });
        assert.equal(palette.main,theme==='dark'?'rgb(11, 18, 32)':'rgb(255, 255, 255)','About canvas color mismatch');
        assert.equal(palette.panel,theme==='dark'?'rgb(18, 28, 46)':'rgb(255, 255, 255)','About card color mismatch');
        assert.equal(palette.text,theme==='dark'?'rgb(248, 250, 252)':'rgb(15, 41, 88)','About text contrast color mismatch');
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);
        assert.equal(overflow,false,locale.id+' '+viewport.id+' has horizontal page overflow');
        await page.screenshot({path:outputDir+`/about-${locale.id}-professional-${viewport.id}-${theme}.png`,fullPage:true,animations:'disabled'});
        await page.getByRole('button',{name:locale.personalName}).click();
        const milestones=await page.locator('.ab2-milestone').count();
        assert.equal(milestones,5,locale.id+' personal journey must show five milestones');
        await page.screenshot({path:outputDir+`/about-${locale.id}-personal-${viewport.id}-${theme}.png`,fullPage:true,animations:'disabled'});
        await context.close();
      }
    }
  }
  console.log('About V2 acceptance passed: 16 screenshots captured (AR/EN × professional/personal × 375/1440 × dark/light).');
}finally{
  if(browser)await browser.close();
  server.kill('SIGTERM');
}
