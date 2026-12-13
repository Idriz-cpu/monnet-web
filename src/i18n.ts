// Sprachen, Adressen der Seiten und gemeinsame Texte (Navigation, Footer, Buttons).
export const langs = ['de', 'fr', 'en'] as const;
export type Lang = (typeof langs)[number];

export type PageKey =
  | 'home' | 'leistungen' | 'elektro' | 'sicherheit' | 'it' | 'hkl' | 'erneuerbar' | 'wartung' | 'fm'
  | 'wp' | 'pv' | 'foerderung' | 'projekte' | 'ueber' | 'karriere' | 'kontakt' | 'danke'
  | 'impressum' | 'datenschutz';

// Adresse jeder Seite je Sprache (ohne Sprachpräfix). Deutsch liegt ohne Präfix, FR unter /fr/, EN unter /en/.
export const routes: Record<PageKey, Record<Lang, string>> = {
  home: { de: '', fr: '', en: '' },
  leistungen: { de: 'leistungen', fr: 'services', en: 'services' },
  elektro: { de: 'leistungen/elektrotechnik', fr: 'services/installations-electriques', en: 'services/electrical-engineering' },
  sicherheit: { de: 'leistungen/sicherheitstechnik', fr: 'services/systemes-de-securite', en: 'services/security-systems' },
  it: { de: 'leistungen/it-kommunikation', fr: 'services/informatique-reseaux', en: 'services/it-communication' },
  hkl: { de: 'leistungen/heizung-klima-lueftung-sanitaer', fr: 'services/chauffage-climatisation-ventilation-sanitaire', en: 'services/heating-cooling-ventilation-plumbing' },
  erneuerbar: { de: 'leistungen/erneuerbare-energien', fr: 'services/energies-renouvelables', en: 'services/renewable-energy' },
  wartung: { de: 'leistungen/wartung-service', fr: 'services/maintenance-services', en: 'services/maintenance-service' },
  fm: { de: 'leistungen/facility-management', fr: 'services/facility-management', en: 'services/facility-management' },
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
    nav: { leistungen: 'Leistungen', wp: 'Wärmepumpe', projekte: 'Projekte', ueber: 'Unternehmen', karriere: 'Karriere', kontakt: 'Kontakt' },
    cta: 'Angebot anfordern', menu: 'Menü', close: 'Schließen', more: 'Mehr erfahren', allServices: 'Alle Leistungen im Überblick', home: 'Startseite',
    priceCta: 'Jetzt Richtpreis berechnen', callUs: 'Rufen Sie uns an', writeUs: 'Schreiben Sie uns', mainNav: 'Hauptnavigation', crumbs: 'Brotkrumen-Navigation',
    footerClaim: 'Ihr Partner für moderne technische Gebäudeausrüstung, intelligente Gebäudesysteme und zukunftsorientierte Energielösungen in Luxemburg und der Großregion.',
    footerServices: 'Leistungen', footerCompany: 'Unternehmen', footerService: 'Service', footerContact: 'Kontakt', footerSocial: 'Social Media', footerLegal: 'Rechtliches', legal: 'Impressum', privacy: 'Datenschutz',
    cookies: 'Diese Webseite setzt keine Tracking-Cookies.', rights: 'Alle Rechte vorbehalten.', subsidies: 'Förderung', pv: 'Photovoltaik', fault: 'Störung melden',
    example: 'Beispielbild', langName: 'Deutsch', langLabel: 'Sprache', mobileAll: 'Alle Leistungen', call: 'Anrufen', skip: 'Zum Inhalt springen',
    ctaBand: { title: 'Was können wir für Sie realisieren?', text: ['Sie planen einen Neubau, eine Sanierung oder möchten Ihre bestehende Gebäudetechnik modernisieren?', 'Erzählen Sie uns von Ihrem Vorhaben. Gemeinsam finden wir die passende technische Lösung für Ihr Projekt.'], call: 'Jetzt anrufen' },
    steps: {
      eyebrow: 'Projektablauf', title: 'Von der ersten Idee bis zur fertigen Lösung.', text: 'Ein klar strukturierter Projektablauf schafft Transparenz und bildet die Grundlage für eine erfolgreiche Zusammenarbeit.',
      items: [
        ['Beratung & Analyse', 'Wir erfassen Ihre Anforderungen, analysieren die technischen Gegebenheiten und besprechen gemeinsam die Ziele Ihres Projekts.'],
        ['Planung & Angebot', 'Auf Grundlage Ihrer Anforderungen entwickeln wir ein abgestimmtes technisches Konzept und erstellen ein nachvollziehbares Angebot.'],
        ['Koordination & Ausführung', 'Wir koordinieren die vereinbarten Leistungen und setzen die technischen Arbeiten entsprechend den projektspezifischen Anforderungen um.'],
        ['Prüfung & Übergabe', 'Nach Abschluss der Arbeiten erfolgen die erforderlichen Prüfungen, die Dokumentation und die Übergabe der vereinbarten Leistungen.'],
        ['Wartung & Betreuung', 'Auch nach der Fertigstellung unterstützen wir Sie auf Wunsch mit Wartung, Service und technischen Weiterentwicklungen.'],
      ],
    },
  },
  fr: {
    nav: { leistungen: 'Services', wp: 'Pompe à chaleur', projekte: 'Projets', ueber: 'Entreprise', karriere: 'Carrière', kontakt: 'Contact' },
    cta: 'Demander un devis', menu: 'Menu', close: 'Fermer', more: 'En savoir plus', allServices: 'Tous nos services', home: 'Accueil',
    priceCta: 'Calculer un prix indicatif', callUs: 'Appelez-nous', writeUs: 'Écrivez-nous', mainNav: 'Navigation principale', crumbs: 'Fil d’Ariane',
    footerClaim: 'Votre partenaire pour les techniques du bâtiment modernes, les systèmes de bâtiment intelligents et les solutions énergétiques d’avenir au Luxembourg et dans la Grande Région.',
    footerServices: 'Services', footerCompany: 'Entreprise', footerService: 'Service', footerContact: 'Contact', footerSocial: 'Réseaux sociaux', footerLegal: 'Informations légales', legal: 'Mentions légales', privacy: 'Protection des données',
    cookies: 'Ce site n’utilise aucun cookie de suivi.', rights: 'Tous droits réservés.', subsidies: 'Aides', pv: 'Photovoltaïque', fault: 'Signaler une panne',
    example: 'Image d’exemple', langName: 'Français', langLabel: 'Langue', mobileAll: 'Tous les services', call: 'Appeler', skip: 'Aller au contenu',
    ctaBand: { title: 'Que pouvons-nous réaliser pour vous ?', text: ['Vous prévoyez une construction neuve, une rénovation ou souhaitez moderniser les installations techniques de votre bâtiment ?', 'Parlez-nous de votre projet. Ensemble, nous trouverons la solution technique adaptée.'], call: 'Appeler maintenant' },
    steps: {
      eyebrow: 'Déroulement du projet', title: 'De la première idée à la solution achevée.', text: 'Un déroulement clairement structuré crée de la transparence et pose les bases d’une collaboration réussie.',
      items: [
        ['Conseil & analyse', 'Nous recueillons vos besoins, analysons les conditions techniques et définissons ensemble les objectifs de votre projet.'],
        ['Étude & offre', 'Sur la base de vos besoins, nous élaborons un concept technique cohérent et établissons une offre transparente.'],
        ['Coordination & exécution', 'Nous coordonnons les prestations convenues et réalisons les travaux techniques selon les exigences propres au projet.'],
        ['Contrôle & réception', 'À la fin des travaux, nous effectuons les contrôles nécessaires, la documentation et la remise des prestations convenues.'],
        ['Maintenance & suivi', 'Après l’achèvement, nous vous accompagnons sur demande avec la maintenance, le service et les évolutions techniques.'],
      ],
    },
  },
  en: {
    nav: { leistungen: 'Services', wp: 'Heat pump', projekte: 'Projects', ueber: 'Company', karriere: 'Careers', kontakt: 'Contact' },
    cta: 'Request a quote', menu: 'Menu', close: 'Close', more: 'Learn more', allServices: 'All services at a glance', home: 'Home',
    priceCta: 'Calculate a guide price', callUs: 'Call us', writeUs: 'Write to us', mainNav: 'Main navigation', crumbs: 'Breadcrumb',
    footerClaim: 'Your partner for modern building services, intelligent building systems and future-oriented energy solutions in Luxembourg and the Greater Region.',
    footerServices: 'Services', footerCompany: 'Company', footerService: 'Service', footerContact: 'Contact', footerSocial: 'Social media', footerLegal: 'Legal', legal: 'Legal notice', privacy: 'Privacy',
    cookies: 'This website uses no tracking cookies.', rights: 'All rights reserved.', subsidies: 'Subsidies', pv: 'Solar PV', fault: 'Report a fault',
    example: 'Example image', langName: 'English', langLabel: 'Language', mobileAll: 'All services', call: 'Call', skip: 'Skip to content',
    ctaBand: { title: 'What can we deliver for you?', text: ['Planning a new build, a refurbishment or an upgrade of your existing building services?', 'Tell us about your plans. Together we will find the right technical solution for your project.'], call: 'Call now' },
    steps: {
      eyebrow: 'Project process', title: 'From the first idea to the finished solution.', text: 'A clearly structured process creates transparency and lays the foundation for successful cooperation.',
      items: [
        ['Advice & analysis', 'We record your requirements, analyse the technical conditions and agree the goals of your project together.'],
        ['Planning & quotation', 'Based on your requirements, we develop a coordinated technical concept and prepare a transparent quotation.'],
        ['Coordination & execution', 'We coordinate the agreed services and carry out the technical work in line with the project’s specific requirements.'],
        ['Testing & handover', 'Once the work is complete, we carry out the required tests, documentation and handover of the agreed services.'],
        ['Maintenance & support', 'After completion we support you, if you wish, with maintenance, service and technical upgrades.'],
      ],
    },
  },
} as const;
