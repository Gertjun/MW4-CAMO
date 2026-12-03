import { test, expect } from '@playwright/test';
import { WEAPONS } from '../../js/catalog.js';

const password = 'synthetisch-testwachtwoord-2026';
async function setup(page) {
  await page.route(/^https?:\/\/(?!127\.0\.0\.1:4173\/)/, route => route.abort());
  await page.addInitScript(() => localStorage.setItem('mw4-camo:bio-offer-dismissed', '1'));
  await page.goto('/');
  const form = page.locator('#form-setup-new');
  await expect(form).toBeVisible();
  await form.locator('input[name="password"][type="password"]').fill(password);
  await form.locator('input[name="confirm"][type="password"]').fill(password);
  await form.getByRole('button', { name: 'Kluis aanmaken', exact: true }).click();
  await expect(page.locator('#screen-app')).toBeVisible();
}
const nav = (page, name) => page.getByRole('navigation', { name: 'Schermen', exact: true }).getByRole('button', { name, exact: true });
const han = page => page.locator('article#card-han-86');
const box = (card, id) => card.getByRole('checkbox').and(card.locator('#c-han-86-' + id));
const progress = card => card.getByRole('progressbar', { name: 'Voortgang Han 86', exact: true });

test('WP7.5/9: registratie, blokkade en terugdraaien blijven equivalent na heropening', async ({ page }) => {
  await setup(page);
  await nav(page, "Camo's").click();
  await page.getByRole('button', { name: 'Assault', exact: true }).click();
  const card = han(page);
  await card.locator('button.weapon-head').click();
  await expect(progress(card)).toHaveAttribute('aria-valuenow', '0');
  await box(card, 'mil3').check();
  await expect(progress(card)).toHaveAttribute('aria-valuenow', '3');
  for (const id of ['mil1', 'mil2', 'mil3']) await expect(box(card, id)).toBeChecked();
  await expect(box(card, 'mil4')).not.toBeChecked();
  await box(card, 'mil2').uncheck();
  await expect(progress(card)).toHaveAttribute('aria-valuenow', '2');
  await expect(box(card, 'mil1')).toBeChecked();
  await expect(box(card, 'mil3')).toBeChecked();
  await box(card, 'platinum').click();
  const blocked = page.getByRole('dialog', { name: 'Platinum is nog niet vrij', exact: true });
  await expect(blocked).toBeVisible();
  await expect(blocked.getByText('nog 7 nodig.', { exact: false })).toBeVisible();
  await blocked.getByRole('button', { name: 'OK', exact: true }).click();
  await expect(box(card, 'platinum')).not.toBeChecked();
  await expect(progress(card)).toHaveAttribute('aria-valuenow', '2');
  await card.getByRole('button', { name: '📌 Vastpinnen bovenaan', exact: true }).click();
  await expect(card.getByRole('button', { name: '📌 Losmaken', exact: true })).toBeVisible();
  await nav(page, 'Overzicht').click();
  await expect(page.getByRole('progressbar', { name: 'Totale voortgang', exact: true })).toHaveAttribute('aria-valuenow', '2');
  await page.getByText('Geregistreerde behaalmomenten', { exact: true }).click();
  await expect(page.locator('#completion-history').getByRole('status')).toHaveText('2 van 2 aangevinkte camo’s met geldige datum');
  await expect(page.locator('#completion-history .history-days li')).toHaveCount(1);
  await expect(page.locator('#completion-history .history-days li')).toContainText('2 camo’s');
  await page.getByRole('button', { name: 'Vergrendelen', exact: true }).click();
  await expect(page.locator('#screen-lock')).toBeVisible();
  await page.reload();
  const unlock = page.locator('#form-unlock');
  await unlock.locator('input[name="password"][type="password"]').fill(password);
  await unlock.getByRole('button', { name: 'Ontgrendelen', exact: true }).click();
  await expect(page.getByRole('progressbar', { name: 'Totale voortgang', exact: true })).toHaveAttribute('aria-valuenow', '2');
  await nav(page, "Camo's").click();
  await han(page).locator('button.weapon-head').click();
  await expect(box(han(page), 'mil1')).toBeChecked();
  await expect(box(han(page), 'mil2')).not.toBeChecked();
  await expect(box(han(page), 'mil3')).toBeChecked();
  await expect(han(page).getByRole('button', { name: '📌 Losmaken', exact: true })).toBeVisible();
});

test('WP7.4/6/7: 320px klassefilter, toetsenbordfocus, lijst en reset', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await setup(page);
  await nav(page, "Camo's").click();
  const chips = page.getByRole('group', { name: 'Filter op klasse', exact: true });
  const assault = chips.getByRole('button', { name: 'Assault', exact: true });
  const reset = page.getByRole('button', { name: 'Filter wissen', exact: true });
  const count = WEAPONS.filter(w => w.cls === 'ar').length;
  await expect(reset).toBeDisabled();
  await assault.focus();
  await page.keyboard.press('Space');
  await expect(assault).toBeFocused();
  await expect(assault).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('status').filter({ hasText: new RegExp('^' + count + ' van 35 wapens$') })).toBeVisible();
  await expect(page.locator('article.weapon')).toHaveCount(count);
  const target = await assault.boundingBox();
  expect(target.height).toBeGreaterThanOrEqual(44);
  await page.getByLabel('Groeperen', { exact: true }).selectOption('status');
  await page.getByLabel('Sorteren', { exact: true }).selectOption('name');
  await page.getByLabel('Weergave', { exact: true }).selectOption('list');
  const list = page.getByRole('region', { name: "Camo's per wapen", exact: true });
  await expect(list.locator('tbody tr:has(th[scope="row"])')).toHaveCount(count);
  const row = list.getByRole('row').filter({ has: page.getByRole('rowheader', { name: 'Han 86 0/14', exact: true }) });
  const shed = row.getByRole('checkbox', { name: 'Shed', exact: true });
  const tap = row.locator('label[for="l-han-86-mil1"]');
  const size = await tap.boundingBox();
  expect(size.width).toBeGreaterThanOrEqual(44);
  expect(size.height).toBeGreaterThanOrEqual(44);
  await tap.click();
  await expect(list.locator('#l-han-86-mil1')).toBeChecked();
  await expect(list.getByRole('rowheader', { name: 'Han 86 1/14', exact: true })).toBeVisible();
  await reset.click();
  await expect(chips.getByRole('button', { name: 'Alle', exact: true })).toHaveAttribute('aria-pressed', 'true');
  await expect(chips.getByRole('button', { name: 'Alle', exact: true })).toBeFocused();
  await expect(page.getByLabel('Groeperen', { exact: true })).toHaveValue('status');
  await expect(page.getByLabel('Sorteren', { exact: true })).toHaveValue('name');
  await expect(page.getByLabel('Weergave', { exact: true })).toHaveValue('list');
  await expect(list.locator('tbody tr:has(th[scope="row"])')).toHaveCount(35);
  await expect(page.getByRole('status').filter({ hasText: /^35 van 35 wapens$/ })).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
});

test('WP7.5/9: accountbrede mastery-drempel blokkeert ongeldige registratie', async ({ page }) => {
  await setup(page);
  const card = page.locator('article#card-mastery');
  await card.locator('button.weapon-head').click();
  const first = card.getByRole('checkbox').and(card.locator('#c-mastery-parallax'));
  await first.click();
  const blocked = page.getByRole('dialog', { name: 'Parallax is nog niet vrij', exact: true });
  await expect(blocked).toBeVisible();
  await expect(blocked.getByText('nog 33 nodig.', { exact: false })).toBeVisible();
  await blocked.getByRole('button', { name: 'OK', exact: true }).click();
  await expect(first).not.toBeChecked();
  await expect(card.getByRole('progressbar', { name: "Voortgang mastery-camo's", exact: true })).toHaveAttribute('aria-valuenow', '0');
});

test('WP7.4: licht/donker contrast, toetsenbord en 200% tekstvergroting op 320 CSS-px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await setup(page);
  await nav(page, "Camo's").click();
  await page.getByRole('button', { name: 'Assault', exact: true }).click();
  const card = han(page);
  await expect(card.locator('.weapon-body')).toBeHidden();
  await expect(card.locator('.weapon-body input')).toHaveCount(0);
  await card.locator('.weapon-head').click();
  await expect(card.locator('.weapon-body input')).toHaveCount(18);
  for (const scheme of ['light', 'dark']) {
    await page.emulateMedia({ colorScheme: scheme });
    const data = await page.evaluate(() => {
      const card = document.querySelector('#card-han-86');
      const surface = getComputedStyle(card).backgroundColor;
      const rgb = color => {
        const m = color.match(/^rgba?\((\d+),\s*(\d+),\s*(\d+)/);
        if (!m) throw Error('Unsupported computed color: ' + color);
        return m.slice(1).map(Number);
      };
      const lum = c => rgb(c).map(n=>n/255).map(n=>n<=.04045?n/12.92:((n+.055)/1.055)**2.4)
        .reduce((a,n,i)=>a+n*[.2126,.7152,.0722][i],0);
      const ratio = (a,b) => {const x=[lum(a),lum(b)].sort((a,b)=>a-b);return (x[1]+.05)/(x[0]+.05);};
      const active = document.querySelector('.chip.is-active');
      const label = card.querySelector('label[for="c-han-86-platinum"]');
      const locked = label.closest('.camo');
      return { title:ratio(getComputedStyle(card.querySelector('.weapon-name')).color,surface),
        count:ratio(getComputedStyle(document.querySelector('.shown-count')).color,getComputedStyle(document.body).backgroundColor),
        active:ratio(getComputedStyle(active).color,getComputedStyle(active).backgroundColor),
        locked:ratio(getComputedStyle(label.querySelector('.camo-task')).color,surface),
        lockedOpacity:getComputedStyle(locked).opacity };
    });
    console.log('WP7.4 CONTRAST '+scheme+' '+JSON.stringify(data));
    for (const name of ['title','count','active','locked']) expect(data[name],name).toBeGreaterThanOrEqual(4.5);
    expect(data.lockedOpacity).toBe('1');
    const target = card.locator('label[for="c-han-86-mil1"]');
    expect((await target.boundingBox()).height).toBeGreaterThanOrEqual(44);
    const cb = box(card,'mil1');
    await page.getByLabel('Sorteren',{exact:true}).focus();
    await page.keyboard.press('Tab');
    await cb.focus();
    await expect(cb).toBeFocused();
    expect(await cb.evaluate(el=>el.matches(':focus-visible') && getComputedStyle(el).outlineStyle !== 'none')).toBe(true);
    await page.evaluate(()=>document.documentElement.style.fontSize='200%');
    await expect(target).toBeVisible();
    await target.click();
    await expect(cb).toBeChecked();
    await expect(progress(card)).toHaveAttribute('aria-valuenow','1');
    await target.click();
    await expect(cb).not.toBeChecked();
    await expect(progress(card)).toHaveAttribute('aria-valuenow','0');
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= document.documentElement.clientWidth)).toBe(true);
    await page.evaluate(()=>document.documentElement.style.removeProperty('font-size'));
  }
  await card.locator('.weapon-head').click();
  await expect(card.locator('.weapon-body')).toBeHidden();
  await page.getByLabel('Sorteren',{exact:true}).selectOption('name');
  await expect(card.locator('.weapon-body input')).toHaveCount(0);
  await card.locator('.weapon-head').click();
  await expect(card.locator('.weapon-body input')).toHaveCount(18);
});
