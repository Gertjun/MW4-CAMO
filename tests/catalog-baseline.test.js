import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { WEAPONS, camosOf, PRESTIGE_CAMOS, MASTERY_CAMOS, LAUNCH_COUNT } from '../js/catalog.js';

test('WP7.3: catalogus blijft byte-identiek aan de goedgekeurde programma-nulmeting', async () => {
  const bytes = await readFile(new URL('../js/catalog.js', import.meta.url));
  const blob = createHash('sha1').update('blob ' + bytes.length + '\0').update(bytes).digest('hex');
  assert.equal(blob, 'e47cdefc98fc2d4013c76d93810024154644179a',
    'Cataloguswijziging vereist afzonderlijke beoordeling en bewuste herijking van de nulmeting');
});

test('WP7.3: catalogus behoudt unieke sleutels en aantallen reguliere/Prestige/Mastery-camos', () => {
  assert.equal(LAUNCH_COUNT, 33);
  assert.equal(WEAPONS.length, 35);
  const keys = new Set();
  for (const w of WEAPONS) {
    const regular = camosOf(w);
    assert.equal(regular.length, 14, w.id);
    assert.equal(PRESTIGE_CAMOS.length, 4);
    for (const c of [...regular, ...PRESTIGE_CAMOS]) {
      const key = w.id + ':' + c.id;
      assert.ok(!keys.has(key), 'Dubbele sleutel: ' + key);
      keys.add(key);
    }
  }
  assert.equal(MASTERY_CAMOS.length, 9);
  for (const c of MASTERY_CAMOS) {
    const key = 'mastery:' + c.id;
    assert.ok(!keys.has(key), 'Dubbele sleutel: ' + key);
    keys.add(key);
  }
  assert.equal(keys.size, 639);
});
