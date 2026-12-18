// Optionale Unternehmensinhalte für Startseite und „Unternehmen“.
// NUR mit echten, von MON-NET freigegebenen Daten und Bildern befüllen. Leere Listen werden nicht angezeigt.
// Beispiel Eintrag mit Bild: { name: 'Max Muster', rolle: { de: 'Geschäftsführer', fr: 'Gérant', en: 'Managing Director' }, bild: '/img/fotos/team-xyz.webp' }
import type { Lang } from '../i18n';
export type Eintrag = { name: string; rolle?: Record<Lang, string>; text?: Record<Lang, string>; bild?: string; link?: string };
export const unternehmen: {
  geschaeftsfuehrung: Eintrag[]; // Geschäftsführung (Foto + Name + Funktion)
  mitarbeiter: Eintrag[];        // Team
  geschichte: { jahr: string; text: Record<Lang, string> }[]; // Meilensteine; bestätigt: Gründung Oktober 2012
  zertifizierungen: Eintrag[];   // Zertifikate, Qualifikationen (Logo als bild)
  partner: Eintrag[];            // Herstellerpartnerschaften: derzeit bewusst NICHT öffentlich (Vorgabe MON-NET)
  fahrzeuge: Eintrag[];          // Fotos der Firmenfahrzeuge
  kundenlogos: Eintrag[];        // nur mit schriftlicher Freigabe der Kunden
} = { geschaeftsfuehrung: [], mitarbeiter: [], geschichte: [], zertifizierungen: [], partner: [], fahrzeuge: [], kundenlogos: [] };
