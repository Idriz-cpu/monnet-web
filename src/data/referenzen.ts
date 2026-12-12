// Referenzprojekte. WICHTIG: Solange "beispiel: true" gesetzt ist, handelt es sich um erfundene
// Platzhalter. Sie erscheinen nur in der Vorschau (deutlich als Beispiel markiert), nie auf der Live-Seite.
// Echte Referenzen: beispiel weglassen, Ort, Zeitraum, Bild (eigenes Foto, Freigabe des Kunden) eintragen.
import type { Lang, PageKey } from '../i18n';

export type Kategorie = 'wohnen' | 'gewerbe' | 'oeffentlich';
type Txt = { title: string; a: string; s: string; r: string };
export type Referenz = { id: string; beispiel?: boolean; kategorie: Kategorie; bereiche: PageKey[]; ort: Record<Lang, string>; zeitraum?: string; img?: string; text: Record<Lang, Txt> };

export const kategorien: Record<Kategorie, Record<Lang, string>> = {
  wohnen: { de: 'Wohnungsbau', fr: 'Logement', en: 'Residential' },
  gewerbe: { de: 'Gewerbe & Industrie', fr: 'Tertiaire & industrie', en: 'Commercial & industrial' },
  oeffentlich: { de: 'Öffentliche Gebäude', fr: 'Bâtiments publics', en: 'Public buildings' },
};

const bsp = { de: 'Luxemburg (Beispiel)', fr: 'Luxembourg (exemple)', en: 'Luxembourg (example)' };

export const referenzen: Referenz[] = [
  { id: 'b1', beispiel: true, kategorie: 'wohnen', bereiche: ['erneuerbar', 'hkl'], ort: bsp, text: {
    de: { title: 'Einfamilienhaus, Ölheizung ersetzt', a: 'Ölheizung aus den 1990er-Jahren mit hohem Verbrauch.', s: 'Luft-Wasser-Wärmepumpe 10 kW, Öltank entfernt, Klimabonus beantragt.', r: 'Keine Öllieferungen mehr, geringere Heizkosten.' },
    fr: { title: 'Maison unifamiliale, chauffage au mazout remplacé', a: 'Chauffage au mazout des années 1990, forte consommation.', s: 'Pompe à chaleur air-eau 10 kW, citerne enlevée, Klimabonus demandé.', r: 'Plus de livraisons de mazout, frais de chauffage réduits.' },
    en: { title: 'Family home, oil heating replaced', a: 'Oil heating from the 1990s with high consumption.', s: '10 kW air-to-water heat pump, oil tank removed, Klimabonus applied for.', r: 'No more oil deliveries, lower heating costs.' } } },
  { id: 'b2', beispiel: true, kategorie: 'gewerbe', bereiche: ['elektro'], ort: bsp, text: {
    de: { title: 'Büroetage, neue Elektroinstallation', a: 'Umbau einer Büroetage mit 25 Arbeitsplätzen.', s: 'Neue Unterverteilung, LED-Beleuchtung, Bodentanks für Arbeitsplätze.', r: 'Flexible Arbeitsplätze, weniger Stromverbrauch für Licht.' },
    fr: { title: 'Plateau de bureaux, nouvelle installation électrique', a: 'Réaménagement d’un plateau de 25 postes.', s: 'Nouveau tableau, éclairage LED, boîtiers de sol.', r: 'Postes flexibles, moins d’électricité pour l’éclairage.' },
    en: { title: 'Office floor, new electrical installation', a: 'Refit of an office floor with 25 workstations.', s: 'New distribution board, LED lighting, floor boxes.', r: 'Flexible workstations, less power for lighting.' } } },
  { id: 'b3', beispiel: true, kategorie: 'gewerbe', bereiche: ['sicherheit'], ort: bsp, text: {
    de: { title: 'Gewerbehalle, Zutritt und Video', a: 'Lager ohne Zutrittskontrolle.', s: 'Kartenleser an allen Türen, Kameras außen, Alarm mit App.', r: 'Klare Zutrittsrechte, Alarm direkt aufs Handy.' },
    fr: { title: 'Hall professionnel, accès et vidéo', a: 'Entrepôt sans contrôle d’accès.', s: 'Lecteurs de badge, caméras extérieures, alarme sur application.', r: 'Droits d’accès clairs, alarme sur le téléphone.' },
    en: { title: 'Commercial hall, access and video', a: 'Warehouse without access control.', s: 'Card readers on all doors, outdoor cameras, alarm with app.', r: 'Clear access rights, alarms straight to the phone.' } } },
  { id: 'b4', beispiel: true, kategorie: 'oeffentlich', bereiche: ['it', 'elektro'], ort: bsp, text: {
    de: { title: 'Verwaltungsgebäude, Netzwerk und WLAN', a: 'Veraltete Verkabelung, lückenhaftes WLAN.', s: 'Strukturierte Verkabelung, Technikraum, WLAN-Zugangspunkte je Etage.', r: 'Stabiles Netz in allen Räumen, saubere Dokumentation.' },
    fr: { title: 'Bâtiment administratif, réseau et Wi-Fi', a: 'Câblage vétuste, Wi-Fi lacunaire.', s: 'Câblage structuré, local technique, points d’accès par étage.', r: 'Réseau stable partout, documentation propre.' },
    en: { title: 'Administrative building, network and Wi-Fi', a: 'Outdated cabling, patchy Wi-Fi.', s: 'Structured cabling, plant room, access points on every floor.', r: 'Stable network in every room, clean documentation.' } } },
  { id: 'b5', beispiel: true, kategorie: 'wohnen', bereiche: ['hkl'], ort: bsp, text: {
    de: { title: 'Wohnhaus, Klima und Lüftung', a: 'Zu warme Schlafräume im Sommer.', s: 'Multi-Split-Klimaanlage mit leisen Innengeräten, Wohnraumlüftung.', r: 'Angenehmes Raumklima auch bei Hitze.' },
    fr: { title: 'Maison, climatisation et ventilation', a: 'Chambres trop chaudes en été.', s: 'Climatisation multi-split silencieuse, ventilation contrôlée.', r: 'Un climat agréable même par forte chaleur.' },
    en: { title: 'Home, cooling and ventilation', a: 'Bedrooms too warm in summer.', s: 'Quiet multi-split air conditioning, mechanical ventilation.', r: 'A pleasant indoor climate even in a heatwave.' } } },
  { id: 'b6', beispiel: true, kategorie: 'wohnen', bereiche: ['erneuerbar', 'elektro'], ort: bsp, text: {
    de: { title: 'Neubau, Wärmepumpe und Photovoltaik', a: 'Neubau eines Einfamilienhauses.', s: 'Wärmepumpe, PV-Anlage mit Speicher und Wallbox, gemeinsam geplant.', r: 'Hoher Anteil Eigenstrom vom eigenen Dach.' },
    fr: { title: 'Construction neuve, PAC et photovoltaïque', a: 'Construction d’une maison unifamiliale.', s: 'Pompe à chaleur, PV avec batterie et borne, conçues ensemble.', r: 'Une large part d’électricité produite sur le toit.' },
    en: { title: 'New build, heat pump and solar', a: 'New single-family house.', s: 'Heat pump, solar with battery and wallbox, planned together.', r: 'A high share of power from the own roof.' } } },
];
