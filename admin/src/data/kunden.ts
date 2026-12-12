// BEISPIELDATEN – frei erfunden. Hier niemals echte Kundendaten eintragen oder committen.
// Später werden die Daten aus dem Freigabe-Bereich (Netlify Blobs „angebote“) geladen.

export type Status = "neu" | "angebot" | "termin" | "auftrag" | "abgeschlossen" | "verloren"
export type Gewerk = "Wärmepumpe" | "Photovoltaik" | "Elektro" | "Sicherheit" | "IT" | "HKL"
export type Sprache = "DE" | "FR" | "EN"
export type Quelle = "WP10-Landingpage" | "Webseite" | "Instagram" | "Empfehlung" | "Telefon"

export interface Kunde {
  id: string
  nummer: string
  vorname: string
  nachname: string
  firma?: string
  email: string
  telefon: string
  strasse: string
  plz: string
  ort: string
  sprache: Sprache
  gewerk: Gewerk
  status: Status
  quelle: Quelle
  volumen: number // Angebotsvolumen brutto in €
  eingang: string // ISO-Datum
  notiz?: string
}

export const STATUS_LABEL: Record<Status, string> = {
  neu: "Neu",
  angebot: "Angebot gesendet",
  termin: "Termin vereinbart",
  auftrag: "Auftrag",
  abgeschlossen: "Abgeschlossen",
  verloren: "Verloren",
}

export const STATUS_FARBE: Record<Status, string> = {
  neu: "bg-primary text-primary-foreground",
  angebot: "bg-amber-100 text-amber-900",
  termin: "bg-sky-100 text-sky-900",
  auftrag: "bg-emerald-100 text-emerald-900",
  abgeschlossen: "bg-neutral-800 text-white",
  verloren: "bg-neutral-200 text-neutral-600",
}

export const GEWERKE: Gewerk[] = ["Wärmepumpe", "Photovoltaik", "Elektro", "Sicherheit", "IT", "HKL"]
export const STATUSWERTE = Object.keys(STATUS_LABEL) as Status[]

const vornamen = ["Anna", "Luc", "Marie", "Paul", "Sophie", "Tom", "Claire", "Marc", "Laura", "Jean", "Nina", "Ben", "Julie", "Max", "Léa", "Yves", "Sarah", "Eric", "Mia", "Pierre"]
const nachnamen = ["Muster", "Beispiel", "Exemple", "Probe", "Testa", "Demo", "Fictif", "Sample", "Platzhalter", "Modèle"]
const orte: [string, string][] = [
  ["L-1234", "Luxembourg"], ["L-4001", "Esch-sur-Alzette"], ["L-9001", "Ettelbruck"], ["L-6401", "Echternach"],
  ["L-8001", "Strassen"], ["L-5201", "Sandweiler"], ["L-3401", "Dudelange"], ["L-7201", "Walferdange"],
  ["L-9201", "Diekirch"], ["L-4501", "Differdange"], ["L-6601", "Wasserbillig"], ["L-8301", "Capellen"],
]
const strassen = ["Rue de l'Exemple", "Beispielstrooss", "Route de Test", "Am Musterwee", "Rue Fictive"]
const quellen: Quelle[] = ["WP10-Landingpage", "Webseite", "Instagram", "Empfehlung", "Telefon"]
const sprachen: Sprache[] = ["DE", "FR", "DE", "EN", "FR"]
const firmen = ["Beispiel S.à r.l.", "Demo Immo S.A.", "Muster Bau S.à r.l."]
const notizen = [
  "Altbau, Ölheizung ca. 25 Jahre, Öltank im Keller.",
  "Möchte Termin nach 17 Uhr.",
  "Interesse an Kombination mit Photovoltaik.",
  "Neubau, Bezug im Sommer 2027.",
  "Fragt nach Klimabonus-Abwicklung.",
]

// Deterministischer Pseudo-Zufall, damit die Liste bei jedem Laden gleich aussieht.
function rng(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646
}

export const kunden: Kunde[] = (() => {
  const r = rng(42)
  const pick = <T,>(a: T[]) => a[Math.floor(r() * a.length)]
  const start = new Date("2026-11-20T08:00:00Z").getTime()
  return Array.from({ length: 48 }, (_, i) => {
    const vorname = pick(vornamen)
    const nachname = pick(nachnamen)
    const [plz, ort] = pick(orte)
    const gewerk = r() < 0.55 ? "Wärmepumpe" : pick(GEWERKE)
    const quelle = gewerk === "Wärmepumpe" && r() < 0.6 ? "WP10-Landingpage" : pick(quellen)
    const status = pick(STATUSWERTE)
    const volumen = gewerk === "Wärmepumpe" ? 24000 + Math.round(r() * 14) * 1000 : 2500 + Math.round(r() * 30) * 500
    const eingang = new Date(start + Math.floor(r() * 22 * 24) * 3600_000).toISOString()
    return {
      id: `k${i + 1}`,
      nummer: `K-2026-${String(101 + i).padStart(4, "0")}`,
      vorname,
      nachname,
      firma: r() < 0.15 ? pick(firmen) : undefined,
      email: `${vorname}.${nachname}@example.com`.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""),
      telefon: `+352 600 000 ${String(100 + i).slice(-3)}`,
      strasse: `${1 + Math.floor(r() * 120)}, ${pick(strassen)}`,
      plz,
      ort,
      sprache: pick(sprachen),
      gewerk,
      status,
      quelle,
      volumen,
      eingang,
      notiz: r() < 0.6 ? pick(notizen) : undefined,
    }
  }).sort((a, b) => b.eingang.localeCompare(a.eingang))
})()

export const eur = (n: number) =>
  new Intl.NumberFormat("de-LU", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n)

export const datum = (iso: string) =>
  new Date(iso).toLocaleDateString("de-LU", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Europe/Luxembourg" })
