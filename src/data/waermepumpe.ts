// Wärmepumpen-Pakete und Förderwerte für den Richtpreis-Rechner.
// Preise: netto in EUR inkl. Montage. Quelle: MON-NET-Festpreise der WP10-Aktion (Angebot 2024 + 5 %), von MON-NET bestätigen lassen.
export const pakete = [
  { kw: 7, netto: 26747, flaeche: '≈ 100–140 m²' },
  { kw: 10, netto: 29719, flaeche: '≈ 140–190 m²' },
  { kw: 12, netto: 31130, flaeche: '≥ 190 m²' },
];
// Klimabonus 2026 für Luft-Wasser-Wärmepumpen im Einfamilienhaus (Stand 12/2026, Klima-Agence):
// Ersatz einer Öl-, Gas- oder Elektroheizung 10.000 € + 2.000 € Tripartite (Bestellung bis 30.06.2027),
// Entfernen eines Öltanks + 1.500 €, Neubau 3.000 €.
export const foerderung = { ersatz: 10000, tripartite: 2000, tripartiteBis: '30.06.2027', oeltank: 1500, neubau: 3000 };
