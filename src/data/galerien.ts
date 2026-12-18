// Einblicke je Leistungsbereich: eigene Fotos (neues Shooting und alte Webseite).
import type { Lang, PageKey } from '../i18n';
type Bild = { src: string; alt: Record<Lang, string> };
// KI-Platzhalter (Symbolbilder, Dateien in /img/fotos/ki/): Bildunterschrift weist darauf hin.
const k = (n: string, de: string, fr: string, en: string): Bild => ({ src: `/img/fotos/ki/${n}.webp`, alt: { de: `${de} (Symbolbild)`, fr: `${fr} (image d’illustration)`, en: `${en} (illustrative image)` } });
const b = (n: string, de: string, fr: string, en: string): Bild => ({ src: `/img/fotos/${n}.webp`, alt: { de, fr, en } });

export const galerien: Partial<Record<PageKey, Bild[]>> = {
  elektro: [
    b('elektro-kabeltrassen-decke-detail', 'Kabeltrassen an der Decke im Neubau', 'Chemins de câbles au plafond d’un bâtiment neuf', 'Cable trays on the ceiling of a new building'),
    b('elektro-zaehlerschrank-wohnanlage', 'Zählerschrank einer Wohnanlage in Luxemburg', 'Armoire de comptage d’une résidence au Luxembourg', 'Meter cabinet in a residential building in Luxembourg'),
    b('elektro-tiefgarage-beleuchtung-lueftung', 'Tiefgarage mit Beleuchtung und Lüftung im Ausbau', 'Parking souterrain avec éclairage et ventilation en cours d’installation', 'Underground car park with lighting and ventilation being fitted'),
    b('elektro-verteiler-ueberspannungsschutz', 'Verteiler mit Überspannungsschutz', 'Tableau avec protection contre les surtensions', 'Distribution board with surge protection'),
    b('gebaeudesteuerung-verteiler-knx-1', 'Verteiler mit Gebäudesteuerung', 'Tableau avec gestion technique du bâtiment', 'Distribution board with building automation'),
    b('elektro-baustelle-kabelverlegung', 'Kabelverlegung auf der Baustelle', 'Pose de câbles sur chantier', 'Cable laying on site'),
    k('monnet-ki-04-elektriker-unterverteilung', 'Arbeiten an einer Unterverteilung', 'Travaux sur un tableau divisionnaire', 'Work on a sub-distribution board'),
    b('elektro-lichtvoute-altbau', 'Indirekte Beleuchtung im Altbau', 'Éclairage indirect dans un bâtiment ancien', 'Indirect lighting in an older building'),
  ],
  sicherheit: [
    b('sicherheit-rauchmelder-fluchtweg', 'Rauchmelder und Fluchtwegkennzeichnung', 'Détecteur de fumée et signalisation d’évacuation', 'Smoke detector and escape route sign'),
    b('sicherheit-notbeleuchtung-saal', 'Sicherheitsbeleuchtung im Saal', 'Éclairage de sécurité dans la salle', 'Emergency lighting in the hall'),
  ],
  hkl: [
    k('monnet-ki-07-bad', 'Modernes Bad mit bodengleicher Dusche', 'Salle de bains moderne avec douche à l’italienne', 'Modern bathroom with walk-in shower'),
    b('hkls-wasseranschluesse-keller', 'Wasser- und Stromanschlüsse im Keller', 'Raccordements d’eau et d’électricité au sous-sol', 'Water and power connections in the basement'),
    b('elektro-tiefgarage-beleuchtung-lueftung', 'Lüftungskanal und Beleuchtung in der Tiefgarage', 'Gaine de ventilation et éclairage dans le parking souterrain', 'Ventilation duct and lighting in the underground car park'),
    b('hkls-sanitaer-rohinstallation', 'Sanitär-Rohinstallation', 'Installation sanitaire brute', 'Rough-in plumbing'),
  ],
  it: [
    b('it-rack-kabelfuehrung-orange', 'Saubere Kabelführung im Rack', 'Cheminement de câbles soigné dans la baie', 'Neat cable management in the rack'),
    b('it-lwl-patchfelder', 'Glasfaser-Patchfelder', 'Panneaux de brassage fibre optique', 'Fibre-optic patch panels'),
    b('it-doppelboden-verkabelung', 'Verkabelung im Doppelboden', 'Câblage dans le faux plancher', 'Cabling in the raised floor'),
    b('it-rack-patchkabel-gelb', 'Patchfelder mit Rangierkabeln', 'Panneaux de brassage avec cordons', 'Patch panels with patch cords'),
  ],
  erneuerbar: [
    k('monnet-ki-08-wallbox-speicher', 'Wallbox und Batteriespeicher in der Garage', 'Borne de recharge et batterie de stockage dans le garage', 'Wallbox and battery storage in the garage'),
    k('monnet-ki-02-pv-dach', 'Photovoltaikanlage auf dem Einfamilienhaus', 'Installation photovoltaïque sur une maison individuelle', 'Solar system on a detached house'),
    k('monnet-ki-01-waermepumpe-aussengeraet', 'Wärmepumpe am Einfamilienhaus', 'Pompe à chaleur d’une maison individuelle', 'Heat pump at a detached house'),
    b('waermepumpe-aussengeraet', 'Außengerät einer Luft-Wasser-Wärmepumpe', 'Unité extérieure d’une pompe à chaleur air-eau', 'Outdoor unit of an air-to-water heat pump'),
    b('erneuerbare-pv-wechselrichter-dach', 'PV-Wechselrichter auf dem Dach', 'Onduleur photovoltaïque sur le toit', 'Solar inverter on the roof'),
    b('erneuerbare-pv-verteiler-wechselrichter', 'Verteiler für die PV-Anlage', 'Tableau de l’installation photovoltaïque', 'Distribution board for the solar system'),
    b('erneuerbare-windrad-montage', 'Windkraftanlage im Aufbau', 'Éolienne en cours de montage', 'Wind turbine under construction'),
  ],
  wartung: [
    k('monnet-ki-05a-wartung-waermepumpe', 'Wartung einer Wärmepumpe', 'Entretien d’une pompe à chaleur', 'Heat pump maintenance'),
    b('elektro-schaltschrank-technikraum', 'Schaltschrankanlage im Technikraum', 'Armoires électriques dans le local technique', 'Switchgear cabinets in the plant room'),
    b('elektro-schaltanlagenbau-werkstatt', 'Schaltschrankbau in der Werkstatt', 'Construction d’armoires électriques à l’atelier', 'Control cabinet assembly in the workshop'),
    b('elektro-technikraum-verteiler', 'Technikraum mit Verteilern', 'Local technique avec tableaux', 'Plant room with distribution boards'),
  ],
};
