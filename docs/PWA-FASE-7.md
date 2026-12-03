# PWA Improvement Program – fase 7 MW4-CAMO

Start 3 december 2026. Centraal plan: [PWA-Core #71](https://github.com/Gertjun/PWA-Core/pull/71), 8a976bc492ba54e4d3dc6f15b25905e35d8711b1. Fase 6 bereikt technische mijlpaal met [CI #59](https://github.com/Gertjun/Games-Backlog/actions/runs/47079852945), 96/96 Node, 24/24 functioneel, 2/2 prestatie. Geen faseacceptatie/merge; pilotafhankelijkheden, historieontwerp en prestatiebesluit open.

## Nulmeting
main fbab35daeadf8e36c0598dba38a0a60e8c232f2b, tree f4b4d3be4be7bcc56042485ee965537395537a98. [Tests #120](https://github.com/Gertjun/MW4-CAMO/actions/runs/46738093888): onafhankelijk gecontroleerd 72/72 Node, geen fail/skip, pin/precache groen. [Pages #89](https://github.com/Gertjun/MW4-CAMO/actions/runs/46738090386) geslaagd. Geen open PR bij start. App 1.35.0, schema 4, Core 1.4.0 op 208062143441b96c2587dfef311ea0843618b87c; prefix mw4-camo, pad mw4-camo/vault.json. Alle bestaande invarianten behouden. Catalogus js/catalog.js blob e47cdefc98fc2d4013c76d93810024154644179a; 33 lanceerwapens + 2 seizoen, 14 reguliere camo's per wapen (490), 4 prestige per wapen (140), 9 accountbrede mastery. Geen nieuwe in-game verificatie of wijziging van W2/W3/W8. Bestaande testprogressie en audit behouden; volledige bestandsfingerprint bewaakt IDs, volgorde en challengevelden binnen dit programma. Nieuwe catalogusrelease buiten dit programma vereist bewust herijken. ARCHITECTUUR noemt nog 1.3.0; actuele lock en manifest leidend.

| Pakket | Nulmeting en uitvoeringsplan |
|---|---|
| WP7.1 | Core-pin 1.4.0; wacht op pilotpoort voor distributie 1.6.0 en oude kluizen |
| WP7.2 | Schema 4 progress/loadouts/pins/overviewOrder, Core-merge; syncdetails/validator na pilot; W1 niet vooruitlopen |
| WP7.3 | Exacte catalogusfingerprint plus unieke sleutelruimte en aantallen; geen inhoudelijke cataloguswijziging |
| WP7.4 | Mobiele kernbediening, focus, 320 CSS-px, licht/donker, tekstvergroting; fysieke tests later |
| WP7.5 | Productieregels bestaande progressionRules, registratie en terugdraaien inclusief bevestigingen; gerichte browserproeven |
| WP7.6 | Klassechips, groep/sort/layout; gecombineerde keuzes en reset zonder andere voorkeuren te verliezen |
| WP7.7 | Bestaande raster/lijst/inklapbare kaarten; toets rustige en volledige weergave |
| WP7.8 | Camo-, vereisten-, loadoutdetails; offline echte cache en synthetische kluis |
| WP7.9 | Voortgang, pins, volgorde/drempels; behoud record-ID's en synchronisatiesemantiek |
| WP7.10 | Alleen bewezen doneAt, ontbrekende datums onbekend; geen verzonnen historische reeks of schemawijziging |
| WP7.11 | Vergelijk identieke nulmeting en kandidaat in dezelfde runner, 5 herhalingen, app-render/filter/detail/cache; medians/spreiding/netwerk/DOM; >10% review |
| WP7.12 | Node/pin/precache en gerichte browserdekking; W4 en W5/W6 audit, eindregressie/fysiek en akkoord vóór release |

Volg CLAUDE.md en DECISIONS.md. Eerst catalogusbehoud, vervolgens gebundelde browser- en UI-proeven, daarna historie/prestaties; pilotafhankelijk werk blijft open. Geen nieuwe runtime-dependencies. Geen productiekluis, SyncData, settingswijziging, merge of publicatie. Tijdelijke CI-afspraak blijft gelden. Deze nulmeting is geen technische faseacceptatie.

## WP7.3 bewijs en WP7.4–7/9 eerste bundel

CI #121 op c1881876cc6459196e632515cf500a5def88accc: 74/74 Node, nul fail/skip, catalogusfingerprint en 639 sleutels groen, pin/precache (21 Core/195 statische entries) groen. WP7.3 technisch onderbouwd. Broninventarisatie: bestaande klassefilter, lijst/raster, sortering en groepen zijn sessiekeuzes; geen nieuwe opslag. Filter wissen herstelt alleen klasse, laat andere keuzes staan; getal via statusrol. Hertekenen herstelt focus op bestaand ID binnen huidig scherm, niet bij dialoog/ander scherm; reset focust Alle. App-CSS aanvulling focus en tikvlak. Geen vrijspeelregels, bestaande record-ID, catalogus, schema, Core-pin of kluisinstelling aangepast. Browser-suite toegevoegd met exact gepinde Playwright 1.56.1 als devDependency (geen runtime-dependency), dezelfde gepinde Actions en Chromium/WebKit-profielen als Games Backlog. Node-script expliciet alle bestaande tests/*.test.js (11 bestanden inclusief nieuwe catalogustest) om browserproeven niet als Node-tests te laden. Geen bestaande Node-test verwijderd. Browserproeven: 3e militaire camo automatisch eerdere, één terugdraaien, Platinum-blokkade, pin en heropening, 320px klasse/filter/reset met lijst en status, accountbrede mastery-blokkade. Verse synthetische kluis; externe requests geblokkeerd, serviceworker uit voor deze gerichte proeven; offline en native apparaten apart. CI vereist; geen release.

## CI #122 en WP7.8/10

CI #122 op 74ddc1ca0515753a1265ab868dc7b7ef4756b974: 74/74 Node, 6/6 browserproeven, pin/precache groen; WP7.5, 6, 7 en 9 technisch onderbouwd binnen huidige scope. WP7.4 mobiele toetsenbord-/tikvlakproef groen; licht/donker/tekstvergroting nog uitwerken. WP7.10: compact standaard ingeklapt overzicht van geldige bewaarde doneAt-datums van huidige aangevinkte bekende camo's, inclusief Prestige/Mastery; ontbrekende/ongeldige/onzekere datums apart, geen afgeleide historie. Geen schema- of mutatiegedragwijziging. Automatisch mee aangevinkt telt mee, uitvinken verdwijnt uit overzicht. Unitproeven en browserasserties toegevoegd. WP7.8: echte serviceworker en gesloten aparte HTTP-origin in Chromium en WebKit, synthetische lege kluis, bestaande cache-assets, camodetail (Warzone), loadout met notitie, offline registratie en wijziging, tweede herstart. WebKit alleen offline-indicator gesimuleerd vanwege eerdere native runnerfout; echte origin uit, ongecachete probe faalt. Geen fysieke acceptatie. Vergrendelde opdrachttekst niet meer door volledige rij-opacity verzwakt, status/slot blijft zichtbaar. Architectuur stale pin 1.3.0 gecorrigeerd. Geen catalogus-, Core-, schema- of syncwijziging. CI vereist.
