import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile,stat,mkdir} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {pathToFileURL} from 'node:url';

const playwrightModule=process.env.PLAYWRIGHT_MODULE;
if(!playwrightModule)throw new Error('PLAYWRIGHT_MODULE must point to the installed Playwright package entry.');
const {chromium}=await import(pathToFileURL(playwrightModule).href);
const root=resolve('.cloudflare/admin-dist');
const output='artifacts/admin-control-center';
await mkdir(output,{recursive:true});
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'application/javascript; charset=utf-8','.txt':'text/plain; charset=utf-8','.svg':'image/svg+xml'};
const server=createServer(async(req,res)=>{
  const url=new URL(req.url||'/', 'http://127.0.0.1');
  if(url.pathname.startsWith('/api/')){res.writeHead(404,{'content-type':'application/json','x-content-type-options':'nosniff'});res.end('{"error":"not_found"}');return;}
  let pathname=url.pathname==='/'?'/index.html':url.pathname==='/messages/'?'/messages/index.html':url.pathname;
  let file=resolve(root,'.'+decodeURIComponent(pathname));
  if(file!==root&&!file.startsWith(root+sep)){res.writeHead(400);res.end();return;}
  try{const info=await stat(file);if(info.isDirectory())file=resolve(file,'index.html');const body=await readFile(file);res.writeHead(200,{'content-type':types[extname(file)]||'application/octet-stream','x-robots-tag':'noindex, nofollow, noarchive','x-content-type-options':'nosniff','x-frame-options':'DENY','referrer-policy':'strict-origin-when-cross-origin','cache-control':'no-store'});res.end(body);}
  catch{res.writeHead(404,{'content-type':'text/plain'});res.end('Not found');}
});
await new Promise((resolveListen,reject)=>{server.once('error',reject);server.listen(4173,'127.0.0.1',resolveListen);});
let browser;
try{
  browser=await chromium.launch({headless:true});
  for(const viewport of [{id:'375',width:375,height:812},{id:'1440',width:1440,height:960}]){
    const page=await browser.newPage({viewport:{width:viewport.width,height:viewport.height},deviceScaleFactor:1});
    const pageErrors=[];
    page.on('pageerror',error=>pageErrors.push(error.message));
    await page.route('https://mghalaosimi-web.vercel.app/api/health',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({database:'connected'})}));
    await page.route('https://mghalaosimi-web.vercel.app/api/admin/bootstrap/status',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({ownerExists:true,available:false,rotationRequired:false})}));
    await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
    await page.waitForFunction(()=>document.querySelector('#api-status')?.textContent!=='جارٍ الفحص',{timeout:5000}).catch(()=>{});
    await page.waitForSelector('#login-form',{state:'visible'});
    assert.equal(await page.locator('#nav [data-view]').count(),18,'All current management sections must be present in the navigation.');
    assert.equal(await page.locator('#api-status').textContent(),'متصل','The mocked readiness indicator must render. Browser errors: '+pageErrors.join(' | '));
    // Theme preference must toggle and survive a full page reload.
    const themeButton=page.locator('#theme-toggle');
    await themeButton.click();
    assert.equal(await page.locator('body').getAttribute('data-theme'),'dark','Theme toggle must activate dark mode.');
    assert.equal(await page.evaluate(()=>localStorage.getItem('mghal-admin-theme')),'dark','Dark theme choice must persist.');
    await page.reload({waitUntil:'networkidle'});
    await page.waitForSelector('#login-form',{state:'visible'});
    assert.equal(await page.locator('body').getAttribute('data-theme'),'dark','Saved dark theme must restore after reload.');
    await themeButton.click();
    assert.equal(await page.locator('body').getAttribute('data-theme'),'light','Theme toggle must return to light mode.');
    assert.equal(await page.evaluate(()=>localStorage.getItem('mghal-admin-theme')),'light','Light theme choice must persist.');
    // Navigation search must filter entries and restore them when cleared.
    const search=page.locator('#admin-search');
    await search.fill('الشهادات');
    assert.equal(await page.locator('#nav [data-view="certificates"]:visible').count(),1,'Search must retain the matching certificate view.');
    assert.equal(await page.locator('#nav [data-view="projects"]').evaluate(element=>element.hidden),true,'Search must hide non-matching views.');
    await search.fill('');
    assert.equal(await page.locator('#nav [data-view]').count(),18,'Clearing search must restore all management views.');
    // Hash navigation must stay synchronized with browser back/forward controls.
    // On mobile, open the off-canvas navigation before interacting with its items.
    if(viewport.id==='375') await page.locator('#menu').click();
    await page.locator('#nav [data-view="projects"]').click();
    assert.equal(new URL(page.url()).hash,'#projects','Selecting a view must update the URL hash.');
    await page.locator('#nav-back').click();
    await page.waitForFunction(()=>location.hash!=='#projects');
    await page.locator('#nav-forward').click();
    await page.waitForFunction(()=>location.hash==='#projects');
    if(viewport.id==='375') await page.locator('#sidebar-close').click();
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);
    assert.equal(overflow,false,'Admin shell must not overflow horizontally at '+viewport.id+'px.');
    if(viewport.id==='375'){
      await page.locator('#menu').click();
      assert.equal(await page.locator('#sidebar.open').count(),1,'Mobile navigation drawer must open.');
      await page.waitForTimeout(250);
      const box=await page.locator('#sidebar').boundingBox();
      assert.ok(box&&box.x>=0&&box.x+box.width<=viewport.width+1,'RTL drawer must stay inside the mobile viewport.');
      await page.locator('#sidebar-close').click();
      assert.equal(await page.locator('#sidebar.open').count(),0,'Close control must dismiss the mobile drawer.');
      assert.equal(await page.locator('#menu').getAttribute('aria-expanded'),'false','Closing the drawer must reset its accessible expanded state.');
      await page.locator('#menu').click();
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('#sidebar.open').count(),0,'Escape must close the mobile navigation drawer.');
    }
    await page.screenshot({path:output+'/admin-login-'+viewport.id+'.png',fullPage:true,animations:'disabled'});
    for(const asset of ['/assets/admin.css','/assets/admin.js','/assets/design-tokens.css']){
      const response=await page.request.get('http://127.0.0.1:4173'+asset);
      assert.equal(response.status(),200,'Admin asset failed: '+asset);
    }
    const inbox=await page.request.get('http://127.0.0.1:4173/messages/');
    assert.equal(inbox.status(),200,'Independent contact inbox static route must exist.');
    const api=await page.request.get('http://127.0.0.1:4173/api/health');
    assert.equal(api.status(),404,'The static admin host must not serve API routes.');
    const headers=await page.request.get('http://127.0.0.1:4173/').then(r=>r.headers());
    assert.match(headers['x-robots-tag']||'',/noindex/,'Admin host must remain excluded from indexing.');
    await page.close();
  }
  console.log('Admin control center static acceptance passed at 375px and 1440px; inbox route, assets, noindex headers and API isolation verified.');
}finally{
  await browser?.close();
  await new Promise(resolveClose=>server.close(resolveClose));
}
