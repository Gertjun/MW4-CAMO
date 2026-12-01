# Eenmalige camo-audit — 29 november 2026

Broncommit app: `24c3da356d3852a7895988695b6015c980b9c216`. Tijdelijke audit-PR [#24](https://github.com/Gertjun/MW4-CAMO/pull/24), [run 46263287765](https://github.com/Gertjun/MW4-CAMO/actions/runs/46263287765), commit `d3c7a88`. Geen periodieke workflow op main.

## Resultaten

CSV [MW4 Camo Tracker](https://mw4camotracker.com/data/mw4-camo-requirements/) (CC BY 4.0): 700 velden; 215 voorlopige overeenkomsten, 14 mogelijke afwijkingen, 12 handmatige beoordelingen, 459 zonder bruikbare referentie.

[Squad Up HQ](https://squadup-hq.com/camos.html): 660 velden voor 33 lanceerwapens; 453 exacte overeenkomsten, 168 voorlopige overeenkomsten, 9 exacte verschillen, 4 kandidaatverschillen en 26 handmatige beoordelingen. Alle 264 Military-levels komen overeen met deze bron. Dit is geen onafhankelijke in-game bevestiging. Tekstvergelijking gebruikt heuristieken; groen betekent uitvoering, niet waarheid.

## Correcties 1.34.5

- PM-40 Anvil: Night Snow MP/DMZ 25 voltreffers; Recursive MP 2 kills zonder herladen, 5 keer; Urban Standard MP 40 kills in beweging. [CODMunity](https://codmunity.gg/camo-tracker/mw4) en Squad Up HQ.
- Thunderhead: level 59 (Squad Up HQ en [MW4 Camo Tracker](https://mw4camotracker.com/weapons/finn-lmg-camos)).

## Open / tegenstrijdig

- Kastov Samnim 23/24 en 3/4 kills, Yellow 68/71; Green Tiger 38/39; Mosin Fractal Snow 47 en Sticker Shock 69 slechts één expliciete bron voor beide gates; .50 GS levels 13/18, 25/34, 37/50. Niet automatisch overschrijven.
- Kitty Kaos MP, Sunburn DMZ, Spidersilk, Optical Reverb, Chained en overige bronconflicten in-game verifiëren. [NeuralBoost](https://neuralboost.gg/blog/guides/mw4/camos) meldt conflicten.
- Season 1, Warzone per wapen, overige mastery en volledige dekking blijven restpunten in W8. De 26 handmatige beoordelingen zijn deels vertaalverschillen.

## Warzone-extractie (29 november 2026)

[CODMunity](https://codmunity.gg/camo-tracker/wz-mw4), auditcommit `fb65630`, [run 46297903064](https://github.com/Gertjun/MW4-CAMO/actions/runs/46297903064): 210/210 huidige velden opgehaald; geen ontbrekende velden. 218 bronrecords inclusief extra wapens; JAK 12 en ZLR Talonhawk nog niet toegevoegd. Mar-9 is een spellingvariant van MAR-9. MetaRadar gaf HTTP 403. [MW4.GG](https://mw4.gg/camo-tracker/) bevestigt de algemene Gold-regel en gedeelde voortgang, niet alle individuele waarden. Vertaalde opdrachten opgenomen in 1.35.0; geen onafhankelijke volledige verificatie. Geen automatische productie-updates.

## Administratieve afsluiting W7 / vervolg W8

Eenmalige automatische audit afgerond met versie 1.35.0, merge `30d6baa40369d623549f274637dee0f0beae3dd5`, tests 46299255365 en Pages 46299255228 groen. Tijdelijke PR #24 is zonder merge gesloten; de oorspronkelijke auditcode is als historisch bronbestand bewaard (zie hieronder). Geen schema- of Core-wijziging. De resultaten zijn bronvergelijkingen, geen volledige in-game acceptatie.

### Controlelijst (W8)

- [ ] Kastov 762 Samnim: level 23/24 en MP 3/4 kills zonder te sterven; Yellow level 68/71.
- [ ] FiNN Green Tiger level 38/39; Mosin-Nagant Fractal Snow en Sticker Shock levels 47/69 bevestigen; .50 GS Frosted 13/18, Splatter Ops 25/34, Red Tiger 37/50.
- [ ] Hyeon Burst Kitty Kaos MP: volautomatisch/demper; Signal 50 Sunburn DMZ: one-shot/longshot; Mosin Fractal Snow DMZ: zonder herladen/sterven; Spidersilk, Optical Reverb en Chained; overige eerder gemelde conflicten in auditlogs.
- [ ] Season 1 Military-levels: Cronen Osprey en CSG-35; ontbrekende Special-levels (W3). JAK 12 en ZLR Talonhawk beschikbaarheid (W2).
- [ ] Warzone-challenges onafhankelijk bevestigen waar mogelijk; geen claim dat alle 210 inhoudelijk geverifieerd zijn. Gold en mastery-uitzonderingen bij twijfel in-game controleren.
- [x] iPhone (alle zes tests door gebruiker bevestigd): app bijwerken naar 1.35.0, bestaande voortgang controleren, M4 Gold en PM-40 Anvil Night Snow uitklappen; drie modi zichtbaar, één vinkje. Controleer offline heropenen en weergave op telefoon.

Geen extra apprelease voor deze administratieve afsluiting.

## Archief eenmalige auditcode (1 december 2026)

De oorspronkelijke Python-bron staat ongewijzigd in [archive/camo-audit-once-2026-11-29.py.txt](archive/camo-audit-once-2026-11-29.py.txt), afkomstig van commit `fb65630e44c98434a02e543b0a3671e19fea3e7d`, Git-blob `7deebda879238c2e4a3d52a987bad49d9c1f25b7`. Het bestand is bewust tekst, geen actieve tool of workflow. De oorspronkelijke tijdelijke CI-configuratie draaide Python 3 met Node 22 op Ubuntu, contents: read, uitsluitend voor de audit-PR. De workflow is niet overgenomen. Het programma gebruikte historische bronformaten en vaste aantallen (33/35 wapens); hergebruik vereist controle en aanpassing aan de actuele catalogus. Het mag niet automatisch de catalogus wijzigen. Geen nieuwe audit uitgevoerd.
