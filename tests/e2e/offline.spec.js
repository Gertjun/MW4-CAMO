import { test, expect } from '@playwright/test';
import { mkdtemp, cp, rm, readFile, writeFile } from 'node:fs/promises';
import { join, resolve, sep, extname } from 'node:path';
import { createServer } from 'node:http';

async function fixtureServer(dir) {
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css',
    '.webp': 'image/webp', '.png': 'image/png', '.webmanifest': 'application/manifest+json', '.svg': 'image/svg+xml' };
  const server = createServer(async (req, res) => {
    try {
      const pathname = new URL(req.url, 'http://localhost').pathname;
      const path = resolve(dir, '.' + (pathname === '/' ? '/index.html' : pathname));
      if (!path.startsWith(resolve(dir) + sep)) { res.writeHead(403).end(); return; }
      const bytes = await readFile(path);
      res.writeHead(200, { 'Content-Type': types[extname(path)] || 'application/octet-stream',
        'Cache-Control': 'no-store' }).end(bytes);
    } catch { res.writeHead(404).end(); }
  });
  await new Promise((ok, fail) => { server.once('error', fail); server.listen(0, '127.0.0.1', ok); });
  return { url: 'http://127.0.0.1:' + server.address().port + '/', stop: async () => {
    if (!server.listening) return;
    await new Promise((ok, fail) => { server.close(err => err ? fail(err) : ok()); server.closeAllConnections(); });
  } };
}

test.use({ serviceWorkers: 'allow' });

test('WP7.8: echte cacheherstart met camodetails, loadout en lokale voortgang', async ({ page, context, browserName }) => {
  test.setTimeout(120000);
  page.setDefaultTimeout(10000);
  const dir = await mkdtemp(join(process.cwd(), '.offline-fixture-'));
  let fixture;
  const password = 'synthetisch-testwachtwoord-2026';
  const nav = name => page.getByRole('navigation', { name: 'Schermen', exact: true }).getByRole('button', { name, exact: true });
  const card = page.locator('#card-han-86');
  try {
    for (const name of ['index.html','manifest.webmanifest','core-manifest.json','pwa-core.lock.json','sw.js','css','icons','js','img']) {
      await cp(join(process.cwd(),name),join(dir,name),{recursive:true});
    }
    await writeFile(join(dir,'test-install.html'),'<!doctype html><title>Synthetische installatie</title>');
    fixture = await fixtureServer(dir);
    await context.route('**/*', route => {
      const url = new URL(route.request().url());
      return url.origin === new URL(fixture.url).origin ? route.continue() : route.abort();
    });
    await page.addInitScript(({ browserName }) => {
      localStorage.setItem('mw4-camo:bio-offer-dismissed','1');
      if (browserName === 'webkit' && sessionStorage.getItem('test-offline') === '1') {
        Object.defineProperty(navigator,'onLine',{configurable:true,get:()=>false});
      }
    },{browserName});
    // Stabilise first installation before running the shared shell, as in the
    // real upgrade test; no synthetic banner dismissal or forced click.
    await page.goto(fixture.url+'test-install.html');
    await page.evaluate(async()=>{await navigator.serviceWorker.register('./sw.js');});
    await expect.poll(()=>page.evaluate(async()=>{
      const reg=await navigator.serviceWorker.getRegistration();
      return Boolean(reg?.active?.state==='activated' && navigator.serviceWorker.controller && !reg.installing && !reg.waiting);
    }),{timeout:30000}).toBe(true);
    await page.goto(fixture.url);
    // A missing precache asset prevents installation; fail with a bounded assertion.
    await expect.poll(() => page.evaluate(async () => {
      const registration = await navigator.serviceWorker.getRegistration();
      return Boolean(registration?.active && navigator.serviceWorker.controller);
    }), { timeout: 20000, message: 'Serviceworker actief en pagina gecontroleerd na volledige precache' }).toBe(true);
    const cached = await page.evaluate(async () => Promise.all(['js/catalog.js','js/loadouts.js','img/weapons/han-86.webp'].map(async path => Boolean(await caches.match(new URL(path,location.href))))));
    expect(cached).toEqual([true,true,true]);
    const setup = page.locator('#form-setup-new');
    await setup.locator('input[name="password"][type="password"]').fill(password);
    await setup.locator('input[name="confirm"][type="password"]').fill(password);
    await setup.getByRole('button',{name:'Kluis aanmaken',exact:true}).click();
    await expect(page.locator('#screen-app')).toBeVisible();
    await nav("Camo's").click();
    await page.getByRole('button',{name:'Assault',exact:true}).click();
    await card.locator('.weapon-head').click();
    await card.locator('#c-han-86-mil1').check();
    await expect(card.getByRole('progressbar',{name:'Voortgang Han 86',exact:true})).toHaveAttribute('aria-valuenow','1');
    await nav('Loadouts').click();
    await page.getByRole('button',{name:'+ Nieuwe loadout',exact:true}).click();
    const editor = page.getByRole('dialog',{name:'Nieuwe loadout',exact:true});
    await editor.getByLabel('Naam',{exact:true}).fill('Synthetische offline loadout');
    const primary = editor.getByRole('combobox',{name:'Primair wapen',exact:true});
    const secondary = editor.getByRole('combobox',{name:'Secundair wapen',exact:true});
    await expect(primary).toBeVisible();
    await expect(secondary).toHaveValue('');
    await primary.selectOption('han-86');
    await expect(primary).toHaveValue('han-86');
    await editor.getByLabel('Notitie',{exact:true}).fill('Synthetische offline notitie');
    await editor.getByRole('button',{name:'Opslaan',exact:true}).click();
    await expect(page.getByRole('heading',{name:'Synthetische offline loadout',exact:true})).toBeVisible();
    const lock = async () => {
      await page.getByRole('button',{name:'Vergrendelen',exact:true}).click();
      await expect(page.locator('#screen-lock')).toBeVisible();
    };
    const unlock = async () => {
      await page.reload({waitUntil:'load'});
      expect(await page.evaluate(()=>navigator.onLine)).toBe(false);
      const form = page.locator('#form-unlock');
      await expect(form).toBeVisible();
      await form.locator('input[name="password"][type="password"]').fill(password);
      await form.getByRole('button',{name:'Ontgrendelen',exact:true}).click();
      await expect(page.locator('#screen-app')).toBeVisible();
    };
    await lock();
    await page.evaluate(()=>sessionStorage.setItem('test-offline','1'));
    await fixture.stop();
    await expect(fetch(fixture.url)).rejects.toThrow();
    if (browserName !== 'webkit') await context.setOffline(true);
    await unlock();
    expect(await page.evaluate(async()=>{
      const url = new URL('./uncached-probe-'+Date.now(),location.href);
      if (await caches.match(url)) return false;
      try { await fetch(url,{cache:'no-store'}); return false; } catch { return true; }
    })).toBe(true);
    await expect(page.getByRole('progressbar',{name:'Totale voortgang',exact:true})).toHaveAttribute('aria-valuenow','1');
    await nav('Loadouts').click();
    await expect(page.getByText('Synthetische offline notitie',{exact:true})).toBeVisible();
    await page.getByRole('button',{name:'Synthetische offline loadout bewerken',exact:true}).click();
    const edit = page.getByRole('dialog',{name:'Loadout bewerken',exact:true});
    await expect(edit.getByLabel('Notitie',{exact:true})).toHaveValue('Synthetische offline notitie');
    await edit.getByLabel('Notitie',{exact:true}).fill('Offline gewijzigd');
    await edit.getByRole('button',{name:'Wijzigingen opslaan',exact:true}).click();
    await expect(page.getByText('Offline gewijzigd',{exact:true})).toBeVisible();
    await nav("Camo's").click();
    await page.getByRole('button',{name:'Assault',exact:true}).click();
    await card.locator('.weapon-head').click();
    await expect(card.locator('#c-han-86-mil1')).toBeChecked();
    await expect(card.locator('label[for="c-han-86-sp1"]')).toContainText('Warzone:');
    await card.locator('#c-han-86-mil2').check();
    await expect(card.getByRole('progressbar',{name:'Voortgang Han 86',exact:true})).toHaveAttribute('aria-valuenow','2');
    await lock();
    await unlock();
    await expect(page.getByRole('progressbar',{name:'Totale voortgang',exact:true})).toHaveAttribute('aria-valuenow','2');
    await nav('Loadouts').click();
    await expect(page.getByText('Offline gewijzigd',{exact:true})).toBeVisible();
  } finally {
    // Playwright ruimt de eigen testcontext op. Een al gesloten browser
    // mag een oorspronkelijke timeout niet maskeren.
    try {
      if (!page.isClosed()) await page.close();
    } finally {
      try { await fixture?.stop(); }
      finally { await rm(dir,{recursive:true,force:true}); }
    }
  }
});
