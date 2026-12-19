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
    const pageErrors=[],revokedSessions=[];
    page.on('pageerror',error=>pageErrors.push(error.message));
    await page.route('**/api/health',route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({database:'connected'})}));
    await page.route('**/api/admin/**',route=>{
      const pathname=new URL(route.request().url()).pathname,method=route.request().method();
      const respond=(data,status=200)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(data)});
      if(pathname==='/api/admin/bootstrap/status')return respond({ownerExists:true,available:false,rotationRequired:false});
      if(pathname==='/api/admin/dashboard')return respond({projects:0,certificates:0,articles:0,followers:0,guest_followers:0,comments:0,analytics_events:0});
      if(pathname==='/api/admin/users')return respond({data:[{id:'owner-1',email:'owner@example.test',display_name:'Owner Account',roles:'owner',status:'active',last_login_at:'2026-12-19T10:00:00.000Z'},{id:'editor-1',email:'editor@example.test',display_name:'Content Editor',roles:'editor',status:'active',last_login_at:'2026-12-19T09:00:00.000Z'}],total:2});
      if(pathname==='/api/admin/access-control')return respond({data:['owner','administrator','editor','reviewer','analyst','read_only'].map(role=>({role}))});
      if(pathname==='/api/admin/sessions')return respond({data:[{id:'session-current',email:'owner@example.test',display_name:'Owner Account',created_at:'2026-12-19T10:00:00.000Z',expires_at:'2026-12-19T18:00:00.000Z',user_agent:'Chrome / Android',is_current:1},{id:'session-other',email:'editor@example.test',display_name:'Content Editor',created_at:'2026-12-19T09:00:00.000Z',expires_at:'2026-12-19T17:00:00.000Z',user_agent:'Firefox / Linux',is_current:0}].filter(session=>!revokedSessions.includes(session.id)),total:2-revokedSessions.length});
      if(pathname.match(/^\/api\/admin\/sessions\/[^/]+\/revoke$/)&&method==='POST'){const id=pathname.split('/')[4];revokedSessions.push(id);return respond({success:true,id});}
      return respond({data:[],total:0});
    });
    await page.goto('http://127.0.0.1:4173/',{waitUntil:'networkidle'});
    await page.waitForFunction(()=>document.querySelector('#api-status')?.textContent!=='جارٍ الفحص',{timeout:5000}).catch(()=>{});
    await page.waitForSelector('#login-form',{state:'visible'});
    assert.equal(await page.locator('#nav [data-view]').count(),28,'All current management sections must be present in the navigation.');
    assert.equal(await page.locator('#api-status').textContent(),'متصل','The mocked readiness indicator must render. Browser errors: '+pageErrors.join(' | '));
    const loginLabelColor=await page.locator('#login-form label').first().evaluate(el=>getComputedStyle(el).color);
    assert.equal(loginLabelColor,'rgb(52, 66, 86)','Light-theme login labels must use an accessible dark text color.');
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
    await page.evaluate(()=>sessionStorage.setItem('mghal_admin_session_v1','acceptance-test-session-token'));
    await page.reload({waitUntil:'networkidle'});
    await page.waitForSelector('#app-panel:not(.hidden)',{timeout:5000});
    await page.waitForSelector('.dashboard-hero',{timeout:5000});
    assert.equal(await page.locator('#nav [data-view]').count(),28,'Authenticated dashboard must retain all management sections.');
    assert.equal(await page.locator('.topbar button').count(),1,'Authenticated top toolbar must expose only the refresh action.');
    assert.equal(await page.locator('.topbar button').first().getAttribute('id'),'refresh-view','The only top toolbar action must be refresh.');
    const dashboardOverflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);
    assert.equal(dashboardOverflow,false,'Authenticated dashboard must not overflow horizontally at '+viewport.id+'px.');
    await page.screenshot({path:output+'/admin-dashboard-'+viewport.id+'.png',fullPage:true,animations:'disabled'});
    if(viewport.id==='375')await page.locator('#menu').click();
    await page.locator('#nav [data-view="users"]').click();
    await page.waitForSelector('#admin-session-table tbody tr',{timeout:5000});
    assert.equal(await page.locator('#admin-session-table tbody tr').count(),2,'Owner workspace must render current and other active sessions.');
    assert.equal(await page.locator('#admin-session-table [data-session-revoke]').count(),1,'Only sessions other than the current session may be revoked.');
    assert.equal(await page.locator('#admin-session-table').getByText('الجلسة الحالية').count(),1,'The current owner session must be clearly identified.');
    const ownerWorkspaceOverflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+1);
    assert.equal(ownerWorkspaceOverflow,false,'Owner accounts and sessions view must not overflow horizontally at '+viewport.id+'px.');
    await page.screenshot({path:output+'/admin-owner-sessions-'+viewport.id+'.png',fullPage:true,animations:'disabled'});
    page.once('dialog',dialog=>dialog.accept());
    await page.locator('[data-session-revoke="session-other"]').click();
    await page.waitForFunction(()=>document.querySelectorAll('#admin-session-table tbody tr').length===1);
    assert.deepEqual(revokedSessions,['session-other'],'Owner must be able to revoke another session and the list must refresh.');
    for(const asset of ['/assets/admin.css','/assets/admin.js','/assets/admin-workspace.js','/assets/admin-media.js','/assets/design-tokens.css']){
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
  console.log('Admin login, authenticated dashboard and owner session management acceptance passed at 375px and 1440px using isolated API fixtures; session revocation, toolbar, mobile drawer, contrast, inbox route, assets, noindex headers and API isolation verified.');
}finally{
  await browser?.close();
  await new Promise(resolveClose=>server.close(resolveClose));
}
