# MON-NET intern – Kundenliste

Interne App (nicht Teil der öffentlichen Webseite) auf Basis von **React + Vite + Tailwind 4 + shadcn/ui**,
Tabelle mit **TanStack Table**, Animationen mit **Motion** (motion.dev).

## Funktionen
- Kundenliste als **Karten** oder **Tabelle** (umschaltbar)
- **Suche** über Name, Firma, Nr., E-Mail, Telefon, Ort, PLZ (ohne Akzente/Groß-klein)
- **Filter** nach Status, Gewerk, Quelle, Sprache (Mehrfachauswahl, mit Anzahl)
- Sortierung, Spaltenauswahl, Seitenumschaltung, Kennzahlen oben
- Klick auf eine Karte: sie **klappt sanft in die Detailansicht auf** (Motion Shared Layout); Esc oder Klick daneben schließt

## Starten
```bash
cd admin
npm install
npm run dev      # http://localhost:5173
npm run build    # statische Dateien in admin/dist
```

## Daten
`src/data/kunden.ts` enthält **frei erfundene Beispieldaten**. Echte Kundendaten gehören **nicht** ins Repository.
Nächster Schritt: Daten aus dem Freigabe-Bereich (Netlify Blobs „angebote“, PR #4) über eine geschützte API laden.

## shadcn/ui
`components.json` ist eingerichtet. Weitere Komponenten: `npx shadcn@latest add <name>` (z. B. `dialog`, `sheet`).
Primärfarbe ist MON-NET-Rot (`--primary` in `src/index.css`).
