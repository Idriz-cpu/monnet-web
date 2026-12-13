// Referenzprojekte. WICHTIG: Solange "beispiel: true" gesetzt ist, handelt es sich um erfundene
// Platzhalter. Sie erscheinen nur in der Vorschau (deutlich als Beispiel markiert), nie auf der Live-Seite.
// Echte Referenzen: beispiel weglassen, Ort, Zeitraum, Bild (eigenes Foto, Freigabe des Kunden) eintragen.
import type { Lang, PageKey } from '../i18n';

export type Kategorie = 'wohnen' | 'gewerbe' | 'oeffentlich';
type Txt = { title: string; a?: string; s?: string; r?: string };
export type Referenz = { id: string; beispiel?: boolean; kategorie: Kategorie; bereiche: PageKey[]; ort: Record<Lang, string>; zeitraum?: string; img?: string; galerie?: { src: string; alt: Record<Lang, string> }[]; text: Record<Lang, Txt> };

export const kategorien: Record<Kategorie, Record<Lang, string>> = {
  wohnen: { de: 'Wohnungsbau', fr: 'Logement', en: 'Residential' },
  gewerbe: { de: 'Gewerbe & Industrie', fr: 'Tertiaire & industrie', en: 'Commercial & industrial' },
  oeffentlich: { de: 'Öffentliche Gebäude', fr: 'Bâtiments publics', en: 'Public buildings' },
};

const bsp = { de: 'Luxemburg (Beispiel)', fr: 'Luxembourg (exemple)', en: 'Luxembourg (example)' };

export const referenzen: Referenz[] = [
  // Echtes Projekt (eigene Fotos). Kundenname bewusst nicht genannt. Umfang von Idriz bestätigt (12.12.2026).
  { id: 'r2', kategorie: 'gewerbe', bereiche: ['it'], ort: { de: 'Luxemburg', fr: 'Luxembourg', en: 'Luxembourg' },
    img: '/img/fotos/rz-serverraum.webp',
    galerie: [
      { src: '/img/fotos/rz-serverschraenke.webp', alt: { de: 'Reihe von Serverschränken im Rechenzentrum', fr: 'Rangée de baies serveurs dans le centre de données', en: 'Row of server racks in the data centre' } },
      { src: '/img/fotos/rz-patchfelder.webp', alt: { de: 'Beschriftete Patchfelder im Rack', fr: 'Panneaux de brassage étiquetés dans la baie', en: 'Labelled patch panels in the rack' } },
      { src: '/img/fotos/rz-gang-montage.webp', alt: { de: 'MON-NET bei der Arbeit im Rechenzentrumsgang', fr: 'MON-NET au travail dans une allée du centre de données', en: 'MON-NET at work in a data centre aisle' } },
    ],
    text: {
      de: { title: 'Rechenzentrum für Broadcasting Center Europe (BCE)', s: 'Bau des Rechenzentrums. MON-NET betreut bis heute die Erweiterungen.' },
      fr: { title: 'Centre de données pour Broadcasting Center Europe (BCE)', s: 'Construction du centre de données. MON-NET réalise aujourd’hui encore ses extensions.' },
      en: { title: 'Data centre for Broadcasting Center Europe (BCE)', s: 'Construction of the data centre. MON-NET still carries out its extensions today.' } } },
  { id: 'r1', kategorie: 'gewerbe', bereiche: ['elektro', 'sicherheit'], ort: { de: 'Luxemburg', fr: 'Luxembourg', en: 'Luxembourg' },
    img: '/img/fotos/hero-auditorium-beleuchtung.webp',
    galerie: [
      { src: '/img/fotos/elektro-saal-indirektes-licht.webp', alt: { de: 'Saal mit Lichtbändern und indirekter Beleuchtung', fr: 'Salle avec bandes lumineuses et éclairage indirect', en: 'Hall with light strips and indirect lighting' } },
      { src: '/img/fotos/elektro-flur-bodenlicht.webp', alt: { de: 'Flur mit Bodenlicht entlang der Holzwand', fr: 'Couloir avec éclairage au sol le long du mur en bois', en: 'Corridor with floor lighting along the wooden wall' } },
      { src: '/img/fotos/elektro-treppenhaus-sockellicht.webp', alt: { de: 'Treppenhaus mit Sockelbeleuchtung', fr: 'Cage d’escalier avec éclairage en plinthe', en: 'Stairwell with plinth lighting' } },
      { src: '/img/fotos/sicherheit-notbeleuchtung-saal.webp', alt: { de: 'Sicherheitsbeleuchtung und Fluchtwegschild im Saal', fr: 'Éclairage de sécurité et signalisation d’évacuation dans la salle', en: 'Emergency lighting and exit sign in the hall' } },
    ],
    text: {
      de: { title: 'Bürogebäude mit Auditorium', s: 'Elektroinstallation und Beleuchtung in Saal, Fluren und Treppenhaus, inklusive Sicherheitsbeleuchtung.' },
      fr: { title: 'Immeuble de bureaux avec auditorium', s: 'Installation électrique et éclairage de la salle, des couloirs et de la cage d’escalier, éclairage de sécurité compris.' },
      en: { title: 'Office building with auditorium', s: 'Electrical installation and lighting in the hall, corridors and stairwell, including emergency lighting.' } } },
  // Echtes Projekt, Kundenname von Idriz freigegeben (12.12.2026). Fotos von der alten Webseite.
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
