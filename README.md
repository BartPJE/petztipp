# petztipp

Moderne, responsive Website fuer die persoenliche Kicktipp-Historie.

## Inhalt

- Hero-Bereich mit Kernzahlen
- Interaktiver Saison-Filter
- Punkte-Verlauf als Canvas-Chart
- Historien-Tabelle mit Platzierungs-Badges

## Start

Die Seite ist statisch und braucht keinen Build-Schritt.

1. `index.html` im Browser oeffnen
2. Optional mit einem lokalen Server starten, z. B.:

```bash
python3 -m http.server 8080
```

Dann im Browser `http://localhost:8080` aufrufen.

## Eigene Daten eintragen

Die Historie steht in `script.js` im Array `seasons`.

Beispielstruktur:

```js
{ season: "2024/25", tips: 306, points: 571, rank: 1, hitRate: 45.9 }
```

Nach dem Anpassen aktualisiert sich die komplette Seite automatisch.
