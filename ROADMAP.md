# Roadmap – wat moet of kan er nog gebeuren

> **Dit bestand (toekomst):** alles wat nog moet of kan gebeuren: functies, gegevens die nog ontbreken, praktijktests en open vragen. Het is de enige takenlijst.
> **Niet hier:** wat al gebouwd is → [`CHANGELOG.md`](CHANGELOG.md); waarom → [`DECISIONS.md`](DECISIONS.md); de stand van nu → [`README.md`](README.md); hoe het werkt → [`ARCHITECTUUR.md`](ARCHITECTUUR.md).

Bijgewerkt: 28 december 2026 · gepubliceerd 1.36.0 · kandidaat 1.36.1 (niet gepubliceerd)

Elk punt heeft een vast W-nummer dat nooit opnieuw wordt gebruikt (tot 20 november 2026 geschreven als #1, #2 …). Is een punt klaar, dan haal je het hier weg en zet je het nummer in de changelog bij de versie. Ideeën buiten de huidige taak komen hier ook, maar worden niet ongevraagd gebouwd. Volgende vrije nummer: W9.

## Eerst
- W4 **QR-koppeling praktisch testen** — Na PR #10 (PAIR-2) en #11 (QR-code en pincode apart) opnieuw een nieuw apparaat koppelen tussen laptop en iPhone.
- W5 **Historische changelog 1.33.1** — bron en merge PR #10 geverifieerd; changelog aangevuld.
- W6 **Versie voor PR #11** — PR #11 behield destijds 1.33.1; latere 1.34.0/Core 1.4.0 verving koppelprotocol, 1.35.0 config/worker verhoogd. Geen extra historische release nodig; fysieke W4 blijft afzonderlijk.

## Seizoensgegevens
- W8 **In-game verificatie** — Zie de resterende controlelijst in [CAMO-AUDIT.md](docs/CAMO-AUDIT.md). Geen nieuwe automatische audit vereist. Verifieer bronconflicten en ontbrekende onafhankelijke bevestiging; bestaande waarden behouden tot bewijs.
- W2 **Wapenlijst Season 1 bijwerken** — Later in Season 1 komen de JAK 12 (shotgun) en de ZLR Talonhawk (melee) via events; beschikbaarheid en volledige opdrachten nog niet voldoende bevestigd voor opname.
- W3 **Ontbrekende gegevens aanvullen** — Wapenlevels van de speciale camo's van Cronen Osprey, CSG-35 en Mosin-Nagant (Fractal Snow, Sticker Shock), de DMZ-opdracht van Chained, en afbeeldingen van de zes Season 1-camo's en de drie Warzone-mastery-camo's.

## Later
- W1 **Veilige tombstone-opruiming ontwerpen** — Met bevestiging van alle gekoppelde apparaten (zie D9).
