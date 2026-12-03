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

Bijgewerkt: 3 december 2026 · gepubliceerd 1.35.0/Core 1.4.0; ontwikkelkandidaat 1.36.0/Core 1.6.0 in [PR #30](https://github.com/Gertjun/MW4-CAMO/pull/30). Technisch gevalideerde broncommit `57647ce2a91661ab151287f046714a3e7fc3a9db`: [CI #134](https://github.com/Gertjun/MW4-CAMO/actions/runs/47203065992) groen (82/82 Node, 14/14 functionele browserproeven zonder retry en 2/2 vergelijkende proeven, echte upgrade/offline heropening, pin/precache). [Portfolio-compatibiliteit #3](https://github.com/Gertjun/PWA-Core/actions/runs/47211374216) geslaagd op dezelfde broncommit. Schema 4, catalogus en opslagidentiteit ongewijzigd. De updatebanner overlapt de vergrendelknop niet meer; Chromium/WebKit-proeven bij drie schermbreedtes groen. D1 inclusief gedocumenteerde beperkingen blijft van kracht. Fysieke praktijkcontrole na publicatie; geen merge, formele kandidaatacceptatie of publicatie. Zie [fasebewijs](docs/PWA-FASE-7.md).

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
