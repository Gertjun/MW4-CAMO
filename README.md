# MW4 Camo Tracker

Installeerbare web-app (PWA) om bij te houden welke camo's je hebt vrijgespeeld in Call of Duty Modern Warfare 4. Ook kun je wapens vastpinnen en loadouts bewaren.

Live: https://gertjun.github.io/MW4-CAMO/

- Je gegevens worden **versleuteld** op het apparaat opgeslagen (AES-256-GCM, met een sleutel afgeleid van je wachtwoord).
- **Synchronisatie** tussen apparaten gaat via één versleuteld bestand in een **private** GitHub-repo.
- Je kunt **ontgrendelen met Face ID / passkey**, met je wachtwoord als terugval.
- De app werkt **offline**. Updates installeer je met de knop "Bijwerken".
- Er zijn geen frameworks en geen build-stap: alleen HTML, CSS en JavaScript-modules.

De app is gebouwd op PWA-Core (`Gertjun/PWA-Core`); de map `js/core/` is die gedeelde kern.

## Waar vind je wat

Elk onderwerp staat op één plek (D14).

| | Vraag | Bestand |
| --- | --- | --- |
| Heden | Wat doet de app en waar staan we nu? | dit bestand, `README.md` (blok "Stand") |
| Heden | Hoe zit de app in elkaar (bestanden, datamodel, conventies, stijl)? | [`ARCHITECTUUR.md`](ARCHITECTUUR.md) |
| Toekomst | Wat moet of kan er nog gebeuren? | [`ROADMAP.md`](ROADMAP.md) |
| Verleden | Wat is er per versie veranderd? | [`CHANGELOG.md`](CHANGELOG.md) |
| Verleden | Waarom is iets zo gekozen? | [`DECISIONS.md`](DECISIONS.md) |
| Werkwijze | Hoe werkt Claude aan deze app (branches, testen, versies)? | [`CLAUDE.md`](CLAUDE.md) |

Momentopname, wordt niet bijgewerkt: `docs/FASE-1-AANBEVELINGEN.md`.

## Stand

Bijgewerkt: 28 december 2026 · gepubliceerd 1.36.1/Core 1.6.1 ([PR #33](https://github.com/Gertjun/MW4-CAMO/pull/33), merge `e84c4e6`). Deze versie herstelt gegevensverlies bij een wachtwoordwijziging tijdens het opslaan. Wijzig je wachtwoord pas als al je apparaten op 1.36.1 staan.

- Getest: [CI #140](https://github.com/Gertjun/MW4-CAMO/actions/runs/52369135914) op de kandidaat en [de tests op main](https://github.com/Gertjun/MW4-CAMO/actions/runs/52390183303) groen (Node, pin, precache, Chromium en WebKit). Lokaal in Chromium: echte update van 1.36.0 met offline herstart, twee apparaten met nagebootste GitHub en twee tabbladen. De live site leverde 1.36.1 en de juiste Core-bestanden.
- Praktijkcontrole: Geert meldde op 28 december 2026 na de publicatie "Het werkt", zonder apparaten of losse stappen te noemen. Bewijs per apparaat, voor Face ID/passkey en voor de wachtwoordwijziging zelf is er dus niet.
- Bewijs voor 1.36.0 en eerder: [fasebewijs](docs/PWA-FASE-7.md). D1 met de gedocumenteerde beperkingen blijft van kracht.
- Eenmalige automatische camo-audit W7 afgerond: 24 cataloguscorrecties, Mastery/Prestige-aanpassingen en 210 Warzone-alternatieven voor 35 wapens. Zie [auditrapport](docs/CAMO-AUDIT.md).
- Tests en Pages-deployment groen op `30d6baa` ([Tests](https://github.com/Gertjun/MW4-CAMO/actions/runs/46299255365), [Pages](https://github.com/Gertjun/MW4-CAMO/actions/runs/46299255228)). Alle zes fysieke iPhone-praktijktests door gebruiker bevestigd; inhoudelijke bronconflicten staan in W8; geen claim van volledige in-game verificatie.
- JAK 12 en ZLR Talonhawk blijven buiten de actieve catalogus totdat beschikbaarheid en gegevens bevestigd zijn (W2). Ontbrekende gegevens en afbeeldingen: W3.
- PWA-Core v1.4.0: gedeelde QR-koppeling zonder PIN of wachtwoord, bestaande v2-codes ondersteund; fysieke acceptatie W4.
- Historische W5/W6 zijn bronmatig gereconcilieerd in CHANGELOG en ROADMAP; veilige tombstone-opruiming W1 en fysieke W4 blijven afzonderlijk open.

## Synchronisatie instellen

1. Gebruik een **private** data-repo. Het kluisbestand staat standaard in `mw4-camo/vault.json`.
2. Maak een **fine-grained personal access token** met alleen toegang tot de data-repo en **Contents: Read and write**.
3. Ga in de app naar Instellingen → Synchronisatie, vul eigenaar, repo en token in en kies *Opslaan en testen*.
4. Op een tweede apparaat kies je bij de eerste start **Bestaande koppelen**. Scan de QR-code van het gekoppelde apparaat (Instellingen → Synchronisatie → Ander apparaat koppelen) of plak de koppelcode. Bij oude v2-codes of handmatige configuratie blijven PIN en/of wachtwoord nodig.

Er is **geen herstel** als je je wachtwoord vergeet. Bewaar het daarom in je wachtwoordmanager.
