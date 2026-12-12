# MON-NET Webseite

Neue Webseite der MON-NET S.A. (ersetzt die Webnode-Seite monnet.lu). Design „C · Hell & Nahbar“ mit bewegtem Raster-Hintergrund, Rot als einzige Akzentfarbe, Texte in DE, FR und EN.

- Astro 5, statisch gebaut, ohne externe Dienste (Schrift Manrope wird mitgeliefert)
- Alle Seiten und Adressen je Sprache: `src/i18n.ts` (Routen, Navigation, Firmendaten)
- Inhalte der fünf Gewerke: `src/data/gewerke.ts`
- Wärmepumpen-Pakete und Klimabonus für den Richtpreis-Rechner: `src/data/waermepumpe.ts`
- Seitenvorlagen: `src/views/`, alle Seiten werden aus `src/pages/[...path].astro` erzeugt
- Formulare senden an `public/api/anfrage.php` (PHP-Mail, für IONOS oder netsite.lu)
- Bilder in `public/img/` sind Beispielbilder bzw. Platzhalter, bis eigene Fotos vorliegen
- Die WP10-Aktionsseite liegt weiter unverändert in `aktion/` (Netlify)

```bash
npm install
npm run dev     # http://localhost:4321
npm run build   # fertige Seite in dist/
```

Vor dem Start ergänzen: Felder in [eckigen Klammern] in Impressum, Datenschutz und Kontakt (RCS-Nummer, Öffnungszeiten, Hoster), echte Projekte und Fotos.
