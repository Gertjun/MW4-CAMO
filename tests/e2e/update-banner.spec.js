import {test, expect} from '@playwright/test';

test('WP9.2: zichtbare updatebanner blokkeert de vergrendelknop niet',async({page})=>{
  // Deterministic layout-only test. Real worker update remains in demo-update.mjs.
  await page.addInitScript(()=>localStorage.setItem('mw4-camo:bio-offer-dismissed','1'));
  await page.goto('/');
  const setup=page.locator('#form-setup-new');
  const password='Synthetic banner password 42';
  await setup.locator('[name=password]').fill(password);
  await setup.locator('[name=confirm]').fill(password);
  await setup.getByRole('button',{name:'Kluis aanmaken',exact:true}).click();
  await expect(page.locator('#screen-app')).toBeVisible();
  for(const viewport of [{width:320,height:640},{width:390,height:844},{width:1280,height:800}]){
    await page.setViewportSize(viewport);
    const banner=page.locator('#update-banner');
    await banner.evaluate(el=>{el.hidden=false;});
    await expect(banner).toBeVisible();
    await expect(page.locator('#update-btn')).toBeVisible();
    const lock=page.getByRole('button',{name:'Vergrendelen',exact:true});
    await expect(lock).toBeVisible();
    await lock.click();
    await expect(page.locator('#screen-lock')).toBeVisible();
    const form=page.locator('#form-unlock');
    await form.locator('[name=password]').fill(password);
    await form.getByRole('button',{name:'Ontgrendelen',exact:true}).click();
    await expect(page.locator('#screen-app')).toBeVisible();
  }
});
