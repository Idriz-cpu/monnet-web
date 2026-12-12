// Die fünf Gewerke von MON-NET. Texte je Sprache. Bilder: Platzhalter, bis echte Projektfotos vorliegen.
import type { Lang, PageKey } from '../i18n';

type T = { title: string; short: string; claim: string; intro: string; items: string[]; tags: string; who: { t: string; d: string }[]; faq: { q: string; a: string }[] };
export type Gewerk = { key: PageKey; n: string; icon: 'bolt' | 'shield' | 'net' | 'house' | 'sun'; img?: string; text: Record<Lang, T> };

export const gewerke: Gewerk[] = [
  {
    key: 'elektro', n: '01', icon: 'bolt', img: '/img/elektrotechnik.jpg',
    text: {
      de: {
        title: 'Elektrotechnik', short: 'Elektroinstallation für Neubau, Sanierung und Gewerbe, normgerecht geplant und dokumentiert.',
        claim: 'Strom, auf den Sie sich verlassen können.',
        intro: 'Ob Einfamilienhaus, Büro oder Werkstatt: Wir planen und installieren Ihre Elektrotechnik so, dass sie sicher ist, mitwächst und sauber dokumentiert ist. Auch für spätere Erweiterungen wie Wallbox, Wärmepumpe oder Photovoltaik.',
        items: ['Elektroinstallation in Neubau und Sanierung', 'Unterverteilungen und Zählerschränke', 'Beleuchtung innen und außen, auch mit LED-Umrüstung', 'Smart Home und Gebäudesteuerung', 'Prüfung und Dokumentation bestehender Anlagen', 'Anschluss von Wallbox, Wärmepumpe und PV-Anlage'],
        tags: 'Installation · Verteilungen · Beleuchtung · Smart Home',
        who: [{ t: 'Privathaus', d: 'Neue Elektrik bei der Sanierung, zusätzliche Steckdosen oder ein neuer Zählerschrank.' }, { t: 'Gewerbe', d: 'Büros, Läden und Werkstätten, geplant für den Betrieb und erweiterbar.' }, { t: 'Hausverwaltung', d: 'Prüfungen, Reparaturen und Modernisierung in Wohnanlagen.' }],
        faq: [{ q: 'Wann sollte die Elektrik erneuert werden?', a: 'Spätestens bei einer Kernsanierung, wenn Sicherungen häufig auslösen oder wenn große Verbraucher wie Wärmepumpe oder Wallbox dazukommen. Bei einem Termin vor Ort sagen wir Ihnen, was nötig ist und was noch gut ist.' }, { q: 'Arbeiten Sie auch in bewohnten Häusern?', a: 'Ja. Wir planen die Arbeiten so, dass Sie möglichst wenig auf Strom verzichten müssen, und hinterlassen die Räume sauber.' }, { q: 'Bekomme ich eine Dokumentation?', a: 'Ja. Sie erhalten Pläne und Prüfprotokolle Ihrer Anlage, damit spätere Arbeiten einfach bleiben.' }],
      },
      fr: {
        title: 'Électricité', short: 'Installations électriques pour le neuf, la rénovation et les locaux professionnels, conformes aux normes et documentées.',
        claim: 'Une électricité sur laquelle vous pouvez compter.',
        intro: 'Maison individuelle, bureau ou atelier : nous concevons et installons votre électricité pour qu’elle soit sûre, évolutive et bien documentée. Y compris pour les extensions futures comme une borne de recharge, une pompe à chaleur ou une installation photovoltaïque.',
        items: ['Installation électrique dans le neuf et la rénovation', 'Tableaux divisionnaires et armoires de comptage', 'Éclairage intérieur et extérieur, y compris passage au LED', 'Maison connectée et gestion technique du bâtiment', 'Contrôle et documentation d’installations existantes', 'Raccordement de bornes de recharge, pompes à chaleur et installations PV'],
        tags: 'Installation · Tableaux · Éclairage · Maison connectée',
        who: [{ t: 'Particuliers', d: 'Nouvelle électricité lors d’une rénovation, prises supplémentaires ou nouveau tableau.' }, { t: 'Professionnels', d: 'Bureaux, commerces et ateliers, pensés pour l’exploitation et évolutifs.' }, { t: 'Syndics', d: 'Contrôles, réparations et modernisation dans les résidences.' }],
        faq: [{ q: 'Quand faut-il renouveler l’électricité ?', a: 'Au plus tard lors d’une rénovation complète, si les disjoncteurs sautent souvent ou si de gros consommateurs comme une pompe à chaleur ou une borne s’ajoutent. Lors d’une visite, nous vous disons ce qui est nécessaire et ce qui est encore en bon état.' }, { q: 'Intervenez-vous dans des maisons habitées ?', a: 'Oui. Nous organisons les travaux pour limiter les coupures et laissons les pièces propres.' }, { q: 'Recevrai-je une documentation ?', a: 'Oui. Vous recevez les plans et les procès-verbaux de contrôle de votre installation.' }],
      },
      en: {
        title: 'Electrical', short: 'Electrical installations for new builds, renovations and businesses, planned to standard and fully documented.',
        claim: 'Power you can rely on.',
        intro: 'Family home, office or workshop: we plan and install your electrical system so that it is safe, ready to grow and properly documented. Including later additions such as a wallbox, heat pump or solar system.',
        items: ['Electrical installation in new builds and renovations', 'Sub-distribution boards and meter cabinets', 'Indoor and outdoor lighting, including LED upgrades', 'Smart home and building control', 'Inspection and documentation of existing systems', 'Connection of wallboxes, heat pumps and solar systems'],
        tags: 'Installation · Distribution · Lighting · Smart home',
        who: [{ t: 'Homeowners', d: 'New wiring during a renovation, extra sockets or a new consumer unit.' }, { t: 'Businesses', d: 'Offices, shops and workshops, planned for operation and ready to expand.' }, { t: 'Property managers', d: 'Inspections, repairs and upgrades in residential buildings.' }],
        faq: [{ q: 'When should the wiring be renewed?', a: 'At the latest during a full renovation, when breakers trip often, or when large loads such as a heat pump or wallbox are added. During a visit we tell you what is needed and what is still fine.' }, { q: 'Do you work in occupied homes?', a: 'Yes. We plan the work to keep power cuts short and leave the rooms clean.' }, { q: 'Will I get documentation?', a: 'Yes. You receive plans and test reports for your installation.' }],
      },
    },
  },
  {
    key: 'sicherheit', n: '02', icon: 'shield',
    text: {
      de: {
        title: 'Sicherheitstechnik', short: 'Schutz für Menschen und Werte, abgestimmt auf Ihr Objekt.',
        claim: 'Sicherheit, die zu Ihrem Gebäude passt.',
        intro: 'Wir analysieren, wo Ihr Gebäude verwundbar ist, und bauen ein System, das wirklich schützt und im Alltag einfach zu bedienen ist. Vom Einfamilienhaus bis zum Firmengelände.',
        items: ['Alarmanlagen mit Benachrichtigung aufs Handy', 'Videoüberwachung innen und außen', 'Zutrittskontrolle mit Karte, Code oder App', 'Gegensprechanlagen und Türkommunikation', 'Rauch- und Brandmelder', 'Wartung und Erweiterung bestehender Anlagen'],
        tags: 'Alarm · Video · Zutritt · Türkommunikation',
        who: [{ t: 'Privathaus', d: 'Alarmanlage, Kameras und Türsprechanlage, bequem per App bedienbar.' }, { t: 'Gewerbe', d: 'Zutritt für Mitarbeiter regeln, Lager und Gelände überwachen.' }, { t: 'Hausverwaltung', d: 'Klingel- und Zutrittsanlagen für Wohnanlagen und Tiefgaragen.' }],
        faq: [{ q: 'Darf ich mein Grundstück per Video überwachen?', a: 'Ja, das eigene Grundstück. Öffentliche Wege und Nachbargrundstücke dürfen nicht erfasst werden. Wir richten die Kameras entsprechend ein und weisen auf die Pflichten nach der DSGVO hin.' }, { q: 'Kann ich die Anlage per Handy steuern?', a: 'Ja. Die meisten Systeme, die wir einbauen, lassen sich per App scharf schalten und zeigen Kamerabilder unterwegs an.' }, { q: 'Lässt sich eine bestehende Anlage erweitern?', a: 'Oft ja. Wir prüfen vor Ort, ob Ihre vorhandene Technik weiter genutzt werden kann.' }],
      },
      fr: {
        title: 'Sécurité', short: 'Protéger les personnes et les biens, sur mesure pour votre bâtiment.',
        claim: 'Une sécurité adaptée à votre bâtiment.',
        intro: 'Nous analysons les points faibles de votre bâtiment et installons un système qui protège réellement et reste simple à utiliser au quotidien. De la maison individuelle au site d’entreprise.',
        items: ['Systèmes d’alarme avec notification sur smartphone', 'Vidéosurveillance intérieure et extérieure', 'Contrôle d’accès par badge, code ou application', 'Interphones et portiers', 'Détecteurs de fumée et d’incendie', 'Entretien et extension d’installations existantes'],
        tags: 'Alarme · Vidéo · Accès · Interphonie',
        who: [{ t: 'Particuliers', d: 'Alarme, caméras et interphone, pilotables par application.' }, { t: 'Professionnels', d: 'Gérer l’accès du personnel, surveiller stocks et terrains.' }, { t: 'Syndics', d: 'Sonnettes et contrôle d’accès pour résidences et parkings.' }],
        faq: [{ q: 'Puis-je filmer mon terrain ?', a: 'Oui, votre propre terrain. La voie publique et les terrains voisins ne doivent pas être filmés. Nous orientons les caméras en conséquence et vous informons des obligations du RGPD.' }, { q: 'Puis-je piloter l’installation depuis mon téléphone ?', a: 'Oui. La plupart des systèmes que nous installons s’activent par application et affichent les images à distance.' }, { q: 'Une installation existante peut-elle être étendue ?', a: 'Souvent oui. Nous vérifions sur place ce qui peut être réutilisé.' }],
      },
      en: {
        title: 'Security', short: 'Protection for people and assets, tailored to your building.',
        claim: 'Security that fits your building.',
        intro: 'We look at where your building is vulnerable and install a system that really protects and is easy to use every day. From family homes to business premises.',
        items: ['Alarm systems with smartphone alerts', 'Indoor and outdoor video surveillance', 'Access control by card, code or app', 'Intercoms and door entry systems', 'Smoke and fire detectors', 'Maintenance and extension of existing systems'],
        tags: 'Alarm · Video · Access · Intercom',
        who: [{ t: 'Homeowners', d: 'Alarm, cameras and intercom, easy to control by app.' }, { t: 'Businesses', d: 'Manage staff access, monitor stock and premises.' }, { t: 'Property managers', d: 'Door entry and access control for residential buildings and car parks.' }],
        faq: [{ q: 'May I film my property?', a: 'Yes, your own property. Public paths and neighbouring plots must not be recorded. We align the cameras accordingly and explain the GDPR obligations.' }, { q: 'Can I control the system from my phone?', a: 'Yes. Most systems we install can be armed by app and show camera images on the go.' }, { q: 'Can an existing system be extended?', a: 'Often yes. We check on site what can be reused.' }],
      },
    },
  },
  {
    key: 'it', n: '03', icon: 'net', img: '/img/it-netzwerk.jpg',
    text: {
      de: {
        title: 'IT & Netzwerk', short: 'Die digitale Infrastruktur, auf die sich Ihr Betrieb verlassen kann.',
        claim: 'Ein Netzwerk, das einfach läuft.',
        intro: 'Schnelles WLAN in jedem Raum, eine saubere Verkabelung und Serverräume, die nicht überhitzen: Wir bauen die Infrastruktur, auf der Ihre IT zuverlässig arbeitet.',
        items: ['Strukturierte Netzwerkverkabelung (Kupfer und Glasfaser)', 'WLAN-Planung und Ausleuchtung für Haus und Büro', 'Netzwerkschränke, Patchfelder und Beschriftung', 'Telefonanlagen und Kommunikation', 'Serverräume mit Klima, Stromversorgung und Überwachung', 'Messung und Dokumentation der Verkabelung'],
        tags: 'Verkabelung · WLAN · Telefonie · Serverräume',
        who: [{ t: 'Privathaus', d: 'WLAN ohne Funklöcher und Netzwerkdosen, wo Sie sie brauchen.' }, { t: 'Gewerbe', d: 'Büros, Praxen und Kanzleien mit stabilem Netzwerk und Telefonie.' }, { t: 'Rechenzentrum', d: 'Infrastruktur für Serverräume: Kühlung, Strom und Monitoring.' }],
        faq: [{ q: 'Warum ist mein WLAN in manchen Räumen so schwach?', a: 'Meist liegt es an Wänden, Decken oder einem falsch platzierten Router. Wir messen vor Ort und planen Zugangspunkte, die das ganze Haus abdecken.' }, { q: 'Lohnt sich eine Verkabelung noch?', a: 'Ja. Kabel sind schneller und stabiler als Funk und bleiben für viele Jahre die Grundlage, auch für gutes WLAN.' }, { q: 'Kümmern Sie sich auch um Computer und Software?', a: 'Unser Schwerpunkt ist die Infrastruktur: Verkabelung, Netzwerk, Telefonie und Serverräume.' }],
      },
      fr: {
        title: 'Informatique & réseau', short: 'L’infrastructure numérique sur laquelle votre activité peut compter.',
        claim: 'Un réseau qui fonctionne, tout simplement.',
        intro: 'Un Wi-Fi rapide dans chaque pièce, un câblage propre et des salles serveurs qui ne surchauffent pas : nous construisons l’infrastructure sur laquelle votre informatique travaille de façon fiable.',
        items: ['Câblage réseau structuré (cuivre et fibre)', 'Étude et couverture Wi-Fi pour maison et bureau', 'Baies réseau, panneaux de brassage et étiquetage', 'Téléphonie et communication', 'Salles serveurs avec climatisation, alimentation et supervision', 'Mesure et documentation du câblage'],
        tags: 'Câblage · Wi-Fi · Téléphonie · Salles serveurs',
        who: [{ t: 'Particuliers', d: 'Un Wi-Fi sans zones mortes et des prises réseau là où il faut.' }, { t: 'Professionnels', d: 'Bureaux, cabinets et études avec réseau et téléphonie stables.' }, { t: 'Centre de données', d: 'Infrastructure pour salles serveurs : refroidissement, énergie et supervision.' }],
        faq: [{ q: 'Pourquoi mon Wi-Fi est-il faible dans certaines pièces ?', a: 'Souvent à cause des murs, des plafonds ou d’un routeur mal placé. Nous mesurons sur place et prévoyons des points d’accès couvrant toute la maison.' }, { q: 'Le câblage vaut-il encore la peine ?', a: 'Oui. Le câble est plus rapide et plus stable que le sans-fil et reste la base, y compris d’un bon Wi-Fi.' }, { q: 'Vous occupez-vous aussi des ordinateurs et logiciels ?', a: 'Notre spécialité est l’infrastructure : câblage, réseau, téléphonie et salles serveurs.' }],
      },
      en: {
        title: 'IT & network', short: 'The digital infrastructure your business can rely on.',
        claim: 'A network that simply works.',
        intro: 'Fast Wi-Fi in every room, clean cabling and server rooms that never overheat: we build the infrastructure your IT runs on reliably.',
        items: ['Structured network cabling (copper and fibre)', 'Wi-Fi planning and coverage for homes and offices', 'Network cabinets, patch panels and labelling', 'Telephone systems and communication', 'Server rooms with cooling, power and monitoring', 'Cabling measurement and documentation'],
        tags: 'Cabling · Wi-Fi · Telephony · Server rooms',
        who: [{ t: 'Homeowners', d: 'Wi-Fi without dead spots and network sockets where you need them.' }, { t: 'Businesses', d: 'Offices, practices and firms with a stable network and telephony.' }, { t: 'Data centres', d: 'Server room infrastructure: cooling, power and monitoring.' }],
        faq: [{ q: 'Why is my Wi-Fi weak in some rooms?', a: 'Usually walls, ceilings or a badly placed router. We measure on site and plan access points that cover the whole house.' }, { q: 'Is cabling still worth it?', a: 'Yes. Cable is faster and more stable than wireless and remains the foundation, including for good Wi-Fi.' }, { q: 'Do you also handle computers and software?', a: 'Our focus is infrastructure: cabling, network, telephony and server rooms.' }],
      },
    },
  },
  {
    key: 'hkl', n: '04', icon: 'house', img: '/img/heizung-klima.jpg',
    text: {
      de: {
        title: 'Heizung, Klima, Lüftung', short: 'Behagliches Raumklima mit effizienter Technik, das ganze Jahr über.',
        claim: 'Im Winter warm, im Sommer angenehm.',
        intro: 'Wir planen und installieren Heizung, Klimaanlage und Lüftung so, dass sie zusammenpassen, wenig Energie verbrauchen und leise laufen. Inklusive Sanitär, wenn Sie alles aus einer Hand möchten.',
        items: ['Heizungsmodernisierung und Kesseltausch', 'Wärmepumpen für Bestand und Neubau', 'Klimaanlagen für Wohnräume, Büros und Serverräume', 'Kontrollierte Wohnraumlüftung mit Wärmerückgewinnung', 'Fußbodenheizung und hydraulischer Abgleich', 'Sanitärinstallation und Badsanierung'],
        tags: 'Heizung · Klimaanlagen · Lüftung · Sanitär',
        who: [{ t: 'Privathaus', d: 'Alte Öl- oder Gasheizung ersetzen, Klimaanlage fürs Schlafzimmer.' }, { t: 'Gewerbe', d: 'Klima für Büros und Läden, Lüftung für Werkstätten.' }, { t: 'Hausverwaltung', d: 'Zentrale Heizungsanlagen modernisieren und warten.' }],
        faq: [{ q: 'Meine Heizung ist über 20 Jahre alt. Was tun?', a: 'Dann lohnt sich ein Blick auf eine Wärmepumpe. In Luxemburg gibt es dafür einen hohen Klimabonus. Unter Wärmepumpe können Sie online einen Richtpreis berechnen.' }, { q: 'Ist eine Klimaanlage laut?', a: 'Moderne Innengeräte sind im Schlafbetrieb kaum zu hören. Das Außengerät planen wir so, dass es weder Sie noch die Nachbarn stört.' }, { q: 'Brauche ich eine Lüftungsanlage?', a: 'Bei gut gedämmten Häusern oft ja, damit die Luft frisch bleibt und kein Schimmel entsteht. Wir beraten Sie dazu.' }],
      },
      fr: {
        title: 'Chauffage, climatisation, ventilation', short: 'Un climat intérieur agréable toute l’année, avec une technique efficace.',
        claim: 'Au chaud l’hiver, au frais l’été.',
        intro: 'Nous concevons et installons chauffage, climatisation et ventilation pour qu’ils fonctionnent ensemble, consomment peu et restent silencieux. Sanitaire compris, si vous souhaitez tout d’un seul interlocuteur.',
        items: ['Modernisation du chauffage et remplacement de chaudière', 'Pompes à chaleur pour l’existant et le neuf', 'Climatisation pour logements, bureaux et salles serveurs', 'Ventilation mécanique contrôlée avec récupération de chaleur', 'Chauffage au sol et équilibrage hydraulique', 'Installation sanitaire et rénovation de salle de bains'],
        tags: 'Chauffage · Climatisation · Ventilation · Sanitaire',
        who: [{ t: 'Particuliers', d: 'Remplacer un vieux chauffage au mazout ou au gaz, climatiser la chambre.' }, { t: 'Professionnels', d: 'Climatisation pour bureaux et commerces, ventilation pour ateliers.' }, { t: 'Syndics', d: 'Moderniser et entretenir les chaufferies collectives.' }],
        faq: [{ q: 'Mon chauffage a plus de 20 ans. Que faire ?', a: 'C’est le bon moment pour envisager une pompe à chaleur. Au Luxembourg, le Klimabonus est élevé. Sous Pompe à chaleur, vous pouvez calculer un prix indicatif en ligne.' }, { q: 'Une climatisation est-elle bruyante ?', a: 'Les unités intérieures modernes sont presque inaudibles en mode nuit. Nous plaçons l’unité extérieure de façon à ne gêner ni vous ni vos voisins.' }, { q: 'Ai-je besoin d’une ventilation ?', a: 'Dans une maison bien isolée, souvent oui, pour garder un air sain et éviter les moisissures. Nous vous conseillons.' }],
      },
      en: {
        title: 'Heating, cooling, ventilation', short: 'A comfortable indoor climate all year round, with efficient technology.',
        claim: 'Warm in winter, pleasant in summer.',
        intro: 'We plan and install heating, air conditioning and ventilation so that they work together, use little energy and run quietly. Plumbing included if you want everything from one source.',
        items: ['Heating upgrades and boiler replacement', 'Heat pumps for existing and new buildings', 'Air conditioning for homes, offices and server rooms', 'Mechanical ventilation with heat recovery', 'Underfloor heating and hydraulic balancing', 'Plumbing and bathroom renovation'],
        tags: 'Heating · Air conditioning · Ventilation · Plumbing',
        who: [{ t: 'Homeowners', d: 'Replace an old oil or gas boiler, cool the bedroom.' }, { t: 'Businesses', d: 'Cooling for offices and shops, ventilation for workshops.' }, { t: 'Property managers', d: 'Upgrade and maintain central heating plants.' }],
        faq: [{ q: 'My heating is over 20 years old. What now?', a: 'It is worth looking at a heat pump. Luxembourg offers a generous Klimabonus. Under Heat pump you can calculate a guide price online.' }, { q: 'Is air conditioning noisy?', a: 'Modern indoor units are barely audible in night mode. We place the outdoor unit so that it bothers neither you nor your neighbours.' }, { q: 'Do I need a ventilation system?', a: 'In well-insulated houses often yes, to keep the air fresh and prevent mould. We will advise you.' }],
      },
    },
  },
  {
    key: 'erneuerbar', n: '05', icon: 'sun',
    text: {
      de: {
        title: 'Erneuerbare Energien', short: 'Sonnenstrom vom eigenen Dach und Wärme aus der Umgebungsluft, inklusive Hilfe beim Klimabonus.',
        claim: 'Ihre eigene Energie. Unabhängig und gefördert.',
        intro: 'Mit Wärmepumpe und Photovoltaik machen Sie sich unabhängiger von Öl, Gas und steigenden Strompreisen. Wir planen beides so, dass es zusammenarbeitet, und kümmern uns um die Förderanträge.',
        items: ['Luft-Wasser-Wärmepumpen, komplett montiert', 'Photovoltaikanlagen für Haus und Gewerbe', 'Batteriespeicher für mehr Eigenverbrauch', 'Wallboxen für Ihr Elektroauto', 'Energiemanagement, das alles verbindet', 'Unterstützung beim Klimabonus-Antrag'],
        tags: 'Wärmepumpen · Photovoltaik · Speicher · Wallbox',
        who: [{ t: 'Privathaus', d: 'Ölheizung durch Wärmepumpe ersetzen, Strom vom eigenen Dach.' }, { t: 'Gewerbe', d: 'PV auf Hallendächern, Ladepunkte für die Firmenflotte.' }, { t: 'Neubau', d: 'Wärmepumpe, PV und Speicher von Anfang an aufeinander abgestimmt.' }],
        faq: [{ q: 'Funktioniert eine Wärmepumpe auch im Altbau?', a: 'In vielen Fällen ja, auch mit Heizkörpern. Entscheidend sind die Vorlauftemperatur und der Zustand des Hauses. Das prüfen wir bei der Besichtigung.' }, { q: 'Wie viel Förderung bekomme ich?', a: 'Für den Ersatz einer Öl-, Gas- oder Elektroheizung durch eine Luft-Wasser-Wärmepumpe im Einfamilienhaus gibt es derzeit bis zu 12.000 € Klimabonus. Details finden Sie auf unserer Förderseite.' }, { q: 'Lohnt sich ein Batteriespeicher?', a: 'Das hängt davon ab, wann Sie Strom verbrauchen. Wir rechnen es für Ihr Haus durch, bevor Sie sich entscheiden.' }],
      },
      fr: {
        title: 'Énergies renouvelables', short: 'L’électricité de votre toit et la chaleur de l’air ambiant, avec aide pour le Klimabonus.',
        claim: 'Votre propre énergie. Indépendante et subventionnée.',
        intro: 'Avec une pompe à chaleur et une installation photovoltaïque, vous dépendez moins du mazout, du gaz et de la hausse du prix de l’électricité. Nous concevons les deux pour qu’ils fonctionnent ensemble et nous occupons des demandes d’aides.',
        items: ['Pompes à chaleur air-eau, posées clé en main', 'Installations photovoltaïques pour maisons et entreprises', 'Batteries de stockage pour plus d’autoconsommation', 'Bornes de recharge pour votre voiture électrique', 'Gestion d’énergie qui relie tout', 'Aide pour la demande de Klimabonus'],
        tags: 'Pompes à chaleur · Photovoltaïque · Stockage · Bornes',
        who: [{ t: 'Particuliers', d: 'Remplacer le mazout par une pompe à chaleur, produire votre électricité.' }, { t: 'Professionnels', d: 'PV sur toitures de halls, bornes pour la flotte de l’entreprise.' }, { t: 'Construction neuve', d: 'Pompe à chaleur, PV et stockage pensés ensemble dès le départ.' }],
        faq: [{ q: 'Une pompe à chaleur fonctionne-t-elle dans l’ancien ?', a: 'Dans de nombreux cas oui, même avec des radiateurs. La température de départ et l’état de la maison sont décisifs. Nous le vérifions lors de la visite.' }, { q: 'Quelle aide puis-je obtenir ?', a: 'Pour le remplacement d’un chauffage au mazout, au gaz ou électrique par une pompe à chaleur air-eau dans une maison unifamiliale, le Klimabonus atteint actuellement 12 000 €. Détails sur notre page Aides.' }, { q: 'Une batterie est-elle rentable ?', a: 'Cela dépend de quand vous consommez. Nous faisons le calcul pour votre maison avant que vous ne décidiez.' }],
      },
      en: {
        title: 'Renewable energy', short: 'Solar power from your own roof and heat from the outside air, with help on the Klimabonus.',
        claim: 'Your own energy. Independent and subsidised.',
        intro: 'With a heat pump and solar panels you depend less on oil, gas and rising electricity prices. We plan both to work together and take care of the subsidy applications.',
        items: ['Air-to-water heat pumps, fully installed', 'Solar PV systems for homes and businesses', 'Battery storage for more self-consumption', 'Wallboxes for your electric car', 'Energy management that connects everything', 'Help with the Klimabonus application'],
        tags: 'Heat pumps · Solar PV · Storage · Wallbox',
        who: [{ t: 'Homeowners', d: 'Replace oil heating with a heat pump, generate your own power.' }, { t: 'Businesses', d: 'Solar on hall roofs, charging points for the company fleet.' }, { t: 'New builds', d: 'Heat pump, solar and storage designed together from day one.' }],
        faq: [{ q: 'Does a heat pump work in an older house?', a: 'In many cases yes, even with radiators. The flow temperature and the condition of the house are what matter. We check this during the visit.' }, { q: 'How much subsidy can I get?', a: 'Replacing oil, gas or electric heating with an air-to-water heat pump in a single-family house currently qualifies for up to €12,000 Klimabonus. Details on our subsidies page.' }, { q: 'Is battery storage worth it?', a: 'It depends on when you use electricity. We calculate it for your house before you decide.' }],
      },
    },
  },
];

export const getGewerk = (key: PageKey) => gewerke.find((g) => g.key === key)!;
