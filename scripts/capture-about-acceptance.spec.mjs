import { test, expect } from 'playwright/test';
import { spawn } from 'node:child_process';
import { mkdir } from 'node:fs/promises';

const baseURL='http://127.0.0.1:3000';
const outputDir='artifacts/about-v2-acceptance';
let server;

test.beforeAll(async()=>{
  await mkdir(outputDir,{recursive:true});
  server=spawn('npm',['start','--','--hostname','127.0.0.1'],{stdio:'ignore'});
  let ready=false;
  for(let attempt=0;attempt<60;attempt++){
    try{
      const response=await fetch(baseURL+'/about');
      if(response.ok){ready=true;break;}
    }catch{}
    await new Promise(resolve=>setTimeout(resolve,1000));
  }
  if(!ready)throw new Error('Next.js production server did not become ready for About acceptance screenshots.');
});

test.afterAll(async()=>{
  if(server&&!server.killed)server.kill('SIGTERM');
});

test('capture all About V2 locales, tracks, viewports and themes',async({page})=>{
  test.setTimeout(240000);
  const locales=[
    {id:'ar',path:'/about',personalName:/مسيرتي الشخصية/},
    {id:'en',path:'/en/about',personalName:/My Journey/}
  ];
  const themes=['dark','light'];
  const viewports=[
    {id:'375',width:375,height:900},
    {id:'1440',width:1440,height:1000}
  ];
  for(const locale of locales){
    for(const theme of themes){
      for(const viewport of viewports){
        await page.setViewportSize({width:viewport.width,height:viewport.height});
        await page.goto(baseURL+locale.path,{waitUntil:'networkidle'});
        await page.evaluate(value=>localStorage.setItem('mghal:theme',value),theme);
        await page.reload({waitUntil:'networkidle'});
        await expect(page.locator('.ab2')).toBeVisible();
        await expect(page.locator('html')).toHaveAttribute('data-mghal-theme',theme);
        const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);
        expect(overflow,'About page must not overflow horizontally').toBe(false);
        await page.screenshot({path:outputDir+`/about-${locale.id}-professional-${viewport.id}-${theme}.png`,fullPage:true,animations:'disabled'});
        const personalButton=page.getByRole('button',{name:locale.personalName});
        await personalButton.click();
        await expect(page.locator('.ab2-milestone')).toHaveCount(5);
        await page.screenshot({path:outputDir+`/about-${locale.id}-personal-${viewport.id}-${theme}.png`,fullPage:true,animations:'disabled'});
      }
    }
  }
});
