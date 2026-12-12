import { kunden } from "@/data/kunden"
import { Kundenliste } from "@/features/kunden/kundenliste"

export default function App() {
  return (
    <div className="min-h-svh">
      <header className="bg-background border-t-primary sticky top-0 z-30 border-t-4 border-b">
        <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <img src="/monnet-logo.png" alt="MON-NET" className="h-6" />
          <span className="text-muted-foreground border-l pl-4 text-sm">Intern</span>
          <nav className="ml-6 flex gap-1 text-sm">
            <span className="bg-muted rounded-md px-3 py-1.5 font-medium">Kunden</span>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold tracking-tight">Kunden</h1>
          <p className="text-muted-foreground text-sm">
            Anfragen und Kunden durchsuchen, filtern und öffnen. Aktuell mit Beispieldaten.
          </p>
        </div>
        <Kundenliste daten={kunden} />
      </main>
    </div>
  )
}
