// Leistungsbereiche von MON-NET: 5 Hauptfachbereiche und 3 zusätzliche Bereiche. Texte je Sprache.
// Bilder: Beispielbilder bzw. Platzhalter, bis echte Projektfotos vorliegen.
import type { Lang, PageKey } from '../i18n';

type T = { title: string; short: string; claim: string; intro: string[]; items: string[]; tags: string; btn: string; seoTitle: string; seoDesc: string; who: { t: string; d: string }[]; faq: { q: string; a: string }[] };
export type Gewerk = { key: PageKey; n: string; icon: string; img: string | null; group: 'main' | 'extra'; text: Record<Lang, T> };

export const gewerke: Gewerk[] = [
 {
  "key": "elektro",
  "n": "01",
  "icon": "bolt",
  "img": "/img/fotos/elektro-unterverteilung-verdrahtung.webp",
  "group": "main",
  "text": {
   "de": {
    "title": "Elektrotechnik",
    "short": "Von der Elektroinstallation im Einfamilienhaus bis zur kompletten elektrotechnischen Ausstattung komplexer Gewerbe- und öffentlicher Gebäude. Wir übernehmen Installation, Prüfung, Inbetriebnahme und Dokumentation.",
    "claim": "Die Grundlage moderner Gebäude.",
    "intro": [
     "Elektrotechnik bildet die Grundlage moderner Gebäude. Wir realisieren leistungsfähige und zuverlässige Elektroinstallationen für Wohngebäude, Gewerbe, Industrie und öffentliche Einrichtungen.",
     "Unser Anspruch ist eine fachgerechte, sichere und zukunftsorientierte Umsetzung – vom ersten Planungsschritt bis zur dokumentierten Übergabe."
    ],
    "items": [
     "Elektroinstallationen",
     "Energieverteilungen",
     "Schalt- und Verteileranlagen",
     "Beleuchtungstechnik",
     "Gebäudeautomation",
     "Smart Home",
     "Sanierung und Modernisierung",
     "Prüfung und Dokumentation"
    ],
    "tags": "Installation · Verteilungen · Beleuchtung · Automation",
    "btn": "Elektrotechnik entdecken",
    "seoTitle": "Elektrotechnik & Elektroinstallation in Luxemburg",
    "seoDesc": "Elektroinstallationen, Energieverteilungen, Beleuchtung, Gebäudeautomation und Smart Home für Wohnbau, Gewerbe, Industrie und öffentliche Gebäude in Luxemburg.",
    "who": [
     {
      "t": "Privathaus",
      "d": "Neue Elektrik bei der Sanierung, zusätzliche Steckdosen oder ein neuer Zählerschrank."
     },
     {
      "t": "Gewerbe",
      "d": "Büros, Läden und Werkstätten, geplant für den Betrieb und erweiterbar."
     },
     {
      "t": "Hausverwaltung",
      "d": "Prüfungen, Reparaturen und Modernisierung in Wohnanlagen."
     }
    ],
    "faq": [
     {
      "q": "Wann sollte die Elektrik erneuert werden?",
      "a": "Spätestens bei einer Kernsanierung, wenn Sicherungen häufig auslösen oder wenn große Verbraucher wie Wärmepumpe oder Wallbox dazukommen. Bei einem Termin vor Ort sagen wir Ihnen, was nötig ist und was noch gut ist."
     },
     {
      "q": "Arbeiten Sie auch in bewohnten Häusern?",
      "a": "Ja. Wir planen die Arbeiten so, dass Sie möglichst wenig auf Strom verzichten müssen, und hinterlassen die Räume sauber."
     },
     {
      "q": "Bekomme ich eine Dokumentation?",
      "a": "Ja. Sie erhalten Pläne und Prüfprotokolle Ihrer Anlage, damit spätere Arbeiten einfach bleiben."
     }
    ]
   },
   "fr": {
    "title": "Installations électriques",
    "short": "De l’installation électrique d’une maison individuelle à l’équipement électrique complet de bâtiments tertiaires et publics complexes. Nous assurons l’installation, le contrôle, la mise en service et la documentation.",
    "claim": "Le socle des bâtiments modernes.",
    "intro": [
     "Les installations électriques constituent le socle de tout bâtiment moderne. Nous réalisons des installations performantes et fiables pour le résidentiel, le tertiaire, l’industrie et les bâtiments publics.",
     "Notre exigence : une exécution conforme, sûre et tournée vers l’avenir – de la première étape de conception jusqu’à la réception documentée."
    ],
    "items": [
     "Installations électriques",
     "Distribution d’énergie",
     "Tableaux et armoires électriques",
     "Éclairage",
     "Automatisation du bâtiment",
     "Maison intelligente",
     "Rénovation et modernisation",
     "Contrôle et documentation"
    ],
    "tags": "Installation · Distribution · Éclairage · Automatisation",
    "btn": "Découvrir l’électricité",
    "seoTitle": "Installations électriques au Luxembourg",
    "seoDesc": "Installations électriques, distribution d’énergie, éclairage, automatisation et maison intelligente pour le résidentiel, le tertiaire, l’industrie et les bâtiments publics au Luxembourg.",
    "who": [
     {
      "t": "Particuliers",
      "d": "Nouvelle électricité lors d’une rénovation, prises supplémentaires ou nouveau tableau."
     },
     {
      "t": "Professionnels",
      "d": "Bureaux, commerces et ateliers, pensés pour l’exploitation et évolutifs."
     },
     {
      "t": "Syndics",
      "d": "Contrôles, réparations et modernisation dans les résidences."
     }
    ],
    "faq": [
     {
      "q": "Quand faut-il renouveler l’électricité ?",
      "a": "Au plus tard lors d’une rénovation complète, si les disjoncteurs sautent souvent ou si de gros consommateurs comme une pompe à chaleur ou une borne s’ajoutent. Lors d’une visite, nous vous disons ce qui est nécessaire et ce qui est encore en bon état."
     },
     {
      "q": "Intervenez-vous dans des maisons habitées ?",
      "a": "Oui. Nous organisons les travaux pour limiter les coupures et laissons les pièces propres."
     },
     {
      "q": "Recevrai-je une documentation ?",
      "a": "Oui. Vous recevez les plans et les procès-verbaux de contrôle de votre installation."
     }
    ]
   },
   "en": {
    "title": "Electrical engineering",
    "short": "From the electrical installation of a single-family home to the complete electrical fit-out of complex commercial and public buildings. We handle installation, testing, commissioning and documentation.",
    "claim": "The foundation of modern buildings.",
    "intro": [
     "Electrical engineering is the foundation of every modern building. We deliver powerful, reliable electrical installations for residential, commercial, industrial and public buildings.",
     "Our standard is professional, safe and future-proof execution – from the first planning step to a documented handover."
    ],
    "items": [
     "Electrical installations",
     "Power distribution",
     "Switchgear and distribution boards",
     "Lighting technology",
     "Building automation",
     "Smart home",
     "Refurbishment and modernisation",
     "Testing and documentation"
    ],
    "tags": "Installation · Distribution · Lighting · Automation",
    "btn": "Explore electrical engineering",
    "seoTitle": "Electrical engineering & installation in Luxembourg",
    "seoDesc": "Electrical installations, power distribution, lighting, building automation and smart home for residential, commercial, industrial and public buildings in Luxembourg.",
    "who": [
     {
      "t": "Homeowners",
      "d": "New wiring during a renovation, extra sockets or a new consumer unit."
     },
     {
      "t": "Businesses",
      "d": "Offices, shops and workshops, planned for operation and ready to expand."
     },
     {
      "t": "Property managers",
      "d": "Inspections, repairs and upgrades in residential buildings."
     }
    ],
    "faq": [
     {
      "q": "When should the wiring be renewed?",
      "a": "At the latest during a full renovation, when breakers trip often, or when large loads such as a heat pump or wallbox are added. During a visit we tell you what is needed and what is still fine."
     },
     {
      "q": "Do you work in occupied homes?",
      "a": "Yes. We plan the work to keep power cuts short and leave the rooms clean."
     },
     {
      "q": "Will I get documentation?",
      "a": "Yes. You receive plans and test reports for your installation."
     }
    ]
   }
  }
 },
 {
  "key": "sicherheit",
  "n": "02",
  "icon": "shield",
  "img": "/img/fotos/ki/monnet-ki-03-sicherheit-kamera-zutritt.webp",
  "group": "main",
  "text": {
   "de": {
    "title": "Sicherheitstechnik",
    "short": "Wir schützen Menschen, Gebäude und Sachwerte mit individuell geplanten Sicherheitslösungen. Von der Zutrittskontrolle über Videoüberwachung bis zu Alarm- und Brandmeldeanlagen.",
    "claim": "Sicherheit beginnt mit einem durchdachten Konzept.",
    "intro": [
     "Sicherheit beginnt mit einem durchdachten Konzept. Wir entwickeln technische Sicherheitslösungen, die auf die individuellen Anforderungen Ihres Gebäudes abgestimmt sind.",
     "Unsere Systeme unterstützen den Schutz von Menschen, Gebäuden und Sachwerten und lassen sich in bestehende technische Infrastrukturen integrieren."
    ],
    "items": [
     "Einbruchmeldetechnik",
     "Alarmanlagen",
     "Brandmeldeanlagen",
     "Videoüberwachung",
     "Zutrittskontrollsysteme",
     "Türkommunikation",
     "Vernetzte Sicherheitssysteme"
    ],
    "tags": "Einbruchmeldung · Video · Zutritt · Türkommunikation",
    "btn": "Sicherheitstechnik entdecken",
    "seoTitle": "Sicherheitstechnik in Luxemburg: Alarm, Video, Zutritt",
    "seoDesc": "Einbruchmeldetechnik, Alarm- und Brandmeldeanlagen, Videoüberwachung, Zutrittskontrolle und Türkommunikation für private, gewerbliche und öffentliche Gebäude in Luxemburg.",
    "who": [
     {
      "t": "Privathaus",
      "d": "Alarmanlage, Kameras und Türsprechanlage, bequem per App bedienbar."
     },
     {
      "t": "Gewerbe",
      "d": "Zutritt für Mitarbeiter regeln, Lager und Gelände überwachen."
     },
     {
      "t": "Hausverwaltung",
      "d": "Klingel- und Zutrittsanlagen für Wohnanlagen und Tiefgaragen."
     }
    ],
    "faq": [
     {
      "q": "Darf ich mein Grundstück per Video überwachen?",
      "a": "Ja, das eigene Grundstück. Öffentliche Wege und Nachbargrundstücke dürfen nicht erfasst werden. Wir richten die Kameras entsprechend ein und weisen auf die Pflichten nach der DSGVO hin."
     },
     {
      "q": "Kann ich die Anlage per Handy steuern?",
      "a": "Ja. Die meisten Systeme, die wir einbauen, lassen sich per App scharf schalten und zeigen Kamerabilder unterwegs an."
     },
     {
      "q": "Lässt sich eine bestehende Anlage erweitern?",
      "a": "Oft ja. Wir prüfen vor Ort, ob Ihre vorhandene Technik weiter genutzt werden kann."
     }
    ]
   },
   "fr": {
    "title": "Systèmes de sécurité",
    "short": "Nous protégeons les personnes, les bâtiments et les biens avec des solutions de sécurité conçues sur mesure : contrôle d’accès, vidéosurveillance, systèmes d’alarme et détection incendie.",
    "claim": "La sécurité commence par un concept réfléchi.",
    "intro": [
     "La sécurité commence par un concept réfléchi. Nous concevons des solutions de sécurité techniques adaptées aux exigences propres à votre bâtiment.",
     "Nos systèmes contribuent à protéger les personnes, les bâtiments et les biens et s’intègrent dans les infrastructures techniques existantes."
    ],
    "items": [
     "Détection d’intrusion",
     "Systèmes d’alarme",
     "Détection incendie",
     "Vidéosurveillance",
     "Contrôle d’accès",
     "Interphonie et portiers",
     "Systèmes de sécurité en réseau"
    ],
    "tags": "Intrusion · Vidéo · Accès · Interphonie",
    "btn": "Découvrir la sécurité",
    "seoTitle": "Systèmes de sécurité au Luxembourg : alarme, vidéo, accès",
    "seoDesc": "Détection d’intrusion, alarmes, détection incendie, vidéosurveillance, contrôle d’accès et interphonie pour bâtiments privés, professionnels et publics au Luxembourg.",
    "who": [
     {
      "t": "Particuliers",
      "d": "Alarme, caméras et interphone, pilotables par application."
     },
     {
      "t": "Professionnels",
      "d": "Gérer l’accès du personnel, surveiller stocks et terrains."
     },
     {
      "t": "Syndics",
      "d": "Sonnettes et contrôle d’accès pour résidences et parkings."
     }
    ],
    "faq": [
     {
      "q": "Puis-je filmer mon terrain ?",
      "a": "Oui, votre propre terrain. La voie publique et les terrains voisins ne doivent pas être filmés. Nous orientons les caméras en conséquence et vous informons des obligations du RGPD."
     },
     {
      "q": "Puis-je piloter l’installation depuis mon téléphone ?",
      "a": "Oui. La plupart des systèmes que nous installons s’activent par application et affichent les images à distance."
     },
     {
      "q": "Une installation existante peut-elle être étendue ?",
      "a": "Souvent oui. Nous vérifions sur place ce qui peut être réutilisé."
     }
    ]
   },
   "en": {
    "title": "Security systems",
    "short": "We protect people, buildings and assets with individually planned security solutions – from access control and video surveillance to alarm and fire detection systems.",
    "claim": "Security starts with a well-thought-out concept.",
    "intro": [
     "Security starts with a well-thought-out concept. We develop technical security solutions tailored to the specific requirements of your building.",
     "Our systems help protect people, buildings and assets and can be integrated into existing technical infrastructure."
    ],
    "items": [
     "Intrusion detection",
     "Alarm systems",
     "Fire detection systems",
     "Video surveillance",
     "Access control systems",
     "Door communication",
     "Networked security systems"
    ],
    "tags": "Intrusion · Video · Access · Intercom",
    "btn": "Explore security systems",
    "seoTitle": "Security systems in Luxembourg: alarm, video, access",
    "seoDesc": "Intrusion detection, alarm and fire detection systems, video surveillance, access control and door communication for private, commercial and public buildings in Luxembourg.",
    "who": [
     {
      "t": "Homeowners",
      "d": "Alarm, cameras and intercom, easy to control by app."
     },
     {
      "t": "Businesses",
      "d": "Manage staff access, monitor stock and premises."
     },
     {
      "t": "Property managers",
      "d": "Door entry and access control for residential buildings and car parks."
     }
    ],
    "faq": [
     {
      "q": "May I film my property?",
      "a": "Yes, your own property. Public paths and neighbouring plots must not be recorded. We align the cameras accordingly and explain the GDPR obligations."
     },
     {
      "q": "Can I control the system from my phone?",
      "a": "Yes. Most systems we install can be armed by app and show camera images on the go."
     },
     {
      "q": "Can an existing system be extended?",
      "a": "Often yes. We check on site what can be reused."
     }
    ]
   }
  }
 },
 {
  "key": "it",
  "n": "03",
  "icon": "net",
  "img": "/img/fotos/it-netzwerkschrank-patchfelder.webp",
  "group": "main",
  "text": {
   "de": {
    "title": "IT & Kommunikation",
    "short": "Leistungsfähige Netzwerke bilden die Grundlage moderner Gebäude und Unternehmen. Wir realisieren strukturierte Datenverkabelungen, WLAN-Lösungen und zuverlässige IT-Infrastrukturen.",
    "claim": "Die digitale Grundlage Ihres Gebäudes.",
    "intro": [
     "Eine leistungsfähige digitale Infrastruktur ist die Grundlage moderner Gebäude und effizienter Geschäftsprozesse.",
     "Wir schaffen zuverlässige, strukturierte und skalierbare Netzwerklösungen für private, gewerbliche und öffentliche Anwendungen."
    ],
    "items": [
     "Strukturierte Datenverkabelung",
     "Netzwerktechnik",
     "Glasfasertechnik",
     "WLAN-Infrastruktur",
     "Telekommunikation",
     "Server- und Technikräume",
     "Vernetzung technischer Gebäudesysteme"
    ],
    "tags": "Verkabelung · Glasfaser · WLAN · Technikräume",
    "btn": "IT-Lösungen entdecken",
    "seoTitle": "Netzwerktechnik & IT-Infrastruktur in Luxemburg",
    "seoDesc": "Strukturierte Datenverkabelung, Glasfaser, WLAN, Telekommunikation sowie Server- und Technikräume für private, gewerbliche und öffentliche Gebäude in Luxemburg.",
    "who": [
     {
      "t": "Privathaus",
      "d": "WLAN ohne Funklöcher und Netzwerkdosen, wo Sie sie brauchen."
     },
     {
      "t": "Gewerbe",
      "d": "Büros, Praxen und Kanzleien mit stabilem Netzwerk und Telefonie."
     },
     {
      "t": "Rechenzentrum",
      "d": "Infrastruktur für Serverräume: Kühlung, Strom und Monitoring."
     }
    ],
    "faq": [
     {
      "q": "Warum ist mein WLAN in manchen Räumen so schwach?",
      "a": "Meist liegt es an Wänden, Decken oder einem falsch platzierten Router. Wir messen vor Ort und planen Zugangspunkte, die das ganze Haus abdecken."
     },
     {
      "q": "Lohnt sich eine Verkabelung noch?",
      "a": "Ja. Kabel sind schneller und stabiler als Funk und bleiben für viele Jahre die Grundlage, auch für gutes WLAN."
     },
     {
      "q": "Kümmern Sie sich auch um Computer und Software?",
      "a": "Unser Schwerpunkt ist die Infrastruktur: Verkabelung, Netzwerk, Telefonie und Serverräume."
     }
    ]
   },
   "fr": {
    "title": "Informatique et réseaux de communication",
    "short": "Des réseaux performants sont la base des bâtiments et des entreprises modernes. Nous réalisons des câblages structurés, des solutions Wi-Fi et des infrastructures informatiques fiables.",
    "claim": "Le socle numérique de votre bâtiment.",
    "intro": [
     "Une infrastructure numérique performante est la base des bâtiments modernes et de processus métier efficaces.",
     "Nous réalisons des réseaux fiables, structurés et évolutifs pour des applications privées, professionnelles et publiques."
    ],
    "items": [
     "Câblage structuré",
     "Équipements réseau",
     "Fibre optique",
     "Infrastructure Wi-Fi",
     "Télécommunications",
     "Salles serveurs et locaux techniques",
     "Mise en réseau des systèmes techniques du bâtiment"
    ],
    "tags": "Câblage · Fibre · Wi-Fi · Locaux techniques",
    "btn": "Découvrir nos solutions IT",
    "seoTitle": "Réseaux informatiques et câblage au Luxembourg",
    "seoDesc": "Câblage structuré, fibre optique, Wi-Fi, télécommunications, salles serveurs et locaux techniques pour bâtiments privés, professionnels et publics au Luxembourg.",
    "who": [
     {
      "t": "Particuliers",
      "d": "Un Wi-Fi sans zones mortes et des prises réseau là où il faut."
     },
     {
      "t": "Professionnels",
      "d": "Bureaux, cabinets et études avec réseau et téléphonie stables."
     },
     {
      "t": "Centre de données",
      "d": "Infrastructure pour salles serveurs : refroidissement, énergie et supervision."
     }
    ],
    "faq": [
     {
      "q": "Pourquoi mon Wi-Fi est-il faible dans certaines pièces ?",
      "a": "Souvent à cause des murs, des plafonds ou d’un routeur mal placé. Nous mesurons sur place et prévoyons des points d’accès couvrant toute la maison."
     },
     {
      "q": "Le câblage vaut-il encore la peine ?",
      "a": "Oui. Le câble est plus rapide et plus stable que le sans-fil et reste la base, y compris d’un bon Wi-Fi."
     },
     {
      "q": "Vous occupez-vous aussi des ordinateurs et logiciels ?",
      "a": "Notre spécialité est l’infrastructure : câblage, réseau, téléphonie et salles serveurs."
     }
    ]
   },
   "en": {
    "title": "IT & communication",
    "short": "High-performance networks are the foundation of modern buildings and businesses. We deliver structured cabling, Wi-Fi solutions and reliable IT infrastructure.",
    "claim": "The digital foundation of your building.",
    "intro": [
     "A powerful digital infrastructure is the foundation of modern buildings and efficient business processes.",
     "We create reliable, structured and scalable network solutions for private, commercial and public applications."
    ],
    "items": [
     "Structured data cabling",
     "Network technology",
     "Fibre optics",
     "Wi-Fi infrastructure",
     "Telecommunications",
     "Server and plant rooms",
     "Networking of building systems"
    ],
    "tags": "Cabling · Fibre · Wi-Fi · Plant rooms",
    "btn": "Explore IT solutions",
    "seoTitle": "Network technology & IT infrastructure in Luxembourg",
    "seoDesc": "Structured data cabling, fibre, Wi-Fi, telecommunications and server and plant rooms for private, commercial and public buildings in Luxembourg.",
    "who": [
     {
      "t": "Homeowners",
      "d": "Wi-Fi without dead spots and network sockets where you need them."
     },
     {
      "t": "Businesses",
      "d": "Offices, practices and firms with a stable network and telephony."
     },
     {
      "t": "Data centres",
      "d": "Server room infrastructure: cooling, power and monitoring."
     }
    ],
    "faq": [
     {
      "q": "Why is my Wi-Fi weak in some rooms?",
      "a": "Usually walls, ceilings or a badly placed router. We measure on site and plan access points that cover the whole house."
     },
     {
      "q": "Is cabling still worth it?",
      "a": "Yes. Cable is faster and more stable than wireless and remains the foundation, including for good Wi-Fi."
     },
     {
      "q": "Do you also handle computers and software?",
      "a": "Our focus is infrastructure: cabling, network, telephony and server rooms."
     }
    ]
   }
  }
 },
 {
  "key": "hkl",
  "n": "04",
  "icon": "house",
  "img": "/img/fotos/ki/monnet-ki-06-heizraum.webp",
  "group": "main",
  "text": {
   "de": {
    "title": "Heizung, Klima, Lüftung & Sanitär",
    "short": "Wir schaffen die technischen Voraussetzungen für ein angenehmes Raumklima, effiziente Wärmeversorgung und moderne Sanitäranlagen. Für Neubauten, Sanierungen und gewerbliche Immobilien.",
    "claim": "Komfort und verantwortungs\u00ADvoller Umgang mit Energie.",
    "intro": [
     "Effiziente Gebäudetechnik verbindet Komfort mit einem verantwortungsvollen Umgang mit Energie.",
     "Wir realisieren moderne technische Lösungen für ein angenehmes Raumklima, eine zuverlässige Wärmeversorgung und eine wirtschaftliche Nutzung von Gebäuden."
    ],
    "items": [
     "Heizungsanlagen",
     "Wärmepumpensysteme",
     "Klimatechnik",
     "Lüftungsanlagen",
     "Sanitärinstallationen",
     "Modernisierung bestehender Anlagen",
     "Technische Systemintegration"
    ],
    "tags": "Heizung · Klima · Lüftung · Sanitär",
    "btn": "Gebäudetechnik entdecken",
    "seoTitle": "Heizung, Klima, Lüftung & Sanitär in Luxemburg",
    "seoDesc": "Heizungsanlagen, Wärmepumpen, Klima- und Lüftungstechnik sowie Sanitärinstallationen für Neubau und Modernisierung in Luxemburg und der Großregion.",
    "who": [
     {
      "t": "Privathaus",
      "d": "Alte Öl- oder Gasheizung ersetzen, Klimaanlage fürs Schlafzimmer."
     },
     {
      "t": "Gewerbe",
      "d": "Klima für Büros und Läden, Lüftung für Werkstätten."
     },
     {
      "t": "Hausverwaltung",
      "d": "Zentrale Heizungsanlagen modernisieren und warten."
     }
    ],
    "faq": [
     {
      "q": "Meine Heizung ist über 20 Jahre alt. Was tun?",
      "a": "Dann lohnt sich ein Blick auf eine Wärmepumpe. In Luxemburg gibt es dafür einen hohen Klimabonus. Unter Wärmepumpe können Sie online einen Richtpreis berechnen."
     },
     {
      "q": "Ist eine Klimaanlage laut?",
      "a": "Moderne Innengeräte sind im Schlafbetrieb kaum zu hören. Das Außengerät planen wir so, dass es weder Sie noch die Nachbarn stört."
     },
     {
      "q": "Brauche ich eine Lüftungsanlage?",
      "a": "Bei gut gedämmten Häusern oft ja, damit die Luft frisch bleibt und kein Schimmel entsteht. Wir beraten Sie dazu."
     },
     {
      "q": "Übernehmen Sie auch Sanitärarbeiten?",
      "a": "Ja. Sanitärinstallationen gehören zu unserem Leistungsbereich Heizung, Klima, Lüftung & Sanitär. So kommen Wärme, Wasser und Lüftung aus einer abgestimmten Planung."
     }
    ]
   },
   "fr": {
    "title": "Chauffage, climatisation, ventilation et sanitaire",
    "short": "Nous créons les conditions techniques d’un climat intérieur agréable, d’un chauffage efficace et d’installations sanitaires modernes. Pour la construction neuve, la rénovation et l’immobilier professionnel.",
    "claim": "Confort et usage responsable de l’énergie.",
    "intro": [
     "Des techniques du bâtiment efficaces allient confort et usage responsable de l’énergie.",
     "Nous réalisons des solutions modernes pour un climat intérieur agréable, un approvisionnement en chaleur fiable et une exploitation économique des bâtiments."
    ],
    "items": [
     "Installations de chauffage",
     "Systèmes de pompes à chaleur",
     "Climatisation",
     "Installations de ventilation",
     "Installations sanitaires",
     "Modernisation d’installations existantes",
     "Intégration des systèmes techniques"
    ],
    "tags": "Chauffage · Climatisation · Ventilation · Sanitaire",
    "btn": "Découvrir le génie climatique",
    "seoTitle": "Chauffage, climatisation, ventilation et sanitaire au Luxembourg",
    "seoDesc": "Chauffage, pompes à chaleur, climatisation, ventilation et installations sanitaires pour construction neuve et rénovation au Luxembourg et dans la Grande Région.",
    "who": [
     {
      "t": "Particuliers",
      "d": "Remplacer un vieux chauffage au mazout ou au gaz, climatiser la chambre."
     },
     {
      "t": "Professionnels",
      "d": "Climatisation pour bureaux et commerces, ventilation pour ateliers."
     },
     {
      "t": "Syndics",
      "d": "Moderniser et entretenir les chaufferies collectives."
     }
    ],
    "faq": [
     {
      "q": "Mon chauffage a plus de 20 ans. Que faire ?",
      "a": "C’est le bon moment pour envisager une pompe à chaleur. Au Luxembourg, le Klimabonus est élevé. Sous Pompe à chaleur, vous pouvez calculer un prix indicatif en ligne."
     },
     {
      "q": "Une climatisation est-elle bruyante ?",
      "a": "Les unités intérieures modernes sont presque inaudibles en mode nuit. Nous plaçons l’unité extérieure de façon à ne gêner ni vous ni vos voisins."
     },
     {
      "q": "Ai-je besoin d’une ventilation ?",
      "a": "Dans une maison bien isolée, souvent oui, pour garder un air sain et éviter les moisissures. Nous vous conseillons."
     },
     {
      "q": "Réalisez-vous aussi les travaux sanitaires ?",
      "a": "Oui. Les installations sanitaires font partie de notre domaine chauffage, climatisation, ventilation et sanitaire. Chaleur, eau et ventilation sont ainsi conçues ensemble."
     }
    ]
   },
   "en": {
    "title": "Heating, cooling, ventilation & plumbing",
    "short": "We create the technical basis for a comfortable indoor climate, efficient heating and modern sanitary installations – for new builds, refurbishments and commercial properties.",
    "claim": "Comfort and a responsible use of energy.",
    "intro": [
     "Efficient building services combine comfort with a responsible use of energy.",
     "We deliver modern technical solutions for a pleasant indoor climate, a reliable heat supply and the economical operation of buildings."
    ],
    "items": [
     "Heating systems",
     "Heat pump systems",
     "Air conditioning",
     "Ventilation systems",
     "Plumbing installations",
     "Modernisation of existing systems",
     "Technical system integration"
    ],
    "tags": "Heating · Cooling · Ventilation · Plumbing",
    "btn": "Explore building services",
    "seoTitle": "Heating, cooling, ventilation & plumbing in Luxembourg",
    "seoDesc": "Heating systems, heat pumps, air conditioning, ventilation and plumbing for new builds and refurbishments in Luxembourg and the Greater Region.",
    "who": [
     {
      "t": "Homeowners",
      "d": "Replace an old oil or gas boiler, cool the bedroom."
     },
     {
      "t": "Businesses",
      "d": "Cooling for offices and shops, ventilation for workshops."
     },
     {
      "t": "Property managers",
      "d": "Upgrade and maintain central heating plants."
     }
    ],
    "faq": [
     {
      "q": "My heating is over 20 years old. What now?",
      "a": "It is worth looking at a heat pump. Luxembourg offers a generous Klimabonus. Under Heat pump you can calculate a guide price online."
     },
     {
      "q": "Is air conditioning noisy?",
      "a": "Modern indoor units are barely audible in night mode. We place the outdoor unit so that it bothers neither you nor your neighbours."
     },
     {
      "q": "Do I need a ventilation system?",
      "a": "In well-insulated houses often yes, to keep the air fresh and prevent mould. We will advise you."
     },
     {
      "q": "Do you also handle plumbing work?",
      "a": "Yes. Plumbing installations are part of our heating, cooling, ventilation and plumbing services, so heat, water and ventilation are planned together."
     }
    ]
   }
  }
 },
 {
  "key": "erneuerbar",
  "n": "05",
  "icon": "sun",
  "img": "/img/fotos/pv-dachanlage.webp",
  "group": "main",
  "text": {
   "de": {
    "title": "Erneuerbare Energien",
    "short": "Nutzen Sie die Möglichkeiten moderner Energietechnik. Wir verbinden Photovoltaik, Wärmepumpen, Batteriespeicher und Ladeinfrastruktur zu einem auf Ihr Gebäude abgestimmten Energiesystem.",
    "claim": "Die Energieversorgung von morgen beginnt heute.",
    "intro": [
     "Die Energieversorgung von morgen beginnt mit intelligenten Entscheidungen von heute.",
     "MON-NET entwickelt individuelle Energielösungen, die moderne Technologien miteinander verbinden und einen effizienten, nachhaltigen Gebäudebetrieb unterstützen."
    ],
    "items": [
     "Photovoltaikanlagen",
     "Wärmepumpen",
     "Batteriespeichersysteme",
     "Ladeinfrastruktur für Elektrofahrzeuge",
     "Wallboxen",
     "Energiemanagement",
     "Eigenverbrauchsoptimierung",
     "Unterstützung bei Fördermöglichkeiten"
    ],
    "tags": "Photovoltaik · Wärmepumpen · Speicher · Ladeinfrastruktur",
    "btn": "Energielösungen entdecken",
    "seoTitle": "Photovoltaik & Wärmepumpe in Luxemburg",
    "seoDesc": "Photovoltaikanlagen, Wärmepumpen, Batteriespeicher, Wallboxen und Energiemanagement in Luxemburg, inklusive Unterstützung beim Klimabonus.",
    "who": [
     {
      "t": "Privathaus",
      "d": "Ölheizung durch Wärmepumpe ersetzen, Strom vom eigenen Dach."
     },
     {
      "t": "Gewerbe",
      "d": "PV auf Hallendächern, Ladepunkte für die Firmenflotte."
     },
     {
      "t": "Neubau",
      "d": "Wärmepumpe, PV und Speicher von Anfang an aufeinander abgestimmt."
     }
    ],
    "faq": [
     {
      "q": "Funktioniert eine Wärmepumpe auch im Altbau?",
      "a": "In vielen Fällen ja, auch mit Heizkörpern. Entscheidend sind die Vorlauftemperatur und der Zustand des Hauses. Das prüfen wir bei der Besichtigung."
     },
     {
      "q": "Wie viel Förderung bekomme ich?",
      "a": "Für den Ersatz einer Öl-, Gas- oder Elektroheizung durch eine Luft-Wasser-Wärmepumpe im Einfamilienhaus gibt es derzeit bis zu 12.000 € Klimabonus. Details finden Sie auf unserer Förderseite."
     },
     {
      "q": "Lohnt sich ein Batteriespeicher?",
      "a": "Das hängt davon ab, wann Sie Strom verbrauchen. Wir rechnen es für Ihr Haus durch, bevor Sie sich entscheiden."
     }
    ]
   },
   "fr": {
    "title": "Énergies renouvelables",
    "short": "Profitez des possibilités des techniques énergétiques modernes. Nous associons photovoltaïque, pompes à chaleur, batteries de stockage et bornes de recharge en un système énergétique adapté à votre bâtiment.",
    "claim": "L’énergie de demain commence aujourd’hui.",
    "intro": [
     "L’approvisionnement énergétique de demain commence par des décisions intelligentes aujourd’hui.",
     "MON-NET conçoit des solutions énergétiques sur mesure qui associent des technologies modernes et favorisent une exploitation efficace et durable du bâtiment."
    ],
    "items": [
     "Installations photovoltaïques",
     "Pompes à chaleur",
     "Systèmes de stockage par batterie",
     "Infrastructure de recharge pour véhicules électriques",
     "Bornes de recharge murales",
     "Gestion de l’énergie",
     "Optimisation de l’autoconsommation",
     "Accompagnement pour les aides"
    ],
    "tags": "Photovoltaïque · Pompes à chaleur · Stockage · Recharge",
    "btn": "Découvrir nos solutions énergétiques",
    "seoTitle": "Photovoltaïque et pompe à chaleur au Luxembourg",
    "seoDesc": "Installations photovoltaïques, pompes à chaleur, batteries, bornes de recharge et gestion de l’énergie au Luxembourg, avec accompagnement pour le Klimabonus.",
    "who": [
     {
      "t": "Particuliers",
      "d": "Remplacer le mazout par une pompe à chaleur, produire votre électricité."
     },
     {
      "t": "Professionnels",
      "d": "PV sur toitures de halls, bornes pour la flotte de l’entreprise."
     },
     {
      "t": "Construction neuve",
      "d": "Pompe à chaleur, PV et stockage pensés ensemble dès le départ."
     }
    ],
    "faq": [
     {
      "q": "Une pompe à chaleur fonctionne-t-elle dans l’ancien ?",
      "a": "Dans de nombreux cas oui, même avec des radiateurs. La température de départ et l’état de la maison sont décisifs. Nous le vérifions lors de la visite."
     },
     {
      "q": "Quelle aide puis-je obtenir ?",
      "a": "Pour le remplacement d’un chauffage au mazout, au gaz ou électrique par une pompe à chaleur air-eau dans une maison unifamiliale, le Klimabonus atteint actuellement 12 000 €. Détails sur notre page Aides."
     },
     {
      "q": "Une batterie est-elle rentable ?",
      "a": "Cela dépend de quand vous consommez. Nous faisons le calcul pour votre maison avant que vous ne décidiez."
     }
    ]
   },
   "en": {
    "title": "Renewable energy",
    "short": "Make the most of modern energy technology. We combine photovoltaics, heat pumps, battery storage and EV charging into an energy system tailored to your building.",
    "claim": "Tomorrow’s energy supply starts today.",
    "intro": [
     "Tomorrow’s energy supply starts with smart decisions today.",
     "MON-NET develops tailored energy solutions that connect modern technologies and support efficient, sustainable building operation."
    ],
    "items": [
     "Solar PV systems",
     "Heat pumps",
     "Battery storage systems",
     "Charging infrastructure for electric vehicles",
     "Wallboxes",
     "Energy management",
     "Self-consumption optimisation",
     "Support with subsidies"
    ],
    "tags": "Solar PV · Heat pumps · Storage · Charging",
    "btn": "Explore energy solutions",
    "seoTitle": "Solar PV & heat pumps in Luxembourg",
    "seoDesc": "Solar PV systems, heat pumps, battery storage, wallboxes and energy management in Luxembourg, including support with the Klimabonus.",
    "who": [
     {
      "t": "Homeowners",
      "d": "Replace oil heating with a heat pump, generate your own power."
     },
     {
      "t": "Businesses",
      "d": "Solar on hall roofs, charging points for the company fleet."
     },
     {
      "t": "New builds",
      "d": "Heat pump, solar and storage designed together from day one."
     }
    ],
    "faq": [
     {
      "q": "Does a heat pump work in an older house?",
      "a": "In many cases yes, even with radiators. The flow temperature and the condition of the house are what matter. We check this during the visit."
     },
     {
      "q": "How much subsidy can I get?",
      "a": "Replacing oil, gas or electric heating with an air-to-water heat pump in a single-family house currently qualifies for up to €12,000 Klimabonus. Details on our subsidies page."
     },
     {
      "q": "Is battery storage worth it?",
      "a": "It depends on when you use electricity. We calculate it for your house before you decide."
     }
    ]
   }
  }
 },
 {
  "key": "wartung",
  "n": "06",
  "icon": "wrench",
  "img": "/img/fotos/firmenwagen-neubau-seite.webp",
  "group": "extra",
  "text": {
   "de": {
    "title": "Wartung & Service",
    "short": "Regelmäßige Wartung und fachgerechte Instandhaltung unterstützen die Betriebssicherheit und Lebensdauer Ihrer technischen Anlagen.",
    "claim": "Betriebssicherheit über viele Jahre.",
    "intro": [
     "Zuverlässige technische Anlagen benötigen regelmäßige Betreuung. Wir unterstützen Sie mit Wartungsarbeiten, technischen Prüfungen, Instandhaltung und der Behebung von Störungen.",
     "Unser Ziel ist es, die Betriebssicherheit und langfristige Funktionsfähigkeit Ihrer technischen Anlagen zu unterstützen."
    ],
    "items": [
     "Regelmäßige Wartung technischer Anlagen",
     "Technische Prüfungen und Protokolle",
     "Instandhaltung und Reparaturen",
     "Behebung von Störungen",
     "Heizung, Wärmepumpe, Klima und Lüftung",
     "Elektro- und Sicherheitstechnik"
    ],
    "tags": "Wartung · Prüfung · Instandhaltung · Störungen",
    "btn": "Mehr über Wartung & Service",
    "seoTitle": "Wartung & Service für Gebäudetechnik in Luxemburg",
    "seoDesc": "Wartung, technische Prüfungen, Instandhaltung und Störungsbehebung für Heizung, Wärmepumpe, Klima, Lüftung, Elektro- und Sicherheitstechnik in Luxemburg.",
    "who": [
     {
      "t": "Eigentümer",
      "d": "Regelmäßige Wartung für Heizung, Wärmepumpe und Haustechnik."
     },
     {
      "t": "Gewerbe",
      "d": "Planbare Wartungstermine, damit der Betrieb ungestört weiterläuft."
     },
     {
      "t": "Hausverwaltungen",
      "d": "Prüfungen und Instandhaltung für gemeinschaftliche Anlagen."
     }
    ],
    "faq": [
     {
      "q": "Warten Sie auch Anlagen, die Sie nicht selbst eingebaut haben?",
      "a": "Sprechen Sie uns an. Wir prüfen vorab, ob wir die Anlage fachgerecht betreuen können."
     },
     {
      "q": "Wie melde ich eine Störung?",
      "a": "Am schnellsten telefonisch unter +352 20 211 466 oder über das Kontaktformular."
     }
    ]
   },
   "fr": {
    "title": "Maintenance et services",
    "short": "Un entretien régulier et une maintenance dans les règles de l’art contribuent à la sécurité de fonctionnement et à la durée de vie de vos installations.",
    "claim": "La fiabilité d’exploitation sur la durée.",
    "intro": [
     "Des installations techniques fiables demandent un suivi régulier. Nous vous accompagnons avec des travaux de maintenance, des contrôles techniques, l’entretien et le dépannage.",
     "Notre objectif : contribuer à la sécurité d’exploitation et au bon fonctionnement durable de vos installations techniques."
    ],
    "items": [
     "Maintenance régulière des installations",
     "Contrôles techniques et procès-verbaux",
     "Entretien et réparations",
     "Dépannage",
     "Chauffage, pompe à chaleur, climatisation et ventilation",
     "Installations électriques et systèmes de sécurité"
    ],
    "tags": "Maintenance · Contrôle · Entretien · Dépannage",
    "btn": "En savoir plus sur la maintenance",
    "seoTitle": "Maintenance des techniques du bâtiment au Luxembourg",
    "seoDesc": "Maintenance, contrôles techniques, entretien et dépannage du chauffage, des pompes à chaleur, de la climatisation, de la ventilation, de l’électricité et de la sécurité au Luxembourg.",
    "who": [
     {
      "t": "Propriétaires",
      "d": "Entretien régulier du chauffage, de la pompe à chaleur et des équipements."
     },
     {
      "t": "Professionnels",
      "d": "Des interventions planifiées pour une activité sans interruption."
     },
     {
      "t": "Syndics",
      "d": "Contrôles et entretien des installations communes."
     }
    ],
    "faq": [
     {
      "q": "Entretenez-vous aussi des installations que vous n’avez pas posées ?",
      "a": "Contactez-nous. Nous vérifions au préalable si nous pouvons assurer un suivi conforme."
     },
     {
      "q": "Comment signaler une panne ?",
      "a": "Le plus rapidement par téléphone au +352 20 211 466 ou via le formulaire de contact."
     }
    ]
   },
   "en": {
    "title": "Maintenance & service",
    "short": "Regular servicing and professional maintenance support the operational safety and service life of your technical installations.",
    "claim": "Operational reliability for years to come.",
    "intro": [
     "Reliable technical systems need regular care. We support you with maintenance, technical inspections, upkeep and fault repair.",
     "Our aim is to support the operational safety and long-term performance of your technical systems."
    ],
    "items": [
     "Regular maintenance of technical systems",
     "Technical inspections and reports",
     "Upkeep and repairs",
     "Fault repair",
     "Heating, heat pumps, cooling and ventilation",
     "Electrical and security systems"
    ],
    "tags": "Maintenance · Inspection · Upkeep · Faults",
    "btn": "More about maintenance & service",
    "seoTitle": "Building services maintenance in Luxembourg",
    "seoDesc": "Maintenance, technical inspections, upkeep and fault repair for heating, heat pumps, cooling, ventilation, electrical and security systems in Luxembourg.",
    "who": [
     {
      "t": "Owners",
      "d": "Regular maintenance for heating, heat pumps and building systems."
     },
     {
      "t": "Businesses",
      "d": "Scheduled maintenance so operations keep running."
     },
     {
      "t": "Property managers",
      "d": "Inspections and upkeep of shared installations."
     }
    ],
    "faq": [
     {
      "q": "Do you also maintain systems you did not install?",
      "a": "Get in touch. We check beforehand whether we can look after the system properly."
     },
     {
      "q": "How do I report a fault?",
      "a": "Fastest by phone on +352 20 211 466 or via the contact form."
     }
    ]
   }
  }
 },
 {
  "key": "fm",
  "n": "07",
  "icon": "building",
  "img": "/img/fotos/team-firmenwagen-zwei.webp",
  "group": "extra",
  "text": {
   "de": {
    "title": "Facility Management",
    "short": "Wir unterstützen Eigentümer und Betreiber bei der technischen Betreuung ihrer Immobilien und koordinieren die erforderlichen Wartungs- und Instandhaltungsmaßnahmen.",
    "claim": "Zuverlässiger Betrieb, langfristiger Werterhalt.",
    "intro": [
     "Wir unterstützen Eigentümer und Betreiber bei der technischen Betreuung ihrer Immobilien.",
     "Durch koordinierte Dienstleistungen und strukturierte Instandhaltungsmaßnahmen tragen wir zum zuverlässigen Betrieb und langfristigen Werterhalt von Gebäuden bei."
    ],
    "items": [
     "Technische Betreuung von Gebäuden",
     "Koordination von Wartung und Prüfungen",
     "Strukturierte Instandhaltung",
     "Kleinreparaturen",
     "Dokumentation und Fristenüberwachung",
     "Ein fester Ansprechpartner"
    ],
    "tags": "Betreuung · Instandhaltung · Koordination",
    "btn": "Mehr über Facility Management",
    "seoTitle": "Technisches Facility Management in Luxemburg",
    "seoDesc": "Technische Betreuung von Immobilien in Luxemburg: koordinierte Wartung, Prüfungen und Instandhaltung für Eigentümer, Betreiber und Hausverwaltungen.",
    "who": [
     {
      "t": "Eigentümer",
      "d": "Technische Betreuung für Wohn- und Gewerbeimmobilien."
     },
     {
      "t": "Betreiber",
      "d": "Koordinierte Leistungen für einen störungsfreien Betrieb."
     },
     {
      "t": "Hausverwaltungen",
      "d": "Ein Ansprechpartner für die Technik mehrerer Objekte."
     }
    ],
    "faq": [
     {
      "q": "Welche Gebäude betreuen Sie?",
      "a": "Wohn- und Gewerbeimmobilien in Luxemburg. Den genauen Umfang stimmen wir mit Ihnen ab."
     },
     {
      "q": "Kann der Umfang angepasst werden?",
      "a": "Ja. Wir legen gemeinsam fest, welche Anlagen und Leistungen betreut werden."
     }
    ]
   },
   "fr": {
    "title": "Facility management",
    "short": "Nous accompagnons propriétaires et exploitants dans la gestion technique de leurs immeubles et coordonnons les travaux d’entretien et de maintenance nécessaires.",
    "claim": "Exploitation fiable, valeur préservée.",
    "intro": [
     "Nous accompagnons propriétaires et exploitants dans le suivi technique de leurs biens immobiliers.",
     "Grâce à des prestations coordonnées et à une maintenance structurée, nous contribuons à une exploitation fiable et à la préservation durable de la valeur des bâtiments."
    ],
    "items": [
     "Suivi technique des bâtiments",
     "Coordination de la maintenance et des contrôles",
     "Maintenance structurée",
     "Petites réparations",
     "Documentation et suivi des échéances",
     "Un interlocuteur attitré"
    ],
    "tags": "Suivi · Maintenance · Coordination",
    "btn": "En savoir plus sur le facility management",
    "seoTitle": "Facility management technique au Luxembourg",
    "seoDesc": "Suivi technique des biens immobiliers au Luxembourg : maintenance, contrôles et entretien coordonnés pour propriétaires, exploitants et syndics.",
    "who": [
     {
      "t": "Propriétaires",
      "d": "Suivi technique des immeubles résidentiels et professionnels."
     },
     {
      "t": "Exploitants",
      "d": "Des prestations coordonnées pour une exploitation sans interruption."
     },
     {
      "t": "Syndics",
      "d": "Un interlocuteur pour la technique de plusieurs immeubles."
     }
    ],
    "faq": [
     {
      "q": "Quels bâtiments prenez-vous en charge ?",
      "a": "Des biens résidentiels et professionnels au Luxembourg. Nous définissons le périmètre exact avec vous."
     },
     {
      "q": "Le périmètre peut-il être adapté ?",
      "a": "Oui. Nous définissons ensemble les installations et prestations concernées."
     }
    ]
   },
   "en": {
    "title": "Facility management",
    "short": "We support owners and operators with the technical management of their properties and coordinate the necessary servicing and maintenance work.",
    "claim": "Reliable operation, lasting value.",
    "intro": [
     "We support owners and operators with the technical care of their properties.",
     "Through coordinated services and structured maintenance we contribute to reliable operation and the long-term value of buildings."
    ],
    "items": [
     "Technical care of buildings",
     "Coordination of maintenance and inspections",
     "Structured maintenance",
     "Minor repairs",
     "Documentation and deadline tracking",
     "One dedicated contact"
    ],
    "tags": "Care · Maintenance · Coordination",
    "btn": "More about facility management",
    "seoTitle": "Technical facility management in Luxembourg",
    "seoDesc": "Technical property care in Luxembourg: coordinated maintenance, inspections and upkeep for owners, operators and property managers.",
    "who": [
     {
      "t": "Owners",
      "d": "Technical care for residential and commercial properties."
     },
     {
      "t": "Operators",
      "d": "Coordinated services for uninterrupted operation."
     },
     {
      "t": "Property managers",
      "d": "One contact for the technology of several buildings."
     }
    ],
    "faq": [
     {
      "q": "Which buildings do you look after?",
      "a": "Residential and commercial properties in Luxembourg. We agree the exact scope with you."
     },
     {
      "q": "Can the scope be adjusted?",
      "a": "Yes. We define together which systems and services are covered."
     }
    ]
   }
  }
 }
];

export const hauptbereiche = gewerke.filter((g) => g.group === 'main');
export const zusatzbereiche = gewerke.filter((g) => g.group === 'extra');
export const getGewerk = (key: PageKey) => gewerke.find((g) => g.key === key)!;
