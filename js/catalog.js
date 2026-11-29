// =============================================================
//  Wapen- en camolijst van Modern Warfare 4 (vast, geen gebruikersdata)
// =============================================================
// Bijwerken bij een nieuw seizoen: voeg wapens toe aan WEAPONS. Gebruik voor
// een nieuw wapen een nieuwe, vaste `id` en wijzig bestaande id's nooit: de
// voortgang in de kluis verwijst ernaar (record-id = "<wapen-id>:<camo-id>").
//
// Bronnen (okt. 2026): codmunity.gg, mw4camos.com, bosslobbies.com, mw4.gg.
// Aangevuld (nov. 2026): gamerant.com (militaire levels, ontbrekende opdrachten),
// playerauctions.com (MP-opdrachten mes).
// Season 1 (nov. 2026): codmunity.gg (Cronen Osprey, CSG-35), mw4.gg (afbeeldingen).
// `null` betekent: nog niet bekend, de app toont dan "nog onbekend".

export const CLASSES = [
  { id: 'ar', name: 'Assault', full: 'Assault rifles' },
  { id: 'smg', name: 'SMG', full: "SMG's" },
  { id: 'shotgun', name: 'Shotgun', full: 'Shotguns' },
  { id: 'lmg', name: 'LMG', full: "LMG's" },
  { id: 'marksman', name: 'Marksman', full: 'Marksman rifles' },
  { id: 'sniper', name: 'Sniper', full: 'Sniper rifles' },
  { id: 'pistol', name: 'Pistol', full: 'Pistolen' },
  { id: 'launcher', name: 'Launcher', full: 'Launchers' },
  { id: 'melee', name: 'Melee', full: 'Melee' },
];

// Namen van de 8 militaire camo's (gelijk voor alle wapens).
export const MILITARY_NAMES = ['Shed', 'Grazer', 'Ice Storm', 'Dapple Cast', 'Indexed', 'Groundcover', 'Mosswood', 'Mausoleum'];

export const GOLD_TASK = { mp: '15 kills in één potje', dmz: '100 kills in één DMZ-potje' };

// Platinum en Harmonic Break hebben per klasse dezelfde opdracht.
export const CLASS_MASTERY = {
  ar: { platinum: { mp: '50 headshots', dmz: '100 headshots' }, harmonic: { mp: '25 double kills', dmz: '50 double kills' } },
  smg: { platinum: { mp: '25 kills van achteren', dmz: '75 kills van achteren' }, harmonic: { mp: '50 hipfire-kills', dmz: '100 hipfire-kills' } },
  shotgun: { platinum: { mp: '50 hipfire-kills', dmz: '125 hipfire-kills' }, harmonic: { mp: '2 kills zonder herladen, 25 keer', dmz: '2 kills zonder herladen, 50 keer' } },
  lmg: { platinum: { mp: '3 kills zonder te sterven, 15 keer', dmz: '3 kills zonder schade, 50 keer' }, harmonic: { mp: '2 kills zonder de trekker los te laten, 25 keer', dmz: '2 kills zonder de trekker los te laten, 75 keer' } },
  marksman: { platinum: { mp: '75 kills liggend', dmz: '150 kills liggend' }, harmonic: { mp: '75 one-shot-kills', dmz: '150 one-shot-kills' } },
  sniper: { platinum: { mp: '75 kills liggend', dmz: '150 kills liggend' }, harmonic: { mp: '75 one-shot-kills', dmz: '150 one-shot-kills' } },
  pistol: { platinum: { mp: '20 kills van achteren', dmz: '75 kills van achteren' }, harmonic: { mp: '40 hipfire-kills', dmz: '100 hipfire-kills' } },
  launcher: { platinum: { mp: '2 kills zonder schade, 15 keer', dmz: '2 kills zonder schade, 50 keer' }, harmonic: { mp: '10 kills in één potje, 7 keer', dmz: '10 kills in één potje, 15 keer' } },
  melee: { platinum: { mp: '3 kills zonder te sterven, 15 keer', dmz: '3 kills zonder schade, 50 keer' }, harmonic: { mp: '25 kills van achteren', dmz: '75 kills van achteren' } },
};

// sp: [naam, vanaf wapenlevel, opdracht MP, opdracht DMZ]
// mil: wapenlevels voor militaire camo 1–8 (null = onbekend)
// ov (optioneel): afwijkende mastery-opdracht voor dit wapen, bijv.
//   { platinum: { mp: '…' } }. Wat ontbreekt, komt uit CLASS_MASTERY.
const W = (id, name, cls, mil, sp, ov) => ({ id, name, cls, mil, sp, ov });
// Seizoenswapen (na de lancering toegevoegd). season = nummer van het seizoen.
// Zie LAUNCH_* hieronder: seizoenswapens verhogen de benodigde aantallen niet.
const S = (season, ...args) => ({ ...W(...args), season });

export const WEAPONS = [
  // Assault rifles
  W('han-86', 'Han 86', 'ar', [10, 18, 25, 34, 42, 50, 57, 65], [
    ['Smoke', 25, '20 mounted kills', '75 mounted kills'],
    ['Stormwave', 46, '50 kills met een demper', '125 kills met een demper'],
    ['Red', 72, '3 kills zonder te sterven, 15 keer', '3 kills zonder schade, 50 keer'],
  ]),
  W('m4', 'M4', 'ar', [10, 18, 26, 35, 39, 44, 51, 59], [
    ['Myriad', 26, '20 point-blank-kills', '75 point-blank-kills'],
    ['Night Ops', 51, '20 mounted kills', '75 mounted kills'],
    ['Green', 72, '25 kills van achteren', '100 kills van achteren'],
  ]),
  W('hyeon-burst', 'Hyeon Burst', 'ar', [10, 17, 26, 32, 40, 49, 55, 63], [
    ['Ponderosa', 23, '2 kills zonder herladen, 10 keer', '2 kills zonder herladen, 30 keer'],
    ['Red Rain', 46, '20 longshot-kills', '75 longshot-kills'],
    ['Kitty Kaos', 68, '100 kills met volautomatisch vuur', '250 kills met een demper'],
  ]),
  W('patriot-xmr', 'Patriot XMR', 'ar', [11, 20, 28, 36, 43, 52, 59, 66], [
    ['Dune Sea', 24, '20 hipfire-kills', '75 hipfire-kills'],
    ['Scorch', 49, '50 kills met een demper', '125 kills met een demper'],
    ['Disperse', 72, '30 longshot-kills', '100 longshot-kills'],
  ]),
  W('kastov-762', 'Kastov 762', 'ar', [10, 19, 27, 37, 45, 54, 61, 67], [
    ['Samnim', 24, '3 kills zonder te sterven, 10 keer', '5 kills zonder schade, 25 keer'],
    ['Raster Aux', 48, '20 longshot-kills', '75 longshot-kills'],
    ['Yellow', 71, '30 hipfire-kills', '100 hipfire-kills'],
  ]),
  W('oden', 'Oden', 'ar', [12, 21, 25, 33, 39, 46, 53, 59], [
    ['Dark Moss', 25, '25 kills met de Miri 40MM-granaatwerper', '75 kills met de Miri 40MM-granaatwerper'],
    ['Shale', 44, '2 kills zonder herladen, 10 keer', '2 kills zonder herladen, 30 keer'],
    ['Hot Rod', 65, '100 ADS-kills', '250 ADS-kills'],
  ]),
  W('axion', 'Axion', 'ar', [10, 19, 26, 34, 41, 48, 55, 62], [
    ['Splinter Rock', 23, '20 longshot-kills', '75 longshot-kills'],
    ['Sunset Tropic', 45, '25 kills met de Miri 40MM-granaatwerper', '75 kills met de Miri 40MM-granaatwerper'],
    ['Cyan', 69, '2 kills zonder herladen, 25 keer', '2 kills zonder herladen, 50 keer'],
  ]),
  W('cronen-squall', 'Cronen Squall', 'ar', [10, 17, 24, 31, 39, 45, 54, 60], [
    ['Oni', 24, '20 point-blank-kills', '75 point-blank-kills'],
    ['Urban Smoke', 45, '20 mounted kills', '75 mounted kills'],
    ['Optical Reverb', 67, '3 kills zonder te sterven, 15 keer', '50 ADS-kills'],
  ]),
  S(1, 'cronen-osprey', 'Cronen Osprey', 'ar', [9, 13, 16, 20, 23, 26, 29, 33], [
    ['In the Weeds', null, '20 hipfire-kills', '75 hipfire-kills'],
    ['Dark Ichor', null, '50 ADS-kills', '125 ADS-kills'],
    ['Chained', null, '2 kills zonder herladen, 25 keer', null],
  ]),

  // SMG's
  W('iso-nightshade', 'ISO Nightshade', 'smg', [12, 19, 25, 31, 38, 44, 50, 57], [
    ['Asphalt', 22, '50 ADS-kills', '125 ADS-kills'],
    ['Black Topo', 44, '10 double kills', '30 double kills'],
    ['Brown', 64, '3 kills zonder te sterven, 15 keer', '3 kills zonder schade, 50 keer'],
  ]),
  W('vel-46', 'VEL 46', 'smg', [9, 15, 22, 28, 33, 40, 47, 54], [
    ['Jungle Shadow', 20, '50 ADS-kills', '125 ADS-kills'],
    ['Ghast', 40, '20 kills liggend', '100 kills liggend'],
    ['Gunmetal', 60, '20 headshots', '75 headshots'],
  ]),
  W('wz-55-striga', 'WZ.55 Striga', 'smg', [12, 18, 23, 29, 36, 41, 47, 54], [
    ['Stellation', 20, '50 kills met een demper', '125 kills met een demper'],
    ['Rattlesnake', 41, '20 kills tijdens het springen', '50 kills tijdens het springen'],
    ['Dark Tan', 60, '40 point-blank-kills', '100 point-blank-kills'],
  ]),
  W('ppsh-41', 'PPSh-41', 'smg', [11, 17, 23, 31, 38, 44, 51, 57], [
    ['Blackwell', 20, '10 double kills', '30 double kills'],
    ['Iron', 41, '20 longshot-kills', '75 longshot-kills'],
    ['Currents', 62, '100 ADS-kills', '250 ADS-kills'],
  ]),
  W('x-58-nyx', 'X-58 Nyx', 'smg', [9, 15, 20, 25, 29, 35, 42, 47], [
    ['Sniper Veil', 17, '20 kills in beweging', '75 kills in beweging'],
    ['Carbonated', 35, '20 longshot-kills', '75 longshot-kills'],
    ['Lime', 53, '40 headshots', '100 longshot-kills'],
  ]),
  S(1, 'csg-35', 'CSG-35', 'smg', [8, 10, 14, 17, 19, 23, 27, 29], [
    ['Polyhedron', null, '3 kills zonder te sterven, 20 keer', '3 kills zonder schade, 30 keer'],
    ['Rind', null, '50 kills met een demper', '125 kills met een demper'],
    ['Black Grip', null, '50 kills in beweging', '100 kills in beweging'],
  ]),

  // Shotguns
  W('rezi-12', 'Rezi 12', 'shotgun', [11, 18, 26, 30, 38, 42, 47, 54], [
    ['Struck Oil', 22, '20 point-blank-kills', '75 point-blank-kills'],
    ['Brushstroke', 42, '10 longshot-kills', '50 longshot-kills'],
    ['White Pine', 60, '40 kills tijdens het springen', '100 kills tijdens het springen'],
  ]),
  W('warlord', 'Warlord', 'shotgun', [13, 19, 25, 30, 37, 43, 49, 55], [
    ['Redshift', 21, '20 kills in beweging', '75 kills in beweging'],
    ['Corrupted Clay', 41, '10 double kills', '30 double kills'],
    ['Magma Ire', 60, '50 kills liggend', '125 kills liggend'],
  ], { platinum: { mp: '50 hipfire-kills' } }),

  // LMG's
  W('finn-lmg', 'FiNN LMG', 'lmg', [12, 18, 24, 31, 37, 42, 48, 53], [
    ['Desert Tactics', 18, '20 point-blank-kills', '75 point-blank-kills'],
    ['Green Tiger', 39, '2 kills zonder herladen, 10 keer', '2 kills zonder herladen, 30 keer'],
    ['Thunderhead', 59, '30 longshot-kills', '100 longshot-kills'],
  ]),
  W('type-73', 'Type 73', 'lmg', [12, 19, 26, 34, 41, 48, 55, 61], [
    ['Ash Pine', 23, '20 mounted kills', '75 mounted kills'],
    ['Outcrop', 45, '10 double kills', '30 double kills'],
    ['Foxtrail', 65, '40 headshots', '100 headshots'],
  ]),
  W('apoc-338', 'APOC-338', 'lmg', [9, 15, 22, 26, 33, 40, 44, 51], [
    ['Phantom Flux', 15, '20 hipfire-kills', '75 hipfire-kills'],
    ['Mineral', 36, '20 longshot-kills', '75 longshot-kills'],
    ['Tiger Swipe', 56, '100 kills liggend', '250 kills liggend'],
  ]),

  // Marksman rifles
  W('mar-9', 'MAR-9', 'marksman', [10, 19, 29, 38, 45, 52, 58, 69], [
    ['Mangrove', 26, '20 mounted kills', '75 mounted kills'],
    ['Fungal Grid', 49, '25 kills gehurkt', '75 kills gehurkt'],
    ['White', 73, '30 longshot-kills', '100 longshot-kills'],
  ]),
  W('oris-8-6', 'Oris 8.6', 'marksman', [11, 18, 27, 33, 42, 49, 55, 61], [
    ['Hibiscus', 27, '10 quickscope-kills', '50 quickscope-kills'],
    ['Fire Topo', 49, '20 double kills', '50 double kills'],
    ['Deep Space', 70, '3 kills zonder te sterven, 15 keer', '3 kills zonder schade, 50 keer'],
  ]),
  W('mosin-nagant', 'Mosin-Nagant', 'marksman', [10, 17, 25, 31, 38, 47, 55, 61], [
    ['Ice Sheer', 25, '25 headshots', '75 headshots'],
    ['Fractal Snow', null, '2 kills zonder herladen, 10 keer', '2 kills zonder herladen, 30 keer'],
    ['Sticker Shock', null, '100 kills met Focus', '250 kills met Focus'],
  ]),

  // Sniper rifles
  W('kg-7-vulcan', 'KG-7 Vulcan', 'sniper', [13, 22, 31, 38, 47, 54, 61, 69], [
    ['Treeline', 22, '10 hipfire-kills', '25 hipfire-kills'],
    ['Spidersilk', 47, '20 headshots', '75 headshots'],
    ['Tension', 75, '2 kills zonder schade, 20 keer', '2 kills zonder schade, 30 keer'],
  ]),
  W('astaroth-57', 'Astaroth .57', 'sniper', [10, 15, 20, 26, 32, 37, 42, 48], [
    ['Dry Brush', 20, '3 kills zonder te sterven, 10 keer', '3 kills zonder schade, 25 keer'],
    ['Backcountry', 37, '20 mounted kills', '75 mounted kills'],
    ['Dread Plague', 54, '2 kills binnen 5 seconden, 20 keer', '2 kills binnen 5 seconden, 50 keer'],
  ]),
  W('signal-50', 'Signal 50', 'sniper', [10, 18, 28, 35, 43, 52, 57, 67], [
    ['Anaconda', 28, '2 kills binnen 5 seconden, 10 keer', '2 kills binnen 5 seconden, 25 keer'],
    ['Ripplewave', 52, '20 quickscope-kills', '30 quickscope-kills'],
    ['Sunburn', 74, '40 longshot-kills', '100 one-shot-kills'],
  ]),

  // Pistolen
  W('sang-9mm', 'SANG 9mm', 'pistol', [9, 13, 17, 21, 25, 28, 31, 35], [
    ['Autumn', 13, '25 ADS-kills', '75 ADS-kills'],
    ['Snakeskin', 25, '3 kills zonder te sterven, 5 keer', '3 kills zonder schade, 15 keer'],
    ['Space Time', 38, '50 kills met akimbo', '125 kills met akimbo'],
  ]),
  W('krait-p68', 'Krait P68', 'pistol', [10, 14, 18, 22, 25, 28, 32, 35], [
    ['Off Grid', 13, '15 kills terwijl je aan een richel hangt', '50 kills terwijl je aan een richel hangt'],
    ['Urban Flamingo', 25, '15 point-blank-kills', '50 point-blank-kills'],
    ['Smokescreen', 38, '50 kills met een demper', '125 kills met een demper'],
  ]),
  W('50-gs', '.50 GS', 'pistol', [10, 16, 22, 28, 32, 36, 40, 46], [
    ['Frosted', 18, '20 headshots', '75 headshots'],
    ['Splatter Ops', 34, '7 double kills', '20 double kills'],
    ['Red Tiger', 50, '30 point-blank-kills', '75 point-blank-kills'],
  ]),
  W('mojave-357', 'Mojave .357', 'pistol', [9, 13, 18, 22, 26, 30, 35, 40], [
    ['Miami', 16, '15 one-shot-kills', '50 one-shot-kills'],
    ['Wallpaper', 30, '2 kills zonder herladen, 10 keer', '2 kills zonder herladen, 20 keer'],
    ['Garland', 44, '30 point-blank-kills', '75 point-blank-kills'],
  ]),

  // Launchers
  W('pila', 'PILA', 'launcher', [6, 11, 16, 21, 26, 31, 36, 41], [
    ['Frontier', 16, '10 kills met een voltreffer', '25 kills met een voltreffer'],
    ['Sandwash', 31, '5 double kills', '100 double kills'],
    ['Digital Fall', 46, '30 killstreaks of voertuigen vernietigen', '50 killstreaks of voertuigen vernietigen'],
  ]),
  W('rpg-8', 'RPG-8', 'launcher', [6, 11, 16, 21, 26, 31, 36, 41], [
    ['Digi Bark', 16, '10 kills liggend', '25 kills liggend'],
    ['Stone Bits', 31, '10 longshot-kills', '25 longshot-kills'],
    ['Bubblegum Ops', 46, '30 killstreaks of voertuigen vernietigen', '50 killstreaks of voertuigen vernietigen'],
  ]),
  W('jokr', 'JOKR', 'launcher', [6, 11, 16, 21, 26, 31, 36, 41], [
    ['Thicket', 16, '5 double kills', '15 double kills'],
    ['Tectonic', 31, '10 longshot-kills', '25 longshot-kills'],
    ['Blue Tiger', 46, '30 killstreaks of voertuigen vernietigen', '50 killstreaks of voertuigen vernietigen'],
  ]),
  W('pm-40-anvil', 'PM-40 Anvil', 'launcher', [6, 11, 16, 21, 26, 31, 36, 41], [
    ['Night Snow', 16, '25 kills met een voltreffer', '25 kills met een voltreffer'],
    ['Recursive', 31, '2 kills zonder herladen, 5 keer', '2 kills zonder herladen, 20 keer'],
    ['Urban Standard', 46, '40 kills in beweging', '100 kills in beweging'],
  ]),

  // Melee
  W('fss-carbon-edge-1095', 'FSS Carbon Edge 1095', 'melee', [6, 11, 16, 21, 26, 31, 36, 41], [
    ['Raster Lite', 16, '25 kills tijdens het springen', '100 kills tijdens het springen'],
    ['Stockpile', 31, '25 kills met de Heavy Melee Finisher', '75 kills met de Heavy Melee Finisher'],
    ['Deathbed', 46, '2 kills binnen 5 seconden, 25 keer', '2 kills binnen 5 seconden, 50 keer'],
  ]),
];

// ---------- Vrijspeelregels: benodigde aantallen ----------
// Het spel telt met de aantallen van de lancering (33 wapens). Seizoenswapens
// tellen wél mee om die aantallen te halen, maar verhogen ze niet.
//   Platinum:       Gold op LAUNCH_IN_CLASS[klasse] wapens van die klasse (bijv. 8 assault rifles)
//   Harmonic Break: Platinum op LAUNCH_COUNT wapens (33)
//   Divergence en mastery-camo's: Harmonic Break op LAUNCH_COUNT wapens (33)
const LAUNCH = WEAPONS.filter((w) => !w.season);
export const LAUNCH_COUNT = LAUNCH.length;
export const LAUNCH_IN_CLASS = Object.fromEntries(
  CLASSES.map((c) => [c.id, LAUNCH.filter((w) => w.cls === c.id).length]));

// Warzone-alternatieven per bestaand camo-ID; momentopname CODMunity 29-11-2026.
const WARZONE_TASKS = {
  "han-86": {
    "sp1": "10 kills met wapensteun",
    "sp2": "25 kills met een demper",
    "sp3": "3 kills zonder te sterven, 8 keer",
    "gold": "8 kills in één wedstrijd",
    "platinum": "25 headshots",
    "harmonic": "2 kills binnen 10 seconden, 15 keer"
  },
  "m4": {
    "sp1": "10 point-blank-kills",
    "sp2": "10 kills met wapensteun",
    "sp3": "15 kills van achteren",
    "gold": "8 kills in één wedstrijd",
    "platinum": "25 headshots",
    "harmonic": "2 kills binnen 10 seconden, 15 keer"
  },
  "hyeon-burst": {
    "sp1": "2 kills zonder herladen, 5 keer",
    "sp2": "10 longshot-kills",
    "sp3": "45 kills met een demper",
    "gold": "8 kills in één wedstrijd",
    "platinum": "25 headshots",
    "harmonic": "2 kills binnen 10 seconden, 15 keer"
  },
  "patriot-xmr": {
    "sp1": "10 hipfire-kills",
    "sp2": "25 kills met een demper",
    "sp3": "15 longshot-kills",
    "gold": "8 kills in één wedstrijd",
    "platinum": "25 headshots",
    "harmonic": "2 kills binnen 10 seconden, 15 keer"
  },
  "kastov-762": {
    "sp1": "3 kills zonder te sterven, 5 keer",
    "sp2": "10 longshot-kills",
    "sp3": "15 hipfire-kills",
    "gold": "8 kills in één wedstrijd",
    "platinum": "25 headshots",
    "harmonic": "2 kills binnen 10 seconden, 15 keer"
  },
  "oden": {
    "sp1": "15 kills met de Miri 40MM-granaatwerper",
    "sp2": "2 kills zonder herladen, 5 keer",
    "sp3": "45 kills met ADS",
    "gold": "8 kills in één wedstrijd",
    "platinum": "25 headshots",
    "harmonic": "2 kills binnen 10 seconden, 15 keer"
  },
  "axion": {
    "sp1": "10 longshot-kills",
    "sp2": "10 kills met de Miri 40MM-granaatwerper",
    "sp3": "2 kills zonder herladen, 15 keer",
    "gold": "8 kills in één wedstrijd",
    "platinum": "25 headshots",
    "harmonic": "2 kills binnen 10 seconden, 15 keer"
  },
  "cronen-squall": {
    "sp1": "10 point-blank-kills",
    "sp2": "10 kills met wapensteun",
    "sp3": "3 kills zonder te sterven, 10 keer",
    "gold": "8 kills in één wedstrijd",
    "platinum": "25 headshots",
    "harmonic": "2 kills binnen 10 seconden, 15 keer"
  },
  "cronen-osprey": {
    "sp1": "10 hipfire-kills",
    "sp2": "30 kills met ADS",
    "sp3": "2 kills zonder herladen, 20 keer",
    "gold": "8 kills in één wedstrijd",
    "platinum": "25 headshots",
    "harmonic": "2 kills binnen 10 seconden, 15 keer"
  },
  "iso-nightshade": {
    "sp1": "25 kills met ADS",
    "sp2": "2 kills binnen 10 seconden, 5 keer",
    "sp3": "10 longshot-kills",
    "gold": "8 kills in één wedstrijd",
    "platinum": "15 kills van achteren",
    "harmonic": "25 hipfire-kills"
  },
  "vel-46": {
    "sp1": "25 kills met ADS",
    "sp2": "10 kills liggend",
    "sp3": "10 headshots",
    "gold": "8 kills in één wedstrijd",
    "platinum": "15 kills van achteren",
    "harmonic": "25 hipfire-kills"
  },
  "wz-55-striga": {
    "sp1": "25 kills met een demper",
    "sp2": "10 kills tijdens het springen",
    "sp3": "20 point-blank-kills",
    "gold": "8 kills in één wedstrijd",
    "platinum": "15 kills van achteren",
    "harmonic": "25 hipfire-kills"
  },
  "ppsh-41": {
    "sp1": "2 kills binnen 10 seconden, 5 keer",
    "sp2": "10 longshot-kills",
    "sp3": "45 kills met ADS",
    "gold": "8 kills in één wedstrijd",
    "platinum": "15 kills van achteren",
    "harmonic": "25 hipfire-kills"
  },
  "x-58-nyx": {
    "sp1": "10 kills in beweging",
    "sp2": "10 longshot-kills",
    "sp3": "20 headshots",
    "gold": "8 kills in één wedstrijd",
    "platinum": "15 kills van achteren",
    "harmonic": "25 hipfire-kills"
  },
  "csg-35": {
    "sp1": "3 kills zonder te sterven, 5 keer",
    "sp2": "30 kills met een demper",
    "sp3": "20 kills in beweging",
    "gold": "8 kills in één wedstrijd",
    "platinum": "15 kills van achteren",
    "harmonic": "25 hipfire-kills"
  },
  "rezi-12": {
    "sp1": "10 point-blank-kills",
    "sp2": "5 longshot-kills",
    "sp3": "20 kills tijdens het springen",
    "gold": "8 kills in één wedstrijd",
    "platinum": "25 hipfire-kills",
    "harmonic": "2 kills zonder herladen, 15 keer"
  },
  "warlord": {
    "sp1": "10 kills in beweging",
    "sp2": "2 kills binnen 10 seconden, 5 keer",
    "sp3": "25 kills liggend",
    "gold": "8 kills in één wedstrijd",
    "platinum": "25 hipfire-kills",
    "harmonic": "2 kills zonder herladen, 15 keer"
  },
  "finn-lmg": {
    "sp1": "10 point-blank-kills",
    "sp2": "2 kills zonder herladen, 5 keer",
    "sp3": "15 longshot-kills",
    "gold": "8 kills in één wedstrijd",
    "platinum": "3 kills zonder te sterven, 10 keer",
    "harmonic": "2 kills zonder de trekker los te laten, 15 keer"
  },
  "type-73": {
    "sp1": "10 kills met wapensteun",
    "sp2": "2 kills binnen 10 seconden, 5 keer",
    "sp3": "20 headshots",
    "gold": "8 kills in één wedstrijd",
    "platinum": "3 kills zonder te sterven, 10 keer",
    "harmonic": "2 kills zonder de trekker los te laten, 15 keer"
  },
  "apoc-338": {
    "sp1": "10 hipfire-kills",
    "sp2": "10 longshot-kills",
    "sp3": "45 kills liggend",
    "gold": "8 kills in één wedstrijd",
    "platinum": "3 kills zonder te sterven, 10 keer",
    "harmonic": "2 kills zonder de trekker los te laten, 15 keer"
  },
  "mar-9": {
    "sp1": "10 kills met wapensteun",
    "sp2": "15 kills gehurkt",
    "sp3": "15 longshot-kills",
    "gold": "8 kills in één wedstrijd",
    "platinum": "35 kills liggend",
    "harmonic": "45 kills zonder schade op te lopen"
  },
  "oris-8-6": {
    "sp1": "5 quickscope-kills",
    "sp2": "2 kills binnen 10 seconden, 10 keer",
    "sp3": "3 kills zonder te sterven, 10 keer",
    "gold": "8 kills in één wedstrijd",
    "platinum": "35 kills liggend",
    "harmonic": "45 kills zonder schade op te lopen"
  },
  "mosin-nagant": {
    "sp1": "15 headshots",
    "sp2": "2 kills zonder herladen, 5 keer",
    "sp3": "45 kills met Focus",
    "gold": "8 kills in één wedstrijd",
    "platinum": "35 kills liggend",
    "harmonic": "45 kills zonder schade op te lopen"
  },
  "kg-7-vulcan": {
    "sp1": "5 hipfire-kills",
    "sp2": "10 headshots",
    "sp3": "2 kills zonder schade op te lopen, 10 keer",
    "gold": "8 kills in één wedstrijd",
    "platinum": "35 kills liggend",
    "harmonic": "35 one-shot-kills"
  },
  "astaroth-57": {
    "sp1": "3 kills zonder te sterven, 5 keer",
    "sp2": "10 kills met wapensteun",
    "sp3": "2 kills binnen 5 seconden, 10 keer",
    "gold": "8 kills in één wedstrijd",
    "platinum": "35 kills liggend",
    "harmonic": "35 one-shot-kills"
  },
  "signal-50": {
    "sp1": "2 kills binnen 5 seconden, 5 keer",
    "sp2": "10 quickscope-kills",
    "sp3": "20 longshot-kills",
    "gold": "8 kills in één wedstrijd",
    "platinum": "35 kills liggend",
    "harmonic": "35 one-shot-kills"
  },
  "sang-9mm": {
    "sp1": "15 kills met ADS",
    "sp2": "3 kills zonder te sterven, 3 keer",
    "sp3": "25 kills met Akimbo",
    "gold": "8 kills in één wedstrijd",
    "platinum": "10 kills van achteren",
    "harmonic": "20 hipfire-kills"
  },
  "krait-p68": {
    "sp1": "10 kills tijdens het glijden",
    "sp2": "10 point-blank-kills",
    "sp3": "25 kills met een demper",
    "gold": "8 kills in één wedstrijd",
    "platinum": "10 kills van achteren",
    "harmonic": "20 hipfire-kills"
  },
  "50-gs": {
    "sp1": "10 headshots",
    "sp2": "2 kills binnen 10 seconden, 5 keer",
    "sp3": "15 point-blank-kills",
    "gold": "8 kills in één wedstrijd",
    "platinum": "10 kills van achteren",
    "harmonic": "20 hipfire-kills"
  },
  "mojave-357": {
    "sp1": "10 kills zonder schade op te lopen",
    "sp2": "2 kills zonder herladen, 5 keer",
    "sp3": "15 point-blank-kills",
    "gold": "8 kills in één wedstrijd",
    "platinum": "10 kills van achteren",
    "harmonic": "20 hipfire-kills"
  },
  "pila": {
    "sp1": "5 kills met een voltreffer",
    "sp2": "2 kills binnen 10 seconden, 3 keer",
    "sp3": "15 killstreaks of voertuigen vernietigen",
    "gold": "8 kills in één wedstrijd",
    "platinum": "2 kills zonder schade op te lopen, 8 keer",
    "harmonic": "10 kills in één wedstrijd, 5 keer"
  },
  "rpg-8": {
    "sp1": "5 kills liggend",
    "sp2": "5 longshot-kills",
    "sp3": "15 killstreaks of voertuigen vernietigen",
    "gold": "8 kills in één wedstrijd",
    "platinum": "2 kills zonder schade op te lopen, 8 keer",
    "harmonic": "10 kills in één wedstrijd, 5 keer"
  },
  "jokr": {
    "sp1": "2 kills binnen 10 seconden, 3 keer",
    "sp2": "5 longshot-kills",
    "sp3": "15 killstreaks of voertuigen vernietigen",
    "gold": "8 kills in één wedstrijd",
    "platinum": "2 kills zonder schade op te lopen, 8 keer",
    "harmonic": "10 kills in één wedstrijd, 5 keer"
  },
  "pm-40-anvil": {
    "sp1": "10 kills met een voltreffer",
    "sp2": "2 kills zonder herladen, 3 keer",
    "sp3": "20 kills in beweging",
    "gold": "8 kills in één wedstrijd",
    "platinum": "2 kills zonder schade op te lopen, 8 keer",
    "harmonic": "10 kills in één wedstrijd, 5 keer"
  },
  "fss-carbon-edge-1095": {
    "sp1": "15 kills tijdens het springen",
    "sp2": "15 kills met de Heavy Melee Finisher",
    "sp3": "2 kills binnen 5 seconden, 15 keer",
    "gold": "8 kills in één wedstrijd",
    "platinum": "3 kills zonder te sterven, 10 keer",
    "harmonic": "15 kills van achteren"
  }
};

// ---------- Afgeleide lijsten ----------

/** Alle camo's van een wapen, in vaste volgorde (14 stuks). */
export function camosOf(weapon) {
  const list = [];
  MILITARY_NAMES.forEach((name, i) => {
    const level = weapon.mil?.[i] ?? null;
    list.push({
      id: `mil${i + 1}`, group: 'military', name, n: i + 1,
      mp: level ? `Bereik wapenlevel ${level}` : 'Bereik het vereiste wapenlevel',
      dmz: null,
    });
  });
  weapon.sp.forEach(([name, level, mp, dmz], i) => {
    list.push({ id: `sp${i + 1}`, group: 'special', name, level, mp, dmz });
  });
  const cm = CLASS_MASTERY[weapon.cls];
  const ov = weapon.ov || {};
  list.push({ id: 'gold', group: 'mastery', name: 'Gold', ...GOLD_TASK, ...(weapon.cls === 'launcher' ? { dmz: '50 kills in één DMZ-potje' } : {}), ...ov.gold });
  list.push({ id: 'platinum', group: 'mastery', name: 'Platinum', ...cm.platinum, ...ov.platinum });
  list.push({ id: 'harmonic', group: 'mastery', name: 'Harmonic Break', ...cm.harmonic, ...ov.harmonic });
  return list.map(c => ({ ...c, wz: WARZONE_TASKS[weapon.id]?.[c.id] ?? null }));
}

export const CAMOS_PER_WEAPON = 14;

// Weapon Prestige-camo's: per wapen, op volgorde vrij te spelen.
// Record-id in de kluis: "<wapen-id>:<camo-id>" (net als de gewone camo's).
export const PRESTIGE_CAMOS = [
  { id: 'pres1', group: 'prestige', n: 1, name: 'Pyroclast', mp: 'Bereik Weapon Prestige 1' },
  { id: 'pres2', group: 'prestige', n: 2, name: 'Pyroclast Terminus', mp: 'Bereik het maximale wapenlevel binnen Weapon Prestige 1' },
  { id: 'pres3', group: 'prestige', n: 3, name: 'Pyroclast Scatter', mp: 'Bereik Weapon Prestige Master Level 150' },
  { id: 'pres4', group: 'prestige', n: 4, name: 'Pyroclast Cascade', mp: 'Bereik Weapon Prestige Master Level 250' },
];

// Mastery-camo's na Divergence (Harmonic Break op 33 wapens). Eén keer
// vrij te spelen, niet per wapen. Record-id in de kluis: "mastery:<camo-id>".
// Bron: codmunity.gg (okt. 2026); Warzone: beebom.com en codmunity.gg (nov. 2026).
export const MASTERY_MODES = [
  { id: 'mp', label: 'Multiplayer' },
  { id: 'dmz', label: 'DMZ' },
  { id: 'wz', label: 'Warzone' },
];
export const MASTERY_CAMOS = [
  { id: 'mercurial', mode: 'mp', name: 'Mercurial Drift', mp: '10 kills in één potje, 250 keer' },
  { id: 'polyatomic', mode: 'mp', name: 'Polyatomic Reforged', mp: '3 kills zonder schade op te lopen, 300 keer' },
  { id: 'orion', mode: 'mp', name: 'Orion Reforged', mp: '5 kills zonder te sterven, 500 keer' },
  { id: 'chiral', mode: 'dmz', name: 'Chiral', mp: '2.500 kills op vijanden van Tier 3 of hoger' },
  { id: 'ripple', mode: 'dmz', name: 'Ripple Tide', mp: '50 keer exfiltreren met 2 LT-dogtags in één deployment' },
  { id: 'helio', mode: 'dmz', name: 'Helio', mp: '25.000 kills met Legendary-wapens op een Operator van maximaal level' },
  // Warzone: met elk wapen of een mix van wapens te halen.
  { id: 'parallax', mode: 'wz', name: 'Parallax', mp: '5 kills in één potje, 300 keer' },
  { id: 'damascus', mode: 'wz', name: 'Damascus Reforged', mp: '2 kills zonder plating, 200 keer' },
  { id: 'empyros', mode: 'wz', name: 'Empyros', mp: 'In de top 5 eindigen met minstens 6 kills, 75 keer' },
];
export const weaponById = (id) => WEAPONS.find((w) => w.id === id);
export const classById = (id) => CLASSES.find((c) => c.id === id);

// ---------- Afbeeldingen ----------
// Echte camo-afbeeldingen staan in img/camos/<bestand>.webp (96×96).
// Bron: mw4.gg (api.mw4.gg); Gold, Iron, Brown, Gunmetal, Dark Tan, Lime en
// Garland uit screenshots.
// Nieuwe afbeelding? Zet het bestand in img/camos/, voeg de naam hier toe
// én het pad aan PRECACHE in sw.js. Camo's zonder afbeelding tonen een
// leeg vakje.
export const CAMO_IMAGES = {
  Shed: 'shed',
  Grazer: 'grazer',
  'Ice Storm': 'ice-storm',
  'Dapple Cast': 'dapple-cast',
  Indexed: 'indexed',
  Groundcover: 'groundcover',
  Mosswood: 'mosswood',
  Mausoleum: 'mausoleum',
  Smoke: 'smoke',
  Stormwave: 'stormwave',
  Red: 'red',
  Gold: 'gold',
  Platinum: 'platinum',
  'Harmonic Break': 'harmonic-break',
  Myriad: 'myriad',
  'Night Ops': 'night-ops',
  Green: 'green',
  Ponderosa: 'ponderosa',
  'Red Rain': 'red-rain',
  'Kitty Kaos': 'kitty-kaos',
  'Dune Sea': 'dune-sea',
  Scorch: 'scorch',
  Disperse: 'disperse',
  Samnim: 'samnim',
  'Raster Aux': 'raster-aux',
  Yellow: 'yellow',
  'Dark Moss': 'dark-moss',
  Shale: 'shale',
  'Hot Rod': 'hot-rod',
  'Splinter Rock': 'splinter-rock',
  'Sunset Tropic': 'sunset-tropic',
  Cyan: 'cyan',
  Oni: 'oni',
  'Urban Smoke': 'urban-smoke',
  'Optical Reverb': 'optical-reverb',
  Asphalt: 'asphalt',
  'Black Topo': 'black-topo',
  'Jungle Shadow': 'jungle-shadow',
  Ghast: 'ghast',
  Stellation: 'stellation',
  Rattlesnake: 'rattlesnake',
  Blackwell: 'blackwell',
  Iron: 'iron',
  Currents: 'currents',
  'Sniper Veil': 'sniper-veil',
  Carbonated: 'carbonated',
  'Struck Oil': 'struck-oil',
  Brushstroke: 'brushstroke',
  'White Pine': 'white-pine',
  Redshift: 'redshift',
  'Corrupted Clay': 'corrupted-clay',
  'Magma Ire': 'magma-ire',
  'Desert Tactics': 'desert-tactics',
  'Green Tiger': 'green-tiger',
  Thunderhead: 'thunderhead',
  'Ash Pine': 'ash-pine',
  Outcrop: 'outcrop',
  Foxtrail: 'foxtrail',
  'Phantom Flux': 'phantom-flux',
  Mineral: 'mineral',
  'Tiger Swipe': 'tiger-swipe',
  Mangrove: 'mangrove',
  'Fungal Grid': 'fungal-grid',
  White: 'white',
  Hibiscus: 'hibiscus',
  'Fire Topo': 'fire-topo',
  'Deep Space': 'deep-space',
  'Ice Sheer': 'ice-sheer',
  'Fractal Snow': 'fractal-snow',
  'Sticker Shock': 'sticker-shock',
  Treeline: 'treeline',
  Spidersilk: 'spidersilk',
  Tension: 'tension',
  'Dry Brush': 'dry-brush',
  Backcountry: 'backcountry',
  'Dread Plague': 'dread-plague',
  Anaconda: 'anaconda',
  Ripplewave: 'ripplewave',
  Sunburn: 'sunburn',
  Autumn: 'autumn',
  Snakeskin: 'snakeskin',
  'Space Time': 'space-time',
  'Off Grid': 'off-grid',
  'Urban Flamingo': 'urban-flamingo',
  Smokescreen: 'smokescreen',
  Frosted: 'frosted',
  'Splatter Ops': 'splatter-ops',
  'Red Tiger': 'red-tiger',
  Miami: 'miami',
  Wallpaper: 'wallpaper',
  Frontier: 'frontier',
  Sandwash: 'sandwash',
  'Digital Fall': 'digital-fall',
  'Digi Bark': 'digi-bark',
  'Stone Bits': 'stone-bits',
  'Bubblegum Ops': 'bubblegum-ops',
  Thicket: 'thicket',
  Tectonic: 'tectonic',
  'Blue Tiger': 'blue-tiger',
  'Night Snow': 'night-snow',
  Recursive: 'recursive',
  'Urban Standard': 'urban-standard',
  'Raster Lite': 'raster-lite',
  Stockpile: 'stockpile',
  Deathbed: 'deathbed',
  Brown: 'brown',
  Gunmetal: 'gunmetal',
  'Dark Tan': 'dark-tan',
  Lime: 'lime',
  Garland: 'garland',
  Divergence: 'divergence',
  Pyroclast: 'pyroclast',
  'Pyroclast Terminus': 'pyroclast-terminus',
  'Pyroclast Scatter': 'pyroclast-scatter',
  'Pyroclast Cascade': 'pyroclast-cascade',
  'Mercurial Drift': 'mercurial-drift',
  'Polyatomic Reforged': 'polyatomic-reforged',
  'Orion Reforged': 'orion-reforged',
  Chiral: 'chiral',
  'Ripple Tide': 'ripple-tide',
  Helio: 'helio',
};
export const imageOf = (name) => (CAMO_IMAGES[name] ? `img/camos/${CAMO_IMAGES[name]}.webp` : null);

// Wapenafbeeldingen staan in img/weapons/<wapen-id>.webp (240×120, transparant).
// Bron: mw4.gg (api.mw4.gg). Nieuw wapen? Zet het bestand erbij, voeg de id
// toe aan WEAPON_IMAGES én het pad aan PRECACHE in sw.js.
const WEAPON_IMAGES = new Set(WEAPONS.map((w) => w.id));
export const weaponImageOf = (weapon) => (WEAPON_IMAGES.has(weapon.id) ? `img/weapons/${weapon.id}.webp` : null);
