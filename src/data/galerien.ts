// Einblicke je Leistungsbereich: eigene Fotos (neues Shooting und alte Webseite).
import type { Lang, PageKey } from '../i18n';
type Bild = { src: string; alt: Record<Lang, string> };
const b = (n: string, de: string, fr: string, en: string): Bild => ({ src: `/img/fotos/${n}.webp`, alt: { de, fr, en } });

export const galerien: Partial<Record<PageKey, Bild[]>> = {
  elektro: [
    b('elektro-kabeltrassen-decke-detail', 'Kabeltrassen an der Decke im Neubau', 'Chemins de câbles au plafond d’un bâtiment neuf', 'Cable trays on the ceiling of a new building'),
    b('elektro-zaehlerschrank-wohnanlage', 'Zählerschrank einer Wohnanlage in Luxemburg', 'Armoire de comptage d’une résidence au Luxembourg', 'Meter cabinet in a residential building in Luxembourg'),
    b('elektro-tiefgarage-beleuchtung-lueftung', 'Tiefgarage mit Beleuchtung und Lüftung im Ausbau', 'Parking souterrain avec éclairage et ventilation en cours d’installation', 'Underground car park with lighting and ventilation being fitted'),
    b('elektro-verteiler-ueberspannungsschutz', 'Verteiler mit Überspannungsschutz', 'Tableau avec protection contre les surtensions', 'Distribution board with surge protection'),
    b('gebaeudesteuerung-verteiler-knx-1', 'Verteiler mit Gebäudesteuerung', 'Tableau avec gestion technique du bâtiment', 'Distribution board with building automation'),
    b('elektro-baustelle-kabelverlegung', 'Kabelverlegung auf der Baustelle', 'Pose de câbles sur chantier', 'Cable laying on site'),
    b('elektro-saal-indirektes-licht', 'Saal mit Lichtbändern und indirekter Beleuchtung', 'Salle avec bandes lumineuses et éclairage indirect', 'Hall with light strips and indirect lighting'),
    b('elektro-lichtvoute-altbau', 'Indirekte Beleuchtung im Altbau', 'Éclairage indirect dans un bâtiment ancien', 'Indirect lighting in an older building'),
  ],
  hkl: [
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
    b('erneuerbare-pv-wechselrichter-dach', 'PV-Wechselrichter auf dem Dach', 'Onduleur photovoltaïque sur le toit', 'Solar inverter on the roof'),
    b('erneuerbare-pv-verteiler-wechselrichter', 'Verteiler für die PV-Anlage', 'Tableau de l’installation photovoltaïque', 'Distribution board for the solar system'),
    b('erneuerbare-windrad-montage', 'Windkraftanlage im Aufbau', 'Éolienne en cours de montage', 'Wind turbine under construction'),
    b('erneuerbare-windrad', 'Windkraftanlage', 'Éolienne', 'Wind turbine'),
  ],
  wartung: [
    b('elektro-schaltschrank-technikraum', 'Schaltschrankanlage im Technikraum', 'Armoires électriques dans le local technique', 'Switchgear cabinets in the plant room'),
    b('elektro-schaltanlagenbau-werkstatt', 'Schaltschrankbau in der Werkstatt', 'Construction d’armoires électriques à l’atelier', 'Control cabinet assembly in the workshop'),
    b('elektro-technikraum-verteiler', 'Technikraum mit Verteilern', 'Local technique avec tableaux', 'Plant room with distribution boards'),
    b('team-firmenwagen-buero', 'MON-NET im Einsatz vor Ort', 'MON-NET en intervention sur site', 'MON-NET on site'),
  ],
};
