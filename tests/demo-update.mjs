// Echte browserupdate op dezelfde origin/scope, met een bestaande synthetische kluis.
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { extname, resolve } from 'node:path';

import { chromium } from '@playwright/test';
assert.ok(process.argv[2], 'Vaste baseline-checkout vereist');
const candidate = process.cwd(), baseline = resolve(process.argv[2]);
const versions = async dir => {
  const config = await readFile(resolve(dir,'js/config.js'),'utf8');
  const app = config.match(/^\s*version: '([^']+)'/m)?.[1];
  assert.ok(app,'Geen appversie gevonden in '+dir);
  return { app, core: JSON.parse(await readFile(resolve(dir,'pwa-core.lock.json'),'utf8')).version };
};
const from = await versions(baseline), to = await versions(candidate);
assert.notEqual(from.app,to.app,'Baseline en kandidaat hebben dezelfde appversie');
const mime = { '.js':'text/javascript', '.html':'text/html', '.css':'text/css',
  '.json':'application/json', '.webmanifest':'application/manifest+json', '.png':'image/png', '.svg':'image/svg+xml', '.webp':'image/webp', '.ico':'image/x-icon' };
let root = baseline;
const server = createServer(async (req,res) => {
  const pathname = new URL(req.url,'http://localhost').pathname;
  if (pathname === '/mw4/test-install.html') {
    res.writeHead(200,{'Content-Type':'text/html','Cache-Control':'no-store'}).end('<!doctype html><title>Synthetische installatie</title>');
    return;
  }
  const path = pathname.startsWith('/mw4/') ? pathname.slice('/mw4/'.length) || 'index.html' : '';
  const type = mime[extname(path)];
  if (!type || !/^[a-zA-Z0-9._/-]+$/.test(path) || path.split('/').includes('..')) {
    res.writeHead(404).end(); return;
  }
  try {
    const bytes=await readFile(resolve(root,path));
    res.writeHead(200,{'Content-Type':type,'Cache-Control':'no-store'}).end(bytes);
  } catch { res.writeHead(404).end(); }
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
let browser, context;
try {
  const executablePath=process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE;
  browser=await chromium.launch(executablePath?{executablePath}:{});
  const origin='http://127.0.0.1:'+server.address().port, scope=origin+'/mw4/';
  context=await browser.newContext({viewport:{width:1280,height:800},serviceWorkers:'allow'});
  await context.route('**/*',r=>new URL(r.request().url()).origin===origin?r.continue():r.abort());
  const page=await context.newPage(), errors=[];
  await page.addInitScript(()=>localStorage.setItem('mw4-camo:bio-offer-dismissed','1'));
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(15000);
  const oldCache='shell:/mw4/:'+from.app, newCache='shell:/mw4/:'+to.app, sibling='shell:/sibling/:9.9.9';
  const password='Synthetic upgrade password 42';
  const version=()=>page.locator('[data-app-version]').first().textContent();
  const awaitVersion=expected=>page.waitForFunction(v=>document.querySelector('[data-app-version]')?.textContent==='v'+v,expected);
  // Installatie apart stabiliseren; geen valse updatebanner bij eerste installatie.
  await page.goto(scope+'test-install.html');
  await page.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');});
  await page.waitForFunction(async()=>{
    const reg=await navigator.serviceWorker.getRegistration();
    return Boolean(reg?.active?.state==='activated' && navigator.serviceWorker.controller && !reg.installing && !reg.waiting);
  },null,{timeout:30000});
  await page.goto(scope);
  await awaitVersion(from.app);
  await page.locator('#form-setup-new').waitFor();
  assert.equal(await page.locator('#update-banner').isVisible(),false);
  const setup=page.locator('#form-setup-new');
  await setup.locator('[name=password]').fill(password);
  await setup.locator('[name=confirm]').fill(password);
  await setup.locator('[type=submit]').click();
  const nav=name=>page.getByRole('navigation',{name:'Schermen',exact:true}).getByRole('button',{name,exact:true});
  const card=page.locator('#card-han-86');
  const openCamos=async()=>{
    await nav("Camo's").click();
    await page.getByRole('button',{name:'Assault',exact:true}).click();
    const head=card.locator('.weapon-head');
    if(await head.getAttribute('aria-expanded')!=='true')await head.click();
  };
  await openCamos();
  await card.locator('#c-han-86-mil1').check();
  await page.waitForFunction(()=>document.querySelector('#card-han-86 [role=progressbar]')?.getAttribute('aria-valuenow')==='1');
  await nav('Loadouts').click();
  await page.getByRole('button',{name:'+ Nieuwe loadout',exact:true}).click();
  const editor=page.getByRole('dialog',{name:'Nieuwe loadout',exact:true});
  await editor.getByLabel('Naam',{exact:true}).fill('Synthetische upgrade loadout');
  // Tot en met 1.35.0 heet de select 'Wapen', daarna 'Primair wapen'.
  const primary=editor.getByRole('group',{name:'Primair wapen',exact:true}).getByRole('combobox',{name:/^(Primair wapen|Wapen)$/});
  await primary.waitFor({state:'visible'});
  await primary.selectOption('han-86');
  assert.equal(await primary.inputValue(),'han-86');
  await editor.getByLabel('Notitie',{exact:true}).fill('Synthetische oude notitie');
  await editor.getByRole('button',{name:'Opslaan',exact:true}).click();
  await page.getByRole('heading',{name:'Synthetische upgrade loadout',exact:true}).waitFor();
  const snapshot=async()=>page.evaluate(async()=>{
    const v=await import('/mw4/js/core/vault.js');await v.flush();
    const d=v.getData();return {schema:d.schema,progress:d.progress,loadouts:d.loadouts,pins:d.pins};
  });
  const before=await snapshot();
  assert.equal(before.schema,4);assert.equal(before.progress.length,1);assert.equal(before.loadouts.length,1);
  assert.equal(before.progress[0].done,true);assert.ok(before.progress[0].updatedAt>1);
  await page.evaluate(async name=>{
    const cache=await caches.open(name);
    await cache.put('/sibling/index.html',new Response('sibling-marker'));
  },sibling);
  assert.ok((await page.evaluate(()=>caches.keys())).includes(oldCache));
  await page.locator('#btn-lock').click();
  await page.locator('#form-unlock').waitFor();

  // Wissel alleen de geserveerde bron; origin, scope, browser en lokale kluis blijven.
  root=candidate;
  await page.evaluate(async()=>{
    const reg=await navigator.serviceWorker.getRegistration();
    await reg.update();
  });
  await page.waitForFunction(async()=>Boolean((await navigator.serviceWorker.getRegistration())?.waiting),null,{timeout:30000});
  await page.locator('#update-btn').waitFor({state:'visible'});
  assert.equal(await version(),'v'+from.app);
  await page.locator('#update-btn').click();
  await awaitVersion(to.app);
  await page.locator('#form-unlock').waitFor();
  await page.waitForFunction(async({oldCache,newCache,sibling})=>{
    const keys=await caches.keys();
    return !keys.includes(oldCache)&&keys.includes(newCache)&&keys.includes(sibling);
  },{oldCache,newCache,sibling},{timeout:30000});
  assert.equal(await page.evaluate(async name=>(await (await caches.open(name)).match('/sibling/index.html')).text(),sibling),'sibling-marker');
  const workerVersion=await page.evaluate(()=>new Promise((resolve,reject)=>{
    const timeout=setTimeout(()=>{navigator.serviceWorker.removeEventListener('message',onMessage);reject(Error('Geen worker-versie'));},10000);
    function onMessage(e){if(e.data?.type==='VERSION'){clearTimeout(timeout);navigator.serviceWorker.removeEventListener('message',onMessage);resolve(e.data.version);}}
    navigator.serviceWorker.addEventListener('message',onMessage);
    navigator.serviceWorker.controller.postMessage({type:'GET_VERSION'});
  }));
  assert.equal(workerVersion,to.app);
  const unlock=async()=>{
    await page.locator('#form-unlock [name=password]').fill(password);
    await page.locator('#form-unlock [type=submit]').click();
    await page.locator('#screen-app').waitFor();
  };
  await unlock();assert.deepEqual(await snapshot(),before);
  await page.locator('#btn-lock').click();await page.locator('#form-unlock').waitFor();
  await context.setOffline(true);
  await page.reload({waitUntil:'load'});await awaitVersion(to.app);await unlock();
  assert.deepEqual(await snapshot(),before);
  await openCamos();
  assert.equal(await card.locator('#c-han-86-mil1').isChecked(),true);
  await card.locator('#c-han-86-mil2').check();
  await page.waitForFunction(()=>document.querySelector('#card-han-86 [role=progressbar]')?.getAttribute('aria-valuenow')==='2');
  const after=await snapshot();assert.equal(after.progress.length,2);
  assert.deepEqual(after.progress.find(x=>x.id===before.progress[0].id),before.progress[0]);
  assert.deepEqual(after.loadouts,before.loadouts);
  await page.locator('#btn-lock').click();await page.locator('#form-unlock').waitFor();
  await page.reload({waitUntil:'load'});await unlock();assert.deepEqual(await snapshot(),after);
  await nav('Loadouts').click();
  await page.getByText('Synthetische oude notitie',{exact:true}).waitFor();
  assert.deepEqual(errors,[]);
  console.log('PASS WP9.4 MW4: '+from.app+'/Core'+from.core+' → '+to.app+'/Core'+to.core+', updatebanner, echte worker/cache, bestaande kluis, sibling-cache en offline mutatie/herstart');
} finally {
  await context?.close();
  await browser?.close();
  await new Promise(r=>server.close(r));
}
