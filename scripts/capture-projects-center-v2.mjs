import {mkdir,writeFile} from 'node:fs/promises';
import {spawn,execFileSync} from 'node:child_process';
import {chromium} from 'playwright';
import path from 'node:path';

const root=process.cwd();
const out=path.join(root,'artifacts','projects-center-v2');
const zipPath=path.join(root,'artifacts','projects-center-v2-screenshots.zip');
const server=spawn('npm',['run','start'],{cwd:root,env:{...process.env,PORT:'3000'},stdio:'ignore'});
let browser;
async function waitForServer(){
 const started=Date.now();
 while(Date.now()-started<90000){
  try{const response=await fetch('http://127.0.0.1:3000/projects');if(response.ok)return;}catch{}
  await new Promise(resolve=>setTimeout(resolve,1000));
 }
 throw new Error('Next.js production server did not become ready within 90 seconds.');
}
try{
 await mkdir(out,{recursive:true});
 await waitForServer();
 browser=await chromium.launch({headless:true,args:['--no-sandbox']});
 const viewports=[{name:'mobile-375',width:375,height:812},{name:'desktop-1440',width:1440,height:900}];
 const themes=['dark','light'];
 const pages=[{name:'projects',url:'/projects',expectedChapters:0},{name:'project-waynah',url:'/projects/waynah',expectedChapters:8},{name:'project-al-manar',url:'/projects/al-manar-university-schedule-system',expectedChapters:8}];
 for(const viewport of viewports){
  for(const theme of themes){
   const context=await browser.newContext({viewport:{width:viewport.width,height:viewport.height},deviceScaleFactor:1,colorScheme:theme});
   await context.addCookies([{name:'portfolio-locale',value:'ar',url:'http://127.0.0.1:3000/'}]);
   const page=await context.newPage();
   for(const target of pages){
    const response=await page.goto('http://127.0.0.1:3000'+target.url,{waitUntil:'networkidle',timeout:60000});
    if(!response||!response.ok())throw new Error('Page failed: '+target.url+' ('+(response&&response.status())+')');
    await page.evaluate((mode)=>{document.documentElement.setAttribute('data-mghal-theme',mode);},theme);
    await page.waitForTimeout(350);
    if(target.expectedChapters){
     const count=await page.locator('details.p2-chapter').count();
     if(count!==target.expectedChapters)throw new Error('Expected eight detail chapters on '+target.url+' but found '+count);
    }else{
     if(await page.locator('.p2-project-card').count()===0)throw new Error('Project archive did not render project cards.');
     if(await page.locator('.p2-search input').count()!==1)throw new Error('Project search control is missing.');
    }
    const file=path.join(out,viewport.name,theme,target.name+'.png');
    await mkdir(path.dirname(file),{recursive:true});
    await page.screenshot({path:file,fullPage:true,animations:'disabled'});
    console.log('Captured '+viewport.name+' / '+theme+' / '+target.name);
   }
   await context.close();
  }
 }
 await writeFile(path.join(out,'README.txt'),'M.GH.AL Projects Center v2 acceptance screenshots\nViewports: mobile-375 (375x812), desktop-1440 (1440x900)\nThemes: dark, light\nRoutes: /projects, /projects/waynah, /projects/al-manar-university-schedule-system\nCaptured from the local production build on the pull-request branch.\n');
 execFileSync('zip',['-qr',zipPath,'projects-center-v2'],{cwd:path.join(root,'artifacts')});
 console.log('Captured twelve screenshots and created '+zipPath);
}finally{
 if(browser)await browser.close();
 server.kill('SIGTERM');
}
