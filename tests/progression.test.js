import test from 'node:test';
import assert from 'node:assert/strict';
import { WEAPONS, CLASSES, LAUNCH_COUNT, LAUNCH_IN_CLASS, camosOf, weaponById, PRESTIGE_CAMOS, MASTERY_CAMOS } from '../js/catalog.js';
import { progressionRules } from '../js/app.js';

const { missingFor, masteryMissing, earlierOnWeapon, key } = progressionRules;
const doneWith = (...ids) => new Set(ids);

test('catalogus heeft 33 lanceerwapens en 2 seizoenswapens', () => {
  assert.equal(LAUNCH_COUNT, 33);
  assert.equal(WEAPONS.length, 35);
  assert.equal(WEAPONS.filter((w) => w.season).length, 2);
});

test('Platinum-drempels volgen de aantallen bij lancering per klasse', () => {
  assert.deepEqual(LAUNCH_IN_CLASS, {
    ar: 8, smg: 5, shotgun: 2, lmg: 3, marksman: 3,
    sniper: 3, pistol: 4, launcher: 4, melee: 1,
  });
  assert.equal(Object.keys(LAUNCH_IN_CLASS).length, CLASSES.length);
});

test('Platinum telt het eigen wapen mee en blokkeert één onder de drempel', () => {
  const han = weaponById('han-86');
  const sevenOtherGold = doneWith(
    ...WEAPONS.filter((w) => w.cls === 'ar' && w.id !== han.id).slice(0, 7).map((w) => key(w.id, 'gold')),
  );
  const missing = missingFor(sevenOtherGold, han, { id: 'platinum' });
  assert.equal(missing, null);

  const sixOtherGold = doneWith(
    ...WEAPONS.filter((w) => w.cls === 'ar' && w.id !== han.id).slice(0, 6).map((w) => key(w.id, 'gold')),
  );
  const blocked = missingFor(sixOtherGold, han, { id: 'platinum' });
  assert.equal(blocked.need, 8);
  assert.equal(blocked.have, 7);
  assert.equal(blocked.short, 1);
  assert.equal(blocked.candidates.length, WEAPONS.filter((w) => w.cls === 'ar').length - 7);
});

test('seizoenswapens tellen mee voor Platinum, maar verhogen de drempel niet', () => {
  const han = weaponById('han-86');
  const goldIds = [
    ...WEAPONS.filter((w) => w.cls === 'ar' && w.id !== han.id && !w.season).slice(0, 6).map((w) => key(w.id, 'gold')),
    key('cronen-osprey', 'gold'),
  ];
  assert.equal(goldIds.length, 7);
  assert.equal(missingFor(doneWith(...goldIds), han, { id: 'platinum' }), null);
  assert.equal(missingFor(doneWith(...goldIds), han, { id: 'platinum' }), null);
});

test('Harmonic Break vereist 33 Platinum en telt het eigen wapen mee', () => {
  const own = weaponById('han-86');
  const others = WEAPONS.filter((w) => w.id !== own.id);
  const enough = doneWith(...others.slice(0, 32).map((w) => key(w.id, 'platinum')));
  assert.equal(missingFor(enough, own, { id: 'harmonic' }), null);

  const short = doneWith(...others.slice(0, 31).map((w) => key(w.id, 'platinum')));
  const blocked = missingFor(short, own, { id: 'harmonic' });
  assert.equal(blocked.need, 33);
  assert.equal(blocked.have, 32);
  assert.equal(blocked.short, 1);
});

test('Harmonic-drempel blijft 33, ook met seizoenswapens in de catalogus', () => {
  const allButOne = WEAPONS.filter((w) => w.id !== 'han-86').slice(0, 32);
  assert.equal(allButOne.length, 32);
  assert.equal(missingFor(doneWith(...allButOne.map((w) => key(w.id, 'platinum'))), weaponById('han-86'), { id: 'harmonic' }), null);
});

test('Divergence en mastery-camo’s vereisen Harmonic Break op 33 wapens', () => {
  const thirtyTwo = doneWith(...WEAPONS.slice(0, 32).map((w) => key(w.id, 'harmonic')));
  const blocked = masteryMissing(thirtyTwo);
  assert.equal(blocked.need, 33);
  assert.equal(blocked.have, 32);
  assert.equal(blocked.short, 1);
  assert.equal(masteryMissing(doneWith(...WEAPONS.slice(0, 33).map((w) => key(w.id, 'harmonic')))), null);
});

test('seizoenswapens kunnen het 33e Harmonic Break-wapen zijn', () => {
  const ids = WEAPONS.filter((w) => w.id !== 'cronen-osprey').slice(0, 33).map((w) => key(w.id, 'harmonic'));
  assert.equal(masteryMissing(doneWith(...ids)), null);
});

test('Platinum en Harmonic Break volgen de volgorde van eerdere camo’s op hetzelfde wapen', () => {
  const weapon = weaponById('han-86');
  const camos = camosOf(weapon);
  const platinumPrerequisites = earlierOnWeapon(weapon, { id: 'platinum' });
  assert.equal(platinumPrerequisites.length, 12);
  assert.deepEqual(platinumPrerequisites.slice(-1), ['gold']);
  assert.equal(platinumPrerequisites.includes('mil1'), true);
  assert.equal(platinumPrerequisites.includes('sp1'), true);

  const harmonicPrerequisites = earlierOnWeapon(weapon, { id: 'harmonic' });
  assert.equal(harmonicPrerequisites.length, 13);
  assert.deepEqual(harmonicPrerequisites.slice(-2), ['gold', 'platinum']);
  assert.equal(camos.length, 14);
});

test('prestige-camo’s worden in vaste volgorde vrijgespeeld', () => {
  const weapon = weaponById('han-86');
  assert.deepEqual(earlierOnWeapon(weapon, PRESTIGE_CAMOS[0]), []);
  assert.deepEqual(earlierOnWeapon(weapon, PRESTIGE_CAMOS[1]), ['pres1']);
  assert.deepEqual(earlierOnWeapon(weapon, PRESTIGE_CAMOS[2]), ['pres1', 'pres2']);
  assert.deepEqual(earlierOnWeapon(weapon, PRESTIGE_CAMOS[3]), ['pres1', 'pres2', 'pres3']);
});

test('mastery-camo’s delen de accountbrede Harmonic Break-drempel', () => {
  assert.equal(MASTERY_CAMOS.length, 9);
  const ids = doneWith(...WEAPONS.slice(0, 33).map((w) => key(w.id, 'harmonic')));
  assert.equal(masteryMissing(ids), null);
});

test('gecontroleerde camo-opdrachten behouden hun IDs en DMZ-waarden', () => {
  const sang = camosOf(weaponById('sang-9mm'));
  for (const [id, name, mp, dmz] of [['sp2', 'Snakeskin', '3 kills zonder te sterven, 5 keer', '3 kills zonder schade, 15 keer'], ['sp3', 'Space Time', '50 kills met akimbo', '125 kills met akimbo']]) {
    const camo = sang.find(c => c.id === id);
    assert.deepEqual([camo.name, camo.mp, camo.dmz], [name, mp, dmz]);
  }
  for (const id of ['rezi-12', 'warlord']) {
    const camo = camosOf(weaponById(id)).find(c => c.id === 'platinum');
    assert.equal(camo.mp, '50 hipfire-kills');
    assert.equal(camo.dmz, '125 hipfire-kills');
  }
});


test('camo-audit ronde 2 behoudt slots en corrigeert opdrachten', () => {
  const expected = [
  [
    "mojave-357",
    "sp1",
    "Miami",
    "15 one-shot-kills",
    null
  ],
  [
    "mojave-357",
    "sp2",
    "Wallpaper",
    "2 kills zonder herladen, 10 keer",
    null
  ],
  [
    "rpg-8",
    "sp1",
    "Digi Bark",
    "10 kills liggend",
    null
  ],
  [
    "rpg-8",
    "sp2",
    "Stone Bits",
    "10 longshot-kills",
    null
  ],
  [
    "jokr",
    "sp1",
    "Thicket",
    "5 double kills",
    null
  ],
  [
    "jokr",
    "sp2",
    "Tectonic",
    "10 longshot-kills",
    null
  ],
  [
    "type-73",
    "sp2",
    "Outcrop",
    "10 double kills",
    null
  ],
  [
    "type-73",
    "sp3",
    "Foxtrail",
    "40 headshots",
    null
  ],
  [
    "mosin-nagant",
    "sp2",
    "Fractal Snow",
    "2 kills zonder herladen, 10 keer",
    "2 kills zonder herladen, 30 keer"
  ],
  [
    "cronen-squall",
    "sp2",
    "Urban Smoke",
    "20 mounted kills",
    "75 mounted kills"
  ]
];
  for (const [weapon, id, name, mp, dmz] of expected) {
    const camo = camosOf(weaponById(weapon)).find(c => c.id === id);
    assert.equal(camo.name, name);
    assert.equal(camo.mp, mp);
    if (dmz !== null) assert.equal(camo.dmz, dmz);
  }
});


test('ronde 3: Spidersilk, Jungle Shadow en Gold-uitzondering launchers', () => {
  assert.equal(camosOf(weaponById('kg-7-vulcan')).find(c => c.id === 'sp2').dmz, '75 headshots');
  assert.equal(camosOf(weaponById('vel-46')).find(c => c.id === 'sp1').mp, '50 ADS-kills');
  for (const w of WEAPONS) {
    const gold = camosOf(w).find(c => c.id === 'gold');
    assert.equal(gold.mp, '15 kills in één potje');
    assert.equal(gold.dmz, w.cls === 'launcher' ? '50 kills in één DMZ-potje' : '100 kills in één DMZ-potje');
  }
});


test('Mastery-volgorde is onafhankelijk per modus en vereist alle eerdere camo’s', () => {
  const { earlierMasteryMissing } = progressionRules;
  for (const mode of ['mp', 'dmz', 'wz']) {
    const [first, second, third] = MASTERY_CAMOS.filter(c => c.mode === mode);
    const unrelated = MASTERY_CAMOS.filter(c => c.mode !== mode).map(c => key('mastery', c.id));
    const done = doneWith(...unrelated);
    assert.deepEqual(earlierMasteryMissing(done, first), []);
    assert.deepEqual(earlierMasteryMissing(done, second).map(c => c.id), [first.id]);
    assert.deepEqual(earlierMasteryMissing(done, third).map(c => c.id), [first.id, second.id]);
    done.add(key('mastery', second.id));
    assert.deepEqual(earlierMasteryMissing(done, third).map(c => c.id), [first.id]);
    done.add(key('mastery', first.id));
    assert.deepEqual(earlierMasteryMissing(done, third), []);
  }
});


test('eenmalige audit: Anvil-opdrachten en Thunderhead-level', () => {
  const camos = camosOf(weaponById('pm-40-anvil'));
  for (const [id, mp, dmz] of [['sp1','25 kills met een voltreffer','25 kills met een voltreffer'],['sp2','2 kills zonder herladen, 5 keer','2 kills zonder herladen, 20 keer'],['sp3','40 kills in beweging','100 kills in beweging']]) {
    const c = camos.find(c => c.id === id);
    assert.deepEqual([c.mp,c.dmz],[mp,dmz]);
  }
  assert.equal(camosOf(weaponById('finn-lmg')).find(c=>c.id==='sp3').level,59);
});


test('Warzone: 210 alternatieven delen bestaande camo-ID’s', () => {
  const ids = ['sp1','sp2','sp3','gold','platinum','harmonic'];
  let count = 0;
  for (const w of WEAPONS) {
    const camos = camosOf(w);
    assert.equal(camos.length,14);
    assert.equal(new Set(camos.map(c=>c.id)).size,14);
    for (const c of camos) {
      if (ids.includes(c.id)) { assert.ok(c.wz?.trim(),w.id+':'+c.id); count++; }
      else assert.equal(c.wz,null);
    }
  }
  assert.equal(count,210);
  assert.equal(camosOf(weaponById('pm-40-anvil')).find(c=>c.id==='sp1').wz,'10 kills met een voltreffer');
  assert.equal(camosOf(weaponById('m4')).find(c=>c.id==='gold').wz,'8 kills in één wedstrijd');
});
