// Sprachen, Adressen der Seiten und gemeinsame Texte (Navigation, Footer, Buttons).
export const langs = ['de', 'fr', 'en'] as const;
export type Lang = (typeof langs)[number];

export type PageKey =
  | 'home' | 'leistungen' | 'elektro' | 'sicherheit' | 'it' | 'hkl' | 'erneuerbar' | 'weitere'
  | 'wp' | 'pv' | 'foerderung' | 'projekte' | 'ueber' | 'karriere' | 'kontakt' | 'danke'
  | 'impressum' | 'datenschutz';

// Adresse jeder Seite je Sprache (ohne Sprachpräfix). Deutsch liegt ohne Präfix, FR unter /fr/, EN unter /en/.
export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { de: '', fr: '', en: '' },
  leistungen: { de: 'leistungen', fr: 'services', en: 'services' },
  elektro: { de: 'leistungen/elektrotechnik', fr: 'services/electricite', en: 'services/electrical' },
  sicherheit: { de: 'leistungen/sicherheitstechnik', fr: 'services/securite', en: 'services/security' },
  it: { de: 'leistungen/it-netzwerk', fr: 'services/informatique-reseau', en: 'services/it-network' },
  hkl: { de: 'leistungen/heizung-klima-lueftung', fr: 'services/chauffage-climatisation-ventilation', en: 'services/heating-cooling-ventilation' },
  erneuerbar: { de: 'leistungen/erneuerbare-energien', fr: 'services/energies-renouvelables', en: 'services/renewable-energy' },
  weitere: { de: 'leistungen/service-wartung', fr: 'services/maintenance', en: 'services/maintenance' },
  wp: { de: 'waermepumpe', fr: 'pompe-a-chaleur', en: 'heat-pump' },
  pv: { de: 'photovoltaik', fr: 'photovoltaique', en: 'solar-pv' },
  foerderung: { de: 'foerderung', fr: 'aides', en: 'subsidies' },
  projekte: { de: 'projekte', fr: 'projets', en: 'projects' },
  ueber: { de: 'ueber-uns', fr: 'a-propos', en: 'about' },
  karriere: { de: 'karriere', fr: 'carriere', en: 'careers' },
  kontakt: { de: 'kontakt', fr: 'contact', en: 'contact' },
  danke: { de: 'kontakt/danke', fr: 'contact/merci', en: 'contact/thank-you' },
  impressum: { de: 'impressum', fr: 'mentions-legales', en: 'legal-notice' },
  datenschutz: { de: 'datenschutz', fr: 'protection-des-donnees', en: 'privacy' },
};

export function url(key: PageKey, lang: Lang, hash = ''): string {
  const slug = routes[key][lang];
  const prefix = lang === 'de' ? '' : `/${lang}`;
  return `${prefix}/${slug ? slug + '/' : ''}${hash}`;
}

export const company = {
  name: 'MON-NET S.A.',
  phone: '+352 20 211 466',
  phoneHref: 'tel:+35220211466',
  email: 'info@mon-net.eu',
  jobs: 'jobs@mon-net.eu',
  lu: { name: 'MON-NET S.A.', street: '6A Sauergaass', city: 'L-6690 Moersdorf', country: { de: 'Luxemburg', fr: 'Luxembourg', en: 'Luxembourg' } },
  since: 2012,
  slogan: 'Building solutions',
  facebook: 'https://www.facebook.com/profile.php?id=61596460090076', // Seite monnet.sa
  instagram: 'https://www.instagram.com/monnet.sa/',
};

export const ui = {
  de: {
    nav: { leistungen: 'Leistungen', wp: 'Wärmepumpe', projekte: 'Projekte', ueber: 'Über uns', karriere: 'Karriere', kontakt: 'Kontakt' },
    cta: 'Projekt anfragen', menu: 'Menü', close: 'Schließen', more: 'Mehr erfahren', allServices: 'Alle Leistungen',
    priceCta: 'Richtpreis berechnen', callUs: 'Rufen Sie uns an', writeUs: 'Schreiben Sie uns',
    footerClaim: 'Technische Gebäudeausstattung aus einer Hand: Elektro, Sicherheit, IT, Heizung, Klima, Lüftung und erneuerbare Energien.',
    footerServices: 'Leistungen', footerCompany: 'Unternehmen', footerContact: 'Kontakt', legal: 'Impressum', privacy: 'Datenschutz',
    cookies: 'Diese Webseite setzt keine Tracking-Cookies.', rights: 'Alle Rechte vorbehalten.',
    example: 'Beispielbild', langName: 'Deutsch', skip: 'Zum Inhalt springen',
    ctaBand: { title: 'Sprechen wir über Ihr Projekt.', text: 'Erzählen Sie uns kurz, was Sie vorhaben. Wir melden uns innerhalb von zwei Werktagen mit einem Vorschlag für den nächsten Schritt.' },
    steps: { title: 'So läuft Ihr Projekt mit MON-NET.', items: ['Beratung & Bestandsaufnahme vor Ort', 'Planung & Angebot für alle Gewerke', 'Ausführung durch unser eigenes Team', 'Wartung & Service nach der Übergabe'] },
  },
  fr: {
    nav: { leistungen: 'Services', wp: 'Pompe à chaleur', projekte: 'Projets', ueber: 'À propos', karriere: 'Carrière', kontakt: 'Contact' },
    cta: 'Demander un projet', menu: 'Menu', close: 'Fermer', more: 'En savoir plus', allServices: 'Tous les services',
    priceCta: 'Calculer un prix indicatif', callUs: 'Appelez-nous', writeUs: 'Écrivez-nous',
    footerClaim: 'L’équipement technique du bâtiment d’un seul interlocuteur : électricité, sécurité, informatique, chauffage, climatisation, ventilation et énergies renouvelables.',
    footerServices: 'Services', footerCompany: 'Entreprise', footerContact: 'Contact', legal: 'Mentions légales', privacy: 'Protection des données',
    cookies: 'Ce site n’utilise aucun cookie de suivi.', rights: 'Tous droits réservés.',
    example: 'Image d’exemple', langName: 'Français', skip: 'Aller au contenu',
    ctaBand: { title: 'Parlons de votre projet.', text: 'Décrivez-nous brièvement votre projet. Nous revenons vers vous sous deux jours ouvrables avec une proposition pour la suite.' },
    steps: { title: 'Votre projet avec MON-NET, étape par étape.', items: ['Conseil et relevé sur place', 'Étude et offre pour tous les corps de métier', 'Réalisation par notre propre équipe', 'Entretien et service après la réception'] },
  },
  en: {
    nav: { leistungen: 'Services', wp: 'Heat pump', projekte: 'Projects', ueber: 'About us', karriere: 'Careers', kontakt: 'Contact' },
    cta: 'Request a project', menu: 'Menu', close: 'Close', more: 'Learn more', allServices: 'All services',
    priceCta: 'Calculate a guide price', callUs: 'Call us', writeUs: 'Write to us',
    footerClaim: 'Building services from a single source: electrical, security, IT, heating, cooling, ventilation and renewable energy.',
    footerServices: 'Services', footerCompany: 'Company', footerContact: 'Contact', legal: 'Legal notice', privacy: 'Privacy',
    cookies: 'This website uses no tracking cookies.', rights: 'All rights reserved.',
    example: 'Example image', langName: 'English', skip: 'Skip to content',
    ctaBand: { title: 'Let’s talk about your project.', text: 'Tell us briefly what you are planning. We will get back to you within two working days with a proposal for the next step.' },
    steps: { title: 'How your project runs with MON-NET.', items: ['Advice and on-site survey', 'Planning and quote for all trades', 'Installation by our own team', 'Maintenance and service after handover'] },
  },
} as const;
