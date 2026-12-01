# DECISIONS – MW4 Camo Tracker

Besluiten die een volgende sessie moet kennen. Oude besluiten pas je niet aan; een nieuw besluit vervangt een oud ("vervangt D3").

### D1 – Eén vinkje per camo (okt 2026)
- **Besluit:** geen aparte MP/DMZ-vinkjes; de uitdagingstekst staat bij elke camo.

### D2 – Mastery-volgorde afdwingen (okt 2026)
- **Besluit:** een camo die nog niet kan, wordt geblokkeerd met een pop-up die laat zien wat er nog ontbreekt. Platinum vraagt Gold op het aantal wapens bij lancering in de klasse; Harmonic Break komt bij 33 Platinum. Nieuwe seizoenswapens tellen mee, maar verhogen die aantallen niet.
- **Waarom:** in-game regel, door Geert gecontroleerd.

### D3 – Wapenlijst in de code (okt 2026)
- **Besluit:** de wapenlijst staat in de code en wordt per seizoen bijgewerkt.

### D4 – Echte camo-afbeeldingen (okt 2026)
- **Besluit:** elke camo met de echte afbeelding uit de game, geen CSS-kleur.

### D5 – Drie schermen met tabbalk (okt 2026)
- **Besluit:** Overzicht, Camo's en Loadouts in een tabbalk onderaan; op de laptop een inklapbare zijbalk links, zoals in Crypto Portfolio.

### D6 – Loadouts als vrije tekst (okt 2026)
- **Besluit:** per loadout: naam, primair en secundair wapen met attachments als vrije tekst, en een notitie.

### D7 – Gedeelde kern van de PWA-template (10 nov 2026, template 1.3.0)
- **Besluit:** `js/core/` en `css/base.css` zijn gelijk aan de PWA-template (1.3.0) en aan de andere template-apps. Passkeys gebruiken een vaste PRF-invoer per app, zodat een bestaande passkey na opnieuw installeren weer werkt (*Bestaande passkey*). Face ID start vanzelf (`autoBiometricUnlock`), vergrendeltijd per apparaat.
- **Waarom:** Geert wil al zijn apps uniform. De MW4-aanpak voor passkeys is als standaard gekozen.

### D8 – Navigatie en Instellingen uit de kern (11 nov 2026, 1.31.0)
- **Besluit:** de app heeft geen eigen tabbalk, zijbalk of instellingenweergave meer; schermen staan in `app.screens` en de schil tekent ze (template D6). Vervangt D5 voor de vorm van de navigatie; de drie schermen blijven.
- **Waarom:** Geert wil al zijn apps dezelfde indeling geven.

### D9 – Verwijdermarkeringen niet automatisch opruimen (12 nov 2026)
- **Besluit:** verwijdermarkeringen (tombstones) blijven bewaard zolang de app niet kan vaststellen dat alle gekoppelde apparaten de verwijdering hebben ontvangen.
- **Waarom:** een apparaat dat langer offline is dan de bewaartermijn kan anders oude records opnieuw synchroniseren. Opslaggroei is veiliger dan stil verlies van een verwijdering.

### D10 – Vrijspeelregels rechtstreeks testen (12 nov 2026)
- **Besluit:** de zuivere functies voor camo-vrijspeelregels zijn exporteerbaar vanuit `js/app.js`, zodat de echte productieregels met automatische regressietests kunnen worden gecontroleerd.
- **Waarom:** tests moeten dezelfde regels controleren die de app gebruikt, niet een tweede testimplementatie.


### D11 – QR-koppeling van een nieuw apparaat (17 nov 2026)
- **Besluit:** MW4 toont op een bestaand, ontgrendeld apparaat een QR-link met een tijdelijke, versleutelde overdracht van alleen de GitHub-synchronisatie-instellingen. De pincode wordt apart getoond. Het nieuwe apparaat voert zelf het kluiswachtwoord in en haalt de versleutelde kluis via GitHub op.
- **Veiligheidsgrenzen:** overdracht is gebonden aan `mw4-camo/device-pairing/v1`, verloopt na drie minuten en wordt lokaal tegen hergebruik beschermd. Passkeys en kluisgegevens worden niet via de QR-code overgedragen; de bestaande kluis- en synchronisatiemechanismen blijven leidend.

### D12 – Warzone-mastery-camo's (18 nov 2026)
- **Besluit:** de mastery-camo's hebben drie blokken: Multiplayer, DMZ en Warzone (Parallax, Damascus Reforged, Empyros). Ze komen, net als MP en DMZ, vrij na Harmonic Break op 33 wapens en staan in de kluis als `mastery:<camo-id>` (`parallax`, `damascus`, `empyros`). Geen schemawijziging.

### D13 – Documenten naar verleden, heden en toekomst (20 nov 2026)
- **Besluit:** vier bestanden houden de app bij. Heden: `README.md`, met een blok "Stand" (vervangt `NOTES.md`; geen sessielog meer). Toekomst: `ROADMAP.md`, de enige takenlijst met genummerde punten (vervangt `WISHLIST.md`; de lijst "Gerealiseerd" vervalt). Verleden: `CHANGELOG.md` (wat) en `DECISIONS.md` (waarom). Een wijziging alleen aan deze documenten krijgt geen nieuwe appversie.
- **Waarom:** NOTES, WISHLIST en de changelog herhaalden elkaar en liepen uit de pas (NOTES noemde PR #10 nog als voorstel terwijl die al gemerged was). Dezelfde indeling geldt voor al Geerts projecten.

### D14 – Uniforme opbouw van documenten en werkwijze (20 nov 2026)
- **Besluit:** zes bestanden, elk onderwerp op één plek. Heden: `README.md` (wat de app doet, blok "Stand") en het nieuwe `ARCHITECTUUR.md` (opbouw, aansluiting op PWA-Core, datamodel, conventies, stijl; de structuur en de technische uitleg uit `README.md` zijn daarheen verhuisd). Toekomst: `ROADMAP.md`, met vaste W-nummers (de punten #1–#6 heten nu W1–W6). Verleden: `CHANGELOG.md` en `DECISIONS.md`. Werkwijze: `CLAUDE.md`. Een kopie van README, ARCHITECTUUR, ROADMAP en DECISIONS staat ook in de projectkennis van het Claude-project (map `claude/`). Vervangt D13 voor de indeling.
- **Werkwijze:** elke wijziging gaat via een branch `claude/…` en een pull request, en pas na akkoord van Geert naar `main`. Dit vervangt de oude afspraak in `CLAUDE.md` om rechtstreeks naar `main` te pushen en de verwijzing naar de PWA-template; de gedeelde kern is PWA-Core en wordt hier niet aangepast.
- **Waarom:** Geert wil al zijn apps dezelfde opbouw geven, zodat elke sessie op dezelfde plekken begint. Een pull request met akkoord voorkomt dat een fout ongezien op zijn telefoon belandt.

### D15 – Mastery-volgorde per modus (29 nov 2026)
- **Besluit:** na de gedeelde Harmonic Break-drempel moet elke Mastery-reeks in volgorde worden voltooid; dit vult D12 aan. Reeds opgeslagen vinkjes blijven behouden en uitvinkbaar. Geen schemawijziging.
- **Bron:** [Activision](https://www.callofduty.com/en/blog/2026/10/call-of-duty-modern-warfare-4-ready-for-launch-progression-prestige).

### D16 – Warzone als alternatief bij bestaande camo (29 nov 2026)
- **Besluit:** D1 geldt ook voor Warzone. Eén vinkje per wapencamo; `wz` bevat de alternatieve opdracht. Accountbrede Mastery blijft per modus.
- **Waarom:** gedeelde vrijspeelvoortgang; geen migratie of dubbele registratie.

### D17 – Eenmalige audit afsluiten (29 nov 2026)
- **Besluit:** W7 technisch en administratief afronden; resterende inhoudelijke verificatie en fysieke acceptatie naar W8. Geen geplande audit, tijdelijke workflow niet mergen. Onzekere gegevens niet overschrijven zonder bewijs; aangekondigde wapens pas opnemen bij bevestigde beschikbaarheid.
