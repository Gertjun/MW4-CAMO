# Changelog

## 1.36.1 – releasekandidaat (niet gepubliceerd)

- **Gegevensverlies hersteld bij het wijzigen van je wachtwoord.** Wijzigde je je wachtwoord terwijl een vinkje of loadout nog werd opgeslagen, of nadat opslaan was mislukt, dan kon die laatste wijziging na een herstart weg zijn, vooral zonder internet. De app bewaart nu altijd de nieuwste gegevens.
- Vergrendel je de app of zet je een back-up terug terwijl het wachtwoord wordt gewijzigd, dan stopt die wijziging met een melding.
- PWA-Core [v1.6.1](https://github.com/Gertjun/PWA-Core/releases/tag/v1.6.1), een onderhoudsuitgave met alleen deze reparatie. Schema 4, catalogus, opslag en synchronisatie-instellingen ongewijzigd.
- Regressietest toegevoegd; de upgradeproef leest de versienummers nu uit beide versies.

## 1.36.0 – 2026-12-03

- Core 1.6.0; schema 4 en catalogus behouden. Uitgestelde detailopbouw, app-payloadvalidator, thema/privacy/grafiek- en syncdetails. D1 prestatiebeoordeling geaccepteerd.
- [CI #131](https://github.com/Gertjun/MW4-CAMO/actions/runs/47181490832) op 381505901358665952200998a28b41511cf9dc40: 82 Node, 12 functioneel, 2 vergelijkend, echte upgrade en offline gegevensbehoud groen. Geen fysieke acceptatie of publicatie.
- Updatebanner in normale documentflow, vergrendelknop bereikbaar op kleine schermen; vastgepinde testafhankelijkheden. Technisch gevalideerde broncommit `57647ce2a91661ab151287f046714a3e7fc3a9db`: [CI #134](https://github.com/Gertjun/MW4-CAMO/actions/runs/47203065992) groen (82/82 Node, 14/14 functionele browserproeven zonder retry en 2/2 vergelijkende proeven, echte upgrade/offline heropening, pin/precache). [Portfolio-compatibiliteit #3](https://github.com/Gertjun/PWA-Core/actions/runs/47211374216) geslaagd op dezelfde broncommit. Geen fysieke acceptatie of publicatie.

## 1.35.0 – 2026-11-29

- Warzone-alternatieven toegevoegd voor alle 105 Special- en 105 Completionist-camo’s van 35 wapens, op basis van [CODMunity](https://codmunity.gg/camo-tracker/wz-mw4).
- Zelfde camo-ID’s en voortgang; Warzone zichtbaar in detailregels en tabeltooltip. Compacte overzichten houden MP als eerste opdracht.
- Dekkingsregressietest toegevoegd. W7 (eenmalige automatische audit) afgerond; onafhankelijke verificatie, bronconflicten en fysieke acceptatie blijven W8.

## 1.34.5 – 2026-11-29

- PM-40 Anvil: Night Snow (MP/DMZ), Recursive (MP), Urban Standard (MP) gecorrigeerd volgens [CODMunity](https://codmunity.gg/camo-tracker/mw4) en [Squad Up HQ](https://squadup-hq.com/camos.html).
- FiNN LMG Thunderhead: level 59 volgens Squad Up HQ en [MW4 Camo Tracker](https://mw4camotracker.com/weapons/finn-lmg-camos).
- Regressietest en eenmalig auditrapport toegevoegd; W7 blijft open. Geen wijzigingen aan record-ID’s.

## 1.34.4 – 2026-11-29

- Mastery-camo’s vereisen eerdere Mastery-camo’s binnen dezelfde spelmodus; bestaande vinkjes blijven behouden.
- Pyroclast Terminus: maximaal wapenlevel binnen Weapon Prestige 1. Bron: [Activision](https://www.callofduty.com/en/blog/2026/10/call-of-duty-modern-warfare-4-ready-for-launch-progression-prestige).
- Regressietest voor onafhankelijke Mastery-reeksen toegevoegd. W7 blijft open.

## 1.34.3 – 2026-11-29

- Spidersilk (KG-7 Vulcan, DMZ): 75 headshots; Jungle Shadow (VEL 46, MP): 50 ADS-kills ([CODMunity](https://codmunity.gg/camo-tracker/mw4)).
- Gold voor alle vier launchers in DMZ: 50 kills in één potje in plaats van 100 ([UPBLAZED](https://upblazed.com/guides/how-to-get-launcher-camos-mw4), [TimeSaver](https://timesaver.gg/blog/mw4-launcher-camos-challenges)).
- Regressietest toegevoegd. Bestaande ID's en gebruikersgegevens behouden; W7 blijft open.

## 1.34.2 – 2026-11-29

- Zes MP-opdrachten gecorrigeerd voor Mojave .357, RPG-8 en JOKR ([NeuralBoost](https://neuralboost.gg/blog/guides/mw4/camos), [CODMunity](https://codmunity.gg/camo-tracker/mw4)).
- Type 73: Outcrop en Foxtrail op bestaande slots ([COD Central](https://codcentral.net/blog/mw4-dmz-camo-challenges/type-73/), [COD Loadout](https://codloadout.gitlab.io/mw4/camos/)).
- Fractal Snow en Urban Smoke: DMZ-opdrachten gecorrigeerd ([Dexerto](https://www.dexerto.com/wikis/modern-warfare-4/camo-tracker/), [COD Central](https://codcentral.net/blog/mw4-dmz-camo-challenges/)).
- Bestaande record-ID's behouden. Spidersilk en Optical Reverb niet gewijzigd wegens bronconflicten. W7 blijft open.

## 1.34.1 – 2026-11-29

- Snakeskin en Space Time (SANG 9mm) gecorrigeerd volgens [Activision](https://www.callofduty.com/en/blog/2026/10/call-of-duty-modern-warfare-4-ready-for-launch-progression-prestige).
- Rezi 12 Platinum: 50 hipfire-kills in MP, bevestigd door [CODMunity](https://codmunity.gg/weapon/mw4/rezi-12) en [BossLobbies](https://bosslobbies.com/guides/modern-warfare-4/weapons/rezi-12/).
- Camo-ID's en DMZ-opdrachten behouden; regressietest toegevoegd. Verdere audit blijft open (W7).

## 1.34.0 – 2026-11-25

- PWA-Core v1.4.0: QR-koppeling en tekstcode zonder PIN of kluiswachtwoord. Deel deze volledige toegang uitsluitend met je eigen apparaat (Core D25). Legacy v2 blijft ondersteund.
- App-eigen QR-adapter, schermen en dubbele QR-generator vervangen door de gedeelde Core-interface.
- Bestaande kluis, voortgang, opslagprefix, datapad en passkeys behouden; release-pin en precache bijgewerkt.

## 1.33.1 – 2026-11-18 (historische bronregistratie)

- Core 1.3.0 / PAIR-2 geïntegreerd in [PR #10](https://github.com/Gertjun/MW4-CAMO/pull/10), mergecommit 0f73b8f4e08865f69c1543fa9918f690661d6118; config/worker 1.33.1 en Core-manifest 1.3.0 op fd47638355d975d85dfc376b07810b4b0e4b2a63.
- [PR #11](https://github.com/Gertjun/MW4-CAMO/pull/11) op 19 november (c728165f380bb527bc49d0038bc70d14589e1f75) scheidde QR-code en PIN; toen geen appversieverhoging. Latere 1.34.0/Core 1.4.0 verving het koppelprotocol, versie 1.35.0 heeft aantoonbaar verhoogde config en worker. Geen aparte historische release of fysieke QR-acceptatie voor PR #11 claimen.

## 1.33.0 – 2026-11-18

**Toegevoegd**
- De drie Warzone-mastery-camo's staan nu bij de mastery-camo's, naast Multiplayer en DMZ: Parallax, Damascus Reforged en Empyros, elk met de opdracht erbij. Ze komen vrij na Harmonic Break op 33 wapens, net als de andere mastery-camo's. Afbeeldingen volgen zodra die beschikbaar zijn.

**Behouden**
- Je bestaande voortgang en de gegevensstructuur blijven ongewijzigd; er komen alleen drie nieuwe vinkjes bij.

## 1.32.0 – 2026-11-17

**Toegevoegd**
- Nieuw apparaat koppelen door op de laptop een QR-code te tonen en die met de iPhone-camera te scannen.
- De QR-link opent het bestaande-koppelscherm en vult de versleutelde overdracht automatisch in; de pincode blijft apart.
- De overdracht gebruikt PWA-Core v1.2.1 met app-context, AES-256-GCM, korte geldigheid en lokale replaybescherming.
- Het wachtwoord van de kluis wordt op het nieuwe apparaat ingevoerd; de kluis zelf wordt veilig vanaf de ingestelde private GitHub-repository opgehaald.

**Behouden**
- Bestaande kluizen, gegevensstructuur, opslagprefix, passkeys en synchronisatieformaat blijven ongewijzigd.

## 1.31.6 – 2026-11-17

**Gewijzigd**
- De gedeelde kern is bijgewerkt naar de officiële, onveranderlijk gepinde PWA-Core v1.2.1-release.
- De compatibele kluis-, synchronisatie- en passkey-facades blijven de bestaande app-aanroepen ondersteunen.
- Nieuwe WebAuthn user.id-waarden zijn compact en app-/functiegebonden en blijven binnen de limiet van 64 bytes.

**Toegevoegd**
- De Core-modules voor apparaatkoppeling en sessievergrendeling, plus de bijbehorende factory-modules, zijn opgenomen in de offline-cache.
- De automatische tests controleren nu ook de 64-byte-limiet van nieuwe WebAuthn user.id-waarden.

Bestaande kluizen, opslagprefix, gegevensstructuur en synchronisatiepad blijven behouden.

## 1.31.5 – 2026-11-12

**Gewijzigd**
- De gedeelde kern is vervangen door de onveranderlijk gepinde PWA-Core v1.0.0-release; de app-specifieke gegevensstructuur en het schema blijven ongewijzigd.
- De synchronisatie registreert nu apparaten en verwijderbevestigingen via de versleutelde `__pwaSync`-administratie.

**Toegevoegd**
- Apparaatbeheer in Instellingen → Synchronisatie en regressietests voor legacy-kluizen, verwijderingen en back-upherstel.
- CI-controles voor de Core-release-pin en service-worker-precache.

## 1.31.4 – 2026-11-12

**Verbeterd**
- De kluistests controleren nu ook wachtwoord wijzigen, een verkeerd huidig wachtwoord, back-upherstel, een verkeerd back-upwachtwoord en herstel van een back-up uit een andere kluis.
- De tests controleren dat gegevens en datasleutels behouden of correct vervangen worden en dat herstel synchronisatie markeert om de back-up naar GitHub terug te zetten.


## 1.31.3 – 2026-11-12

**Verbeterd**
- De vrijspeelregels voor Platinum, Harmonic Break, Divergence en mastery-camo's hebben nu uitgebreide regressietests. Ook de vaste aantallen bij lancering, seizoenswapens en de volgorde van eerdere camo's worden gecontroleerd.
- De vrijspeelregels zijn als zuivere functies beschikbaar gemaakt voor automatische tests; het gedrag in de app is niet veranderd.


## 1.31.2 – 2026-11-12

**Verbeterd**
- Verwijdermarkeringen worden niet meer automatisch na 180 dagen verwijderd. Zo kan een apparaat dat lang offline was geen oude loadout of ander verwijderd record terugzetten bij synchronisatie. De opslag kan hierdoor langzaam groeien; een veilige opruimfunctie vraagt eerst bevestiging van alle gekoppelde apparaten.
- Automatische tests controleren nu de kluis, versleuteling, synchronisatie, record-samenvoeging, migraties, versies en bestanden in de offline-cache.

## 1.31.1 – 2026-11-11

**Verbeterd**
- De zijbalk op de laptop is iets breder, zodat de appnaam beter past (gelijk aan je andere apps).

## 1.31.0 – 2026-11-11

Dezelfde indeling als je andere apps.

**Gewijzigd**
- **Navigatie**: tabbalk onderin op de iPhone, tabbladen onder de kopbalk op de iPad rechtop, inklapbare zijbalk op de laptop en de iPad liggend. Dat werkt nu in al je apps hetzelfde.
- **Instellingen** is het laatste scherm in de navigatie (het tandwiel is weg), met hetzelfde overzicht als in je andere apps.
- **Kopbalk**: app-icoon, naam en versie linksboven; synchroniseren en vergrendelen rechtsboven, ook op de laptop.

**Toegevoegd**
- **Ander apparaat koppelen** met een koppelcode en pincode (Instellingen → Synchronisatie), zodat je repo en token niet hoeft over te typen.

Je gegevens en je Face ID-instelling veranderen niet.

## 1.30.1 – 2026-11-10

**Gewijzigd**
- De gedeelde kern (kluis, sync, Face ID, instellingen) is weer gelijk aan de template (1.3.0) en aan Games Backlog en Energieverbruik. Voor jou verandert er niets zichtbaars.

## 1.30.0

**Toegevoegd** (Face ID / passkey)
- Je kunt nu een **bestaande passkey** opnieuw gebruiken. Na het verwijderen en opnieuw installeren van de app (bijvoorbeeld voor een nieuw icoon) hoef je dus geen nieuwe passkey meer aan te maken. Kies bij "Sneller ontgrendelen?" of in Instellingen > Beveiliging voor **Bestaande gebruiken** en selecteer "MW4 Camo Tracker – ontgrendelen".
- Kies je per ongeluk de passkey van een andere app, dan krijg je daar een melding van.

Je huidige Face ID-instelling blijft werken. Je gegevens veranderen niet.

## 1.29.2

**Opgelost** (iPhone)
- De tabbalk onderin (Overzicht, Camo's, Loadouts) kon midden op het scherm blijven hangen, met de inhoud er nog onder. Dat gebeurde vooral als je een camo afvinkte terwijl de pagina nog nascrollde. De balk wordt nu één keer neergezet en blijft staan; alleen de knoppen erin worden bijgewerkt.

Je gegevens veranderen niet.

## 1.29.1

**Gewijzigd**
- De voortgangsbalkjes zijn iets gedempter goud in plaats van het felle logogeel, zowel in licht als donker. Knoppen, het actieve tabblad en andere accenten houden het logogeel.

Je gegevens veranderen niet.

## 1.29.0

**Gewijzigd** (Camo's-scherm)
- De knoppen Grid en Lijst bovenaan zijn vervangen door een keuzemenu **Weergave**. Het staat nu op dezelfde hoogte als Groeperen en Sorteren, zodat de bovenkant van het scherm rustiger is.
- Op de telefoon staan de drie menu's naast elkaar met het label erboven; op de laptop staat het label ernaast, alle drie op één regel.

Je gegevens veranderen niet.

## 1.28.2

**Opgelost** (iPad liggend)
- De zijbalk heeft op de iPad nu dezelfde kleur als de achtergrond. Daardoor loopt hij naadloos door tot onder de statusbalk, in plaats van pas onder de vervaagde band van iPadOS te beginnen. Het lijntje rechts blijft de scheiding met de inhoud.

Op de iPhone en de laptop verandert er niets. Je gegevens veranderen niet.

## 1.28.1

**Opgelost** (iPad)
- In de app op het beginscherm van de iPad schoof de bovenkant (de kopbalk, en liggend de bovenkant van de zijbalk) onder de statusbalk met de klok en de batterij. Op een iPad krijgt de app nu bovenin altijd minstens 24px ruimte.

**Opgelost** (laptop en iPad liggend)
- In de lijstweergave plakte de kop met camonamen tijdens het scrollen een stuk onder de bovenrand, waardoor er wapenrijen boven de kop doorschoven. Hij plakt nu netjes bovenaan.

Op de iPhone verandert er niets. Je gegevens veranderen niet.

## 1.28.0

**Toegevoegd**
- Je kiest nu zelf na hoeveel tijd de app automatisch vergrendelt: in **Instellingen → Beveiliging → Automatisch vergrendelen**. Keuze uit 1, 2, 5, 10, 15 of 30 minuten, 1 uur of nooit. De standaard blijft 5 minuten.
- De keuze geldt per apparaat (telefoon en laptop kunnen verschillen) en wordt versleuteld op dat apparaat bewaard.

Je gegevens veranderen niet.

## 1.27.1

**Opgelost** (laptop)
- De bovenkant van de zijbalk is netter uitgelijnd. Logo, "Camo Tracker" en de sync-status beginnen nu op dezelfde lijn als de iconen van de knoppen eronder, en het versienummer staat recht onder het pijltje.
- De sync-status is even breed als de knoppen eronder; het bolletje staat op de plek van een icoon en de tekst op de plek van de knopnamen.

Op de telefoon verandert er niets. Je gegevens veranderen niet.

## 1.27.0

**Gewijzigd** (laptop)
- De knoppen rechtsboven staan nu in de zijbalk links. De balk bovenin is op de laptop verdwenen.
  - De **sync-status** staat onder Camo Tracker en het versienummer. Klik erop om nu te synchroniseren (of om sync in te stellen als dat nog niet is gebeurd).
  - **Instellingen** is een eigen knop, net als Overzicht, Camo's en Loadouts.
  - **Vergrendelen** staat onderaan de zijbalk.
- **Instellingen** is op de laptop een eigen scherm in plaats van een pop-up: links de onderdelen met een korte uitleg, rechts het gekozen onderdeel. Bij openen staat Synchronisatie klaar.

Op de telefoon verandert er niets. Je gegevens veranderen niet.

## 1.26.1

**Opgeruimd**
- Overgebleven bestanden uit de template verwijderd die de app niet gebruikt: het setup-script, de startdocumenten voor een nieuw project en het bronbestand van het app-icoon.
- De README beschrijft nu deze app in plaats van de template.

Er verandert niets aan hoe de app werkt. Je gegevens veranderen niet.

## 1.26.0

**Toegevoegd** (Season 1)
- Twee nieuwe wapens: de **Cronen Osprey** (assault rifle) en de **CSG-35** (SMG), met afbeelding, militaire camo's (met wapenlevels), speciale camo's (In the Weeds, Dark Ichor en Chained; Polyhedron, Rind en Black Grip) en Gold, Platinum en Harmonic Break.
- Bij een loadout staat voor deze wapens de Apex-attachment in de lijst (Cronen Helix MK 2 en CSG Crossfire). De andere onderdelen komen voorlopig van verwante wapens.

**Gewijzigd**
- De vrijspeelregels tellen nu zoals in het spel, met de aantallen van de lancering. Nieuwe wapens tellen mee, maar verhogen het aantal niet:
  - **Platinum**: Gold op 8 assault rifles, 5 SMG's, 2 shotguns, 3 LMG's, 3 marksman rifles, 3 sniper rifles, 4 pistolen, 4 launchers of 1 melee-wapen. Je hoeft dus niet meer álle wapens van de klasse Gold te hebben.
  - **Harmonic Break**: Platinum op 33 wapens (welke maakt niet uit).
  - **Divergence en de mastery-camo's**: Harmonic Break op 33 wapens.
- De pop-up zegt nu hoeveel je er nodig hebt, hoeveel je er al hebt en welke wapens nog ontbreken.
- **Wat houdt je tegen** toont hoeveel wapens je nog nodig hebt.

**Nog niet compleet**
- De zes nieuwe speciale camo's hebben nog geen afbeelding (leeg vakje), en het level waarop ze vrijkomen is nog onbekend.
- Bij Chained (Cronen Osprey) is de DMZ-opdracht nog onbekend.
- De JAK 12 (shotgun) en ZLR Talonhawk (melee) komen later in het seizoen via events en worden dan toegevoegd.

**Bron**
- codmunity.gg (camo's), mw4.gg (afbeeldingen en Apex), november 2026.

Je gegevens veranderen niet.

## 1.25.3

**Opgelost**
- De MP-opdracht van **Sticker Shock** op de **Mosin-Nagant** klopte niet: dat is **100 kills met Focus**.

Je gegevens veranderen niet.

## 1.25.2

**Opgelost**
- De MP-opdracht van **Fractal Snow** op de **Mosin-Nagant** klopte niet: dat is **2 kills zonder herladen, 10 keer**.

Je gegevens veranderen niet.

## 1.25.1

**Opgelost**
- De Platinum-opdracht van de **Warlord** in MP klopte niet: dat is **50 hipfire-kills** (niet 125 zoals bij de andere shotguns).

Je gegevens veranderen niet.

## 1.25.0

**Toegevoegd**
- **Per klasse** in het Overzicht toont nu ook hoeveel **militaire** en **speciale** camo's je in die klasse hebt vrijgespeeld (bijvoorbeeld "Militair 8/64"), in dezelfde kleuren als bovenaan. Let op: dit telt camo's, terwijl Gold, Platinum en Harmonic het aantal wapens tellen.

Je gegevens veranderen niet.

## 1.24.0

**Toegevoegd**
- Telefoon: onderaan het **Overzicht** staat de knop **↕ Volgorde aanpassen**. Daarmee zet je de blokken (Camo's vrijgespeeld, Vastgepind, Bijna klaar, Wat houdt je tegen, Per klasse en Mastery-camo's) in de volgorde die jij wilt, met de pijltjes ▲ ▼. Met **Standaardvolgorde** ga je terug naar de oorspronkelijke volgorde.
- De volgorde wordt in je kluis bewaard en synchroniseert mee naar je andere apparaten.
- Op tablet en laptop blijft de vaste indeling in kolommen.

**Gegevens**
- Je kluis krijgt er één onderdeel bij: de volgorde van het Overzicht (schema 4). Je bestaande voortgang, pins en loadouts blijven ongewijzigd. Een apparaat met een oudere versie vraagt na de sync om eerst bij te werken.

## 1.23.0

**Gewijzigd**
- Laptop: het **Overzicht** is rustiger ingedeeld. Het blok **Mastery-camo's** staat nu direct onder **Camo's vrijgespeeld**. Daaronder staan drie kolommen: **Per klasse**, **Bijna klaar**, en **Wat houdt je tegen** met daaronder **📌 Vastgepind**. Die laatste lijst groeit gewoon mee naar beneden als je meer wapens vastpint.
- Op een smaller scherm (tablet) staan Per klasse en Bijna klaar naast elkaar, met Wat houdt je tegen en Vastgepind daaronder naast elkaar.
- Op de telefoon blijft alles zoals het was.

Je gegevens veranderen niet.

## 1.22.1

**Gewijzigd**
- Laptop: de knop om de zijbalk in en uit te klappen staat nu bovenin, rechts naast het logo (net als in Crypto Portfolio). Ingeklapt staat hij direct onder het app-icoon.

Je gegevens veranderen niet.

## 1.22.0

**Toegevoegd**
- Het **Overzicht** heeft vier nieuwe blokken:
  - **📌 Vastgepind**: je vastgepinde wapens met hun voortgang en de volgende camo. Staat die camo nog op slot, dan zie je waarop hij wacht.
  - **Bijna klaar**: de wapens waar je mee bezig bent en die het dichtst bij hun volgende Gold, Platinum of Harmonic Break zitten.
  - **Wat houdt je tegen**: welke wapens nog Gold missen voor Platinum in een klasse, welke nog Platinum missen voor Harmonic Break, en welke nog Harmonic Break missen voor Divergence en de mastery-camo's.
  - **Per klasse**: voortgang per klasse, met hoeveel wapens Gold, Platinum en Harmonic Break hebben.
- Tik op een wapen in deze blokken en het Camo's-scherm opent met dat wapen opengeklapt. Tik op een klasse en het Camo's-scherm opent gefilterd op die klasse.

Je gegevens veranderen niet.

## 1.21.0

**Gewijzigd**
- Zijbalk op de laptop: het logo is groter en vult nu de hele breedte. "Camo Tracker" en het versienummer staan op één regel.

**Toegevoegd**
- De zijbalk is in te klappen met de pijlknop onderin. Ingeklapt zie je alleen de iconen en krijgt de inhoud meer ruimte. Met dezelfde knop klap je hem weer uit. Je keuze geldt zolang de app open is.

Je gegevens veranderen niet.

## 1.20.0

**Gewijzigd**
- Op de laptop (en een brede tablet) staan de knoppen **Overzicht**, **Camo's** en **Loadouts** nu als zijbalk links, net als in Crypto Portfolio. Bovenin de zijbalk staan het logo en het versienummer; boven de inhoud staat de naam van het scherm.
- Op de telefoon blijft de tabbalk onderin zoals hij was.

Je gegevens veranderen niet.

## 1.19.0

**Gewijzigd**
- Onderin het scherm staat nu een tabbalk met drie knoppen: **Overzicht**, **Camo's** en **Loadouts**, net als in je andere apps. De knoppen bovenaan zijn weg.
- **Overzicht** is het nieuwe startscherm, met je totale voortgang (de tegels Militair t/m Prestige) en de mastery-camo's.
- Het **Camo's**-scherm begint nu direct met de filters en de wapens; de samenvatting staat daar niet meer tussen.
- Tik je nog een keer op de knop van het scherm waar je al bent, dan spring je terug naar boven.

Je gegevens veranderen niet.

## 1.18.1

**Gewijzigd**
- Het overzicht bovenaan toont nu ook je voortgang voor **Militair** en **Speciaal** over alle wapens.
- De Mastery-tegel is uit dat overzicht gehaald, omdat de mastery-camo's al een eigen blok eronder hebben.

Je gegevens veranderen niet.

## 1.18.0

**Gewijzigd**
- De bovenkant van het camo-scherm is compacter, zodat je eerder bij de wapens bent. De tegels Gold t/m Mastery tonen aantal en percentage op één regel. Op de telefoon staan Groeperen en Sorteren naast elkaar.
- Lijst-weergave: de kolomkop (met de camonamen) blijft bovenaan staan als je naar beneden scrolt, zodat je altijd ziet welke kolom welke camo is. De kop schuift zijwaarts mee met de tabel.
- Lijst-weergave op de telefoon: de wapenkolom en de kop zijn wat smaller en lager, zodat er meer camo's in beeld passen. Een schaduw aan de rechterkant laat zien dat je verder kunt vegen.
- Lichte camo's (zoals Platinum) hebben een randje, zodat ze niet meer op een leeg vakje lijken.
- Vergrendelde camo's in de lijst (nog niet vrij) hebben een gestippelde rand en een groter slotje, zodat je ze makkelijker onderscheidt van camo's die je nog moet halen.

Je gegevens veranderen niet.

## 1.17.1

**Gewijzigd**
- Lijst-weergave op laptop en tablet: de camo-plaatjes, vakjes en tekst worden groter naarmate het scherm breder is, zodat de tabel de ruimte vult in plaats van een lege strook rechts over te laten. Op de telefoon blijft alles zoals het was.

## 1.17.0

**Toegevoegd**
- Op het camo-scherm kies je nu tussen **Grid** en **Lijst**. Grid is de bekende weergave met wapenkaarten.
- In de Lijst-weergave staan alle wapens onder elkaar (met dezelfde filters, groepering, sortering en vastgepinde wapens) en staan per wapen alle camo's naast elkaar: militair, speciaal, Gold/Platinum/Harmonic Break en prestige. Tik op een camo om hem aan of uit te vinken; dezelfde regels en pop-ups gelden als in Grid.
- De tabel scrolt zijwaarts; de wapennaam blijft links staan. Afgevinkte camo's zijn in kleur met een groen vinkje, de rest is grijs, vergrendelde camo's hebben een slotje.

Je keuze geldt zolang de app open is; bij opnieuw openen start hij in Grid. Je gegevens veranderen niet.

## 1.16.2

**Opgelost** (gecontroleerd in het spel)
- Type 73: de tweede en derde camo heten Mineral en Tiger Swipe (was Outcrop en Foxtrail).
- Platinum bij shotguns: 125 hipfire-kills in MP (was 50).
- Pyroclast Terminus: bereik het maximale level van het wapen; dat verschilt per wapen.
- Pyroclast Scatter: Master Level 150 (was 160).
- Patriot XMR: Scorch is kills met een demper, Disperse is longshot-kills (waren omgewisseld).
- SANG 9mm: Snakeskin is 50 kills met akimbo en Space Time is 3 kills zonder te sterven, 5 keer (MP-opdrachten waren omgewisseld).
- PM-40 Anvil, Night Snow: 10 kills met een voltreffer in DMZ (was 25).
- KG-7 Vulcan, Spidersilk: 75 kills met Focus in DMZ (was 75 headshots).

Je afgevinkte voortgang blijft gewoon staan.

## 1.16.1

**Toegevoegd**
- De MP-opdrachten van het mes zijn nu bekend: Raster Lite (25 kills tijdens het springen), Stockpile (25 kills met de Heavy Melee Finisher) en Deathbed (2 kills binnen 5 seconden, 25 keer).

**Bron**
- playerauctions.com (november 2026).

## 1.16.0

**Toegevoegd**
- Bij alle wapens staat nu op welk wapenlevel elke militaire camo (Shed t/m Mausoleum) vrijkomt. Voorheen wist de app dat alleen bij een paar wapens.
- Ontbrekende opdrachten aangevuld: Iron (PPSh-41), Outcrop en Foxtrail (Type 73), Mineral en Tiger Swipe (APOC-338) en Wallpaper (Mojave .357).
- Platinum en Harmonic Break hebben nu een volledige opdracht voor Assault rifles en Launchers (met aantal) en voor Melee.
- Bij het mes (Raster Lite, Stockpile, Deathbed) is de DMZ-opdracht bekend. De MP-opdracht is nog onbekend.

**Gewijzigd**
- Is alleen de DMZ-opdracht bekend, dan toont de wapenkaart die ("Opdracht (DMZ): …") in plaats van "nog onbekend". In het opengeklapte wapen staat dan "MP: nog onbekend" met de DMZ-opdracht eronder.

**Bron**
- gamerant.com (oktober 2026). Alleen ontbrekende gegevens zijn aangevuld; bestaande opdrachten zijn niet gewijzigd.

## 1.15.0

**Toegevoegd**
- Face ID start nu vanzelf als je de app opent of terugkomt nadat hij automatisch is vergrendeld. Je hoeft niet meer eerst op "Ontgrendel met Face ID / passkey" te tikken.
- Annuleer je Face ID, of werkt het niet (bijvoorbeeld op iOS ouder dan 17.4), dan zie je gewoon de knop en het wachtwoordveld, zonder foutmelding.
- Na zelf vergrendelen (het slotje) of na een tijd niets doen in de app start Face ID niet vanzelf, zodat de app niet meteen weer opengaat.

**Template (core/)**
- Nieuwe instelling `autoBiometricUnlock` in `js/config.js`. Generiek gemaakt, zodat je dit ook in de template en je andere apps kunt overnemen.

## 1.14.0

**Toegevoegd**
- Bij een loadout kies je attachments nu uit een keuzelijst per wapen, net als bij het wapen zelf. De lijst is ingedeeld per slot (Optic, Muzzle, Barrel, Underbarrel, Laser, Magazine, Ammunition, Rear Grip, Stock en bij sommige wapens Bolt, Comb, Guard, Cylinder of Trigger Action, plus Apex).
- Bovenaan elk slot staan de onderdelen van dat wapen. Bij optics, muzzles, lasers, underbarrels en magazijnen volgen daaronder ook die van verwante wapens ("andere wapens"). Of die echt op dit wapen passen is niet zeker; een volledige officiële lijst per wapen is niet openbaar.
- Per slot kun je er maar één kiezen: heb je al een optic gekozen, dan zijn de andere optics in de overige lijsten grijs.
- Staat een onderdeel er niet bij, kies dan "Anders… (zelf typen)".
- Op de loadout-kaart staat nu het slot vóór elke attachment, bijvoorbeeld "Optic: Corio Bisect".

**Gewijzigd**
- Kies je een ander wapen in het formulier, dan blijven alleen de attachments staan die ook bij het nieuwe wapen horen (en wat je zelf hebt getypt).
- Bestaande loadouts blijven gewoon werken. Een attachment die je eerder zelf had getypt en die niet in de lijst staat, verschijnt als "Anders…" met je eigen tekst.
- Launchers en het mes hebben geen attachments in het spel; daar staat alleen "Anders…".

**Bron**
- warzoneloadout.games (november 2026). Voor de Cronen Squall is de lijst kleiner, omdat daar geen aparte wapenpagina van is.

## 1.13.1

**Gewijzigd**
- Op de wapenkaarten staat het wapentype (Assault, Marksman, …) niet meer vóór "Volgende: …" als de lijst per klasse is gegroepeerd. Het type staat dan al in de kop van de groep, en zo is er meer ruimte voor de naam van de volgende camo.
- Groepeer je op Voortgang of Geen, dan blijft het type wel zichtbaar, omdat je het anders nergens meer ziet.

## 1.13.0

**Gewijzigd**
- Het kleurenschema volgt nu het MW4-logo: geel als accentkleur (knoppen, actieve filters, voortgangsbalken, vinkjes) en de bijna-zwarte en witte tinten van het logo voor achtergrond en tekst.
- In dark mode is de achtergrond hetzelfde donker als het app-icoon.
- In light mode zijn links en focusranden donker goud in plaats van fel geel, zodat ze leesbaar blijven op een witte achtergrond.

## 1.12.0

**Toegevoegd**
- Op elke wapenkaart staat nu een klein plaatje van de eerstvolgende camo vóór "Volgende: …". Zo zie je in één oogopslag welke camo je als volgende vrijspeelt, zonder het wapen open te klappen.
- Hetzelfde plaatje staat bij "Volgende" op de kaart met mastery-camo's.

## 1.11.0

**Gewijzigd**
- Nieuw app-icoon, gebaseerd op het Modern Warfare 4-logo: de letters M en W (onder elkaar, net als in het logo) met de gele "4" erdoorheen, op een donkere achtergrond. De letters zijn rechtstreeks uit het logo overgenomen.
- Het nieuwe icoon staat ook op het start- en vergrendelscherm en als favicon in de browser.
- Let op: iPhone onthoudt het icoon van een app op het beginscherm. Het nieuwe icoon zie je pas als je de app verwijdert en opnieuw toevoegt via Safari (Deel → Zet op beginscherm). Verwijderen wist de kluis op die iPhone. Zorg dus eerst dat alles gesynchroniseerd is, en koppel daarna opnieuw via "Bestaande koppelen" (met je GitHub-token en wachtwoord).

## 1.10.0

**Gewijzigd**
- De titel bovenin de app toont nu het officiële logo van Call of Duty Modern Warfare 4, met "Camo Tracker" ernaast.
- Het logo past zich aan het thema aan: witte letters in dark mode, donkere letters in light mode (de gele "4" blijft geel). De zachte schaduw uit het originele logo is weggehaald, zodat het scherp blijft op beide achtergronden.

## 1.9.0

**Gewijzigd**
- Het instellingenscherm is overzichtelijker. Op de telefoon vult het nu het hele scherm, en je ziet eerst een kort overzicht: Synchronisatie, Beveiliging, Back-up en Over deze app, elk met de huidige stand erbij (bijvoorbeeld "Gesynchroniseerd 2 min geleden" of "Face ID / passkey aan").
- Tik op een onderdeel om het te openen; met "‹ Terug" ga je terug naar het overzicht.
- Formulieren die je zelden nodig hebt (GitHub-verbinding, wachtwoord wijzigen, back-up terugzetten) zijn ingeklapt tot je erop tikt. Is de synchronisatie nog niet ingesteld, dan staat het GitHub-formulier meteen open.
- "Dit apparaat wissen" staat als aparte rode regel onderaan het overzicht.
- Dit is een wijziging in de template-kern (index.html, core/shell.js, base.css) en kan zo naar de PWA-template.

## 1.8.0

**Toegevoegd**
- Overal waar voortgang staat, zie je nu ook een percentage: bij het totaal (bijvoorbeeld 48 / 462 · 10%), de zes tegels (Gold, Platinum, Harmonic, Divergence, Prestige, Mastery), elk wapen, Prestige op de wapenkaart, de camo-groepen in een opengeklapt wapen, de mastery-kaart en de totalen per klasse en bij Vastgepind.
- Het percentage wordt naar beneden afgerond, zodat je pas 100% ziet als echt alles klaar is.

## 1.7.1

**Opgelost**
- Op brede schermen (laptop) zijn alle wapenkaarten nu even hoog. Er is altijd ruimte voor twee regels opdracht; een langere opdracht wordt afgekort met "…" en staat volledig in het opengeklapte wapen. De regel "Volgende: …" blijft op één regel.

## 1.7.0

**Toegevoegd**
- **Prestige-camo's** bij elk wapen: Pyroclast, Pyroclast Terminus, Pyroclast Scatter en Pyroclast Cascade, met de opdracht erbij. Ze staan onderaan de wapenkaart onder "Prestige".
- **Mastery-camo's**: een eigen kaart onder het totaaloverzicht met de 6 camo's die vrijkomen na Harmonic Break op alle 33 wapens (Multiplayer: Mercurial Drift, Polyatomic Reforged, Orion Reforged; DMZ: Chiral, Ripple Tide, Helio).
- **Wapens vastpinnen**: open een wapen en tik op "Vastpinnen bovenaan". Vastgepinde wapens staan bovenaan in een eigen groep, op al je apparaten.
- **Groeperen op voortgang**: naast groeperen op klasse kun je nu groeperen op Bezig, Niet begonnen en Klaar, of helemaal niet groeperen. Sorteren staat los daarvan.
- Het totaaloverzicht telt ook prestige- en mastery-camo's, en Divergence telt nu per wapen (0/33 of 33/33, want hij komt op alle wapens tegelijk vrij).
- Afbeeldingen bij Divergence en alle nieuwe camo's (bron: mw4.gg).

**Gewijzigd**
- Aanvinken werkt nu zoals op codmunity.gg: vink je een camo aan, dan worden de eerdere camo's van hetzelfde wapen ook aangevinkt (bijvoorbeeld Gold vinkt alle militaire en speciale camo's mee aan). Uitvinken haalt alleen die ene camo weg. Wat van andere wapens afhangt (Platinum, Harmonic Break, de mastery-camo's) wordt niet automatisch aangevinkt; dan zie je nog steeds een pop-up met wat er mist.
- Het datamodel is uitgebreid (schema 3) voor de vastgepinde wapens. Je bestaande voortgang en loadouts blijven gewoon staan. Een apparaat met een oudere versie vraagt eerst om bij te werken.

## 1.6.0

**Toegevoegd**
- Op elke wapenkaart staat onder "Volgende: …" nu ook de opdracht die bij die camo hoort (de multiplayer-opdracht). Zo zie je zonder de kaart te openen wat je moet doen.

## 1.5.0

**Toegevoegd**
- Bovenin de app staan nu twee knoppen: **Camo's** en **Loadouts**. Camo's werkt zoals voorheen.
- Op het scherm Loadouts kun je loadouts opslaan, bewerken en verwijderen. Per loadout: een naam, een primair wapen en (optioneel) een secundair wapen uit de lijst van 33, elk met maximaal 5 attachments als vrije tekst, en een notitie. Bij elk wapen staat de afbeelding.
- Loadouts worden versleuteld in de kluis bewaard en gesynchroniseerd, net als je camo-voortgang.

**Gewijzigd**
- Het datamodel is uitgebreid (schema 2). Je bestaande camo-voortgang blijft gewoon staan. Een apparaat met een oudere versie vraagt eerst om bij te werken.
- Een open pop-up sluit nu vanzelf als de app vergrendelt.

## 1.4.0

**Toegevoegd**
- Bij elk wapen staat nu een afbeelding van het wapen zelf, links in de kop van de wapenkaart. Alle 33 wapens hebben een plaatje (bron: mw4.gg). Ze worden in de app bewaard en werken ook offline.

## 1.3.2

**Gewijzigd**
- Op een laptop en iPad gebruikt de app nu de breedte van het scherm: de wapens staan in twee tot vier kolommen (afhankelijk van de schermbreedte) naast elkaar en de klasse-knoppen passen op het scherm zonder zijwaarts scrollen. Op de iPhone blijft alles hetzelfde.

## 1.3.1

**Toegevoegd**
- Afbeeldingen bij Brown, Gunmetal, Dark Tan, Lime en Garland. Nu hebben alle 110 camo's een afbeelding.
- Opdrachten voor Lime (X-58 Nyx) en Garland (Mojave .357) ingevuld.

## 1.3.0

**Toegevoegd**
- Echte afbeeldingen bij 105 van de 110 camo's (bron: mw4.gg). Ze worden in de app bewaard en werken ook offline.

**Nog niet compleet**
- Geen afbeelding bij Brown, Lime, Garland, Dark Tan en Gunmetal; die tonen een leeg vakje.

## 1.2.0

**Gewijzigd**
- De nagemaakte kleurblokjes zijn vervangen door echte camo-afbeeldingen. Voor nu zijn dat Gold, Platinum, Harmonic Break, Blackwell, Iron en Currents. Camo's waarvan nog geen afbeelding is, tonen een leeg vakje.

## 1.1.0

**Toegevoegd**
- Bij elke camo staat nu een gekleurd blokje dat laat zien hoe de camo eruitziet (kleur en patroon: metaal, vlekken, strepen of korrel). Het is een benadering met CSS, geen echte afbeelding uit het spel.

## 1.0.0

Eerste versie van MW4 Camo Tracker (gebouwd op de PWA-template 1.2.0).

**Toegevoegd**
- Alle 33 wapens van Modern Warfare 4 in 9 klassen, elk met 14 camo's: 8 militair, 3 speciaal en Gold, Platinum en Harmonic Break.
- Bij elke camo de opdracht (multiplayer en DMZ) en vanaf welk wapenlevel hij beschikbaar is. Waar die nog niet bekend is, staat "Opdracht nog onbekend".
- Filteren op klasse (Assault, SMG, Shotgun, LMG, Marksman, Sniper, Pistol, Launcher, Melee) en sorteren op klasse, naam, minste of meeste camo's.
- Totaaloverzicht met voortgang en mastery-tellers (Gold, Platinum, Harmonic Break, Divergence).
- Vrijspeelregels zoals in het spel. Wat nog niet kan, is geblokkeerd met een pop-up die zegt wat er mist:
  - militaire camo's op volgorde;
  - Gold pas na alle 8 militaire en 3 speciale camo's van dat wapen;
  - Platinum pas als alle wapens van de klasse Gold hebben;
  - Harmonic Break pas als alle 33 wapens Platinum hebben;
  - Divergence volgt automatisch bij 33 keer Harmonic Break.
- Knop "Alle militaire aan" per wapen.

**Nog niet compleet**
- Opdrachten ontbreken nog voor: PPSh-41 (Iron), X-58 Nyx (Lime), Type 73 (Outcrop, Foxtrail), APOC-338 (Mineral, Tiger Swipe), Mojave .357 (Wallpaper, Garland), FSS Carbon Edge 1095 (alle speciale en mastery), en de aantallen voor Platinum/Harmonic Break bij assault rifles en launchers.
- Wapenlevels van de militaire camo's zijn alleen bekend voor Han 86, ISO Nightshade, Rezi 12, FiNN LMG, MAR-9, KG-7 Vulcan en SANG 9mm.
