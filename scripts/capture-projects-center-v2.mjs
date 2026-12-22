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
    const bottomNavDisplay=await page.locator('.mghal-mobile-bottom-nav').evaluate((element)=>getComputedStyle(element).display);
    const expectedBottomNavDisplay=viewport.width>=768?'none':'grid';
    if(bottomNavDisplay!==expectedBottomNavDisplay)throw new Error('Bottom navigation display mismatch at '+viewport.width+'px: expected '+expectedBottomNavDisplay+', received '+bottomNavDisplay+'.');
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
 const englishContext=await browser.newContext({viewport:{width:375,height:812},deviceScaleFactor:1,colorScheme:'dark'});
 await englishContext.addCookies([{name:'portfolio-locale',value:'en',url:'http://127.0.0.1:3000/'}]);
 const englishPage=await englishContext.newPage();
 const englishResponse=await englishPage.goto('http://127.0.0.1:3000/en/projects',{waitUntil:'networkidle',timeout:60000});
 if(!englishResponse||!englishResponse.ok())throw new Error('English project archive did not load.');
 const search=englishPage.locator('.p2-search input');
 await search.fill('WAYNAH');
 const matchingCard=englishPage.locator('.p2-project-card').filter({hasText:'WAYNAH'});
 await matchingCard.first().waitFor({state:'visible',timeout:10000});
 if(await matchingCard.count()!==1)throw new Error('English project search did not find the matching localized project description.');
 const detailHref=await matchingCard.locator('.p2-actions a').first().getAttribute('href');
 if(detailHref!=='/en/projects/waynah')throw new Error('English project library link lost its locale prefix: '+detailHref);
 const searchScreenshot=path.join(out,'english','mobile-375','dark','english-search-results.png');
 await mkdir(path.dirname(searchScreenshot),{recursive:true});
 await englishPage.screenshot({path:searchScreenshot,fullPage:true,animations:'disabled'});
 const detailResponse=await englishPage.goto('http://127.0.0.1:3000'+detailHref,{waitUntil:'networkidle',timeout:60000});
 if(!detailResponse||!detailResponse.ok())throw new Error('English project detail route did not load: '+detailHref);
 const canonical=await englishPage.locator('link[rel="canonical"]').getAttribute('href');
 if(!canonical||!canonical.endsWith('/en/projects/waynah'))throw new Error('English project detail canonical does not preserve its locale.');
 const organizationsResponse=await englishPage.goto('http://127.0.0.1:3000/organizations',{waitUntil:'networkidle',timeout:60000});
 if(!organizationsResponse||!organizationsResponse.ok())throw new Error('Organizations directory did not load.');
 const organizationsText=await englishPage.locator('body').innerText();
 for(const organizationProject of ['ABDULMALIK ERP','FixTrack','CampusOS','AcademicOS']){
  if(!organizationsText.includes(organizationProject))throw new Error('Organizations directory is missing '+organizationProject);
 }
 const organizationsScreenshot=path.join(out,'organizations','mobile-375','dark','organizations-directory.png');
 await mkdir(path.dirname(organizationsScreenshot),{recursive:true});
 await englishPage.screenshot({path:organizationsScreenshot,fullPage:true,animations:'disabled'});
 await englishContext.close();
 console.log('English personal-project search, organization ownership listing, and locale-preserving navigation passed.');
 await writeFile(path.join(out,'README.txt'),'M.GH.AL Projects Center v2 acceptance screenshots\nViewports: mobile-375 (375x812), desktop-1440 (1440x900); English mobile search and organizations-directory smoke test\nThemes: dark, light\nRoutes: /projects, /projects/waynah, /projects/al-manar-university-schedule-system, /organizations\nCaptured from the local production build on the pull-request branch.\n');
 execFileSync('zip',['-qr',zipPath,'projects-center-v2'],{cwd:path.join(root,'artifacts')});
 console.log('Captured twelve screenshots and created '+zipPath);
}finally{
 if(browser)await browser.close();
 server.kill('SIGTERM');
}
