import { AnimatePresence, motion } from "motion/react"
import { useEffect } from "react"
import { createPortal } from "react-dom"
import { CalendarIcon, MailIcon, MapPinIcon, PhoneIcon, XIcon } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { STATUS_FARBE, STATUS_LABEL, datum, eur, type Kunde } from "@/data/kunden"
import { cn } from "@/lib/utils"

/** Federnde, ruhige Bewegung für das Auf- und Zuklappen. */
export const sanft = { type: "spring", stiffness: 260, damping: 30, mass: 0.9 } as const

export function StatusBadge({ status, layoutId }: { status: Kunde["status"]; layoutId?: string }) {
  return (
    <motion.span
      layoutId={layoutId}
      transition={sanft}
      className={cn("inline-flex w-fit shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium whitespace-nowrap", STATUS_FARBE[status])}
    >
      {STATUS_LABEL[status]}
    </motion.span>
  )
}

export const initialen = (k: Kunde) => `${k.vorname[0] ?? ""}${k.nachname[0] ?? ""}`.toUpperCase()

/**
 * Detailansicht: Die angeklickte Karte (gleiche layoutId) klappt per Shared-Layout-Animation
 * in diese große Karte auf. Bei Klick auf eine Tabellenzeile erscheint sie mit einer sanften Skalierung.
 */
export function KundenDetail({
  kunde,
  vonKarte,
  onClose,
}: {
  kunde: Kunde | null
  /** true: aus einer Karte geöffnet (Shared-Layout), false: aus der Tabelle (Skalieren). */
  vonKarte: boolean
  onClose: () => void
}) {
  useEffect(() => {
    if (!kunde) return
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose()
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [kunde, onClose])

  return createPortal(
    <AnimatePresence>
      {kunde && (
        <motion.div
          key="overlay"
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        />
      )}
      {kunde && (
        <div key="detail" className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-4">
          <motion.div
            layoutId={vonKarte ? `karte-${kunde.id}` : undefined}
            initial={vonKarte ? false : { opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={vonKarte ? undefined : { opacity: 0, scale: 0.96, y: 8 }}
            transition={sanft}
            role="dialog"
            aria-modal="true"
            aria-labelledby="detail-titel"
            className="bg-card pointer-events-auto w-full max-w-2xl overflow-hidden rounded-2xl border shadow-2xl"
            style={{ borderRadius: 16 }}
          >
            <div className="relative p-6">
              <div className="bg-primary absolute inset-x-0 top-0 h-1" />
              <div className="flex items-start gap-4">
                <motion.div
                  layoutId={vonKarte ? `avatar-${kunde.id}` : undefined}
                  transition={sanft}
                  className="bg-primary/10 text-primary grid size-14 shrink-0 place-items-center rounded-full text-lg font-bold"
                >
                  {initialen(kunde)}
                </motion.div>
                <div className="min-w-0 flex-1">
                  <motion.h2 layoutId={vonKarte ? `name-${kunde.id}` : undefined} transition={sanft} id="detail-titel" className="text-xl font-bold">
                    {kunde.vorname} {kunde.nachname}
                  </motion.h2>
                  <p className="text-muted-foreground text-sm">
                    {kunde.nummer}
                    {kunde.firma ? ` · ${kunde.firma}` : ""}
                  </p>
                </div>
                <StatusBadge status={kunde.status} layoutId={vonKarte ? `status-${kunde.id}` : undefined} />
                <Button variant="ghost" size="icon" onClick={onClose} aria-label="Schließen" className="-mt-2 -mr-2">
                  <XIcon />
                </Button>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0, transition: { delay: 0.12, duration: 0.3 } }}
                exit={{ opacity: 0, transition: { duration: 0.1 } }}
              >
                <div className="mt-6 grid gap-6 sm:grid-cols-2">
                  <section className="space-y-2 text-sm">
                    <h3 className="text-muted-foreground text-xs font-semibold tracking-wide uppercase">Kontakt</h3>
                    <a href={`mailto:${kunde.email}`} className="hover:text-primary flex items-center gap-2">
                      <MailIcon className="size-4" /> {kunde.email}
                    </a>
                    <a href={`tel:${kunde.telefon.replace(/\s/g, "")}`} className="hover:text-primary flex items-center gap-2">
                      <PhoneIcon className="size-4" /> {kunde.telefon}
                    </a>
                    <p className="flex items-start gap-2">
                      <MapPinIcon className="mt-0.5 size-4" />
                      <span>
                        {kunde.strasse}
                        <br />
                        {kunde.plz} {kunde.ort}
                      </span>
                    </p>
                  </section>
                  <section className="text-sm">
                    <h3 className="text-muted-foreground mb-2 text-xs font-semibold tracking-wide uppercase">Projekt</h3>
                    <dl className="grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1.5">
                      <dt className="text-muted-foreground">Gewerk</dt>
                      <dd>{kunde.gewerk}</dd>
                      <dt className="text-muted-foreground">Volumen</dt>
                      <dd className="font-semibold">{eur(kunde.volumen)}</dd>
                      <dt className="text-muted-foreground">Quelle</dt>
                      <dd>{kunde.quelle}</dd>
                      <dt className="text-muted-foreground">Sprache</dt>
                      <dd>{kunde.sprache}</dd>
                      <dt className="text-muted-foreground">Eingang</dt>
                      <dd className="flex items-center gap-1.5">
                        <CalendarIcon className="size-3.5" /> {datum(kunde.eingang)}
                      </dd>
                    </dl>
                  </section>
                </div>
                {kunde.notiz && (
                  <>
                    <Separator className="my-5" />
                    <h3 className="text-muted-foreground mb-1 text-xs font-semibold tracking-wide uppercase">Notiz</h3>
                    <p className="text-sm">{kunde.notiz}</p>
                  </>
                )}
                <div className="mt-6 flex flex-wrap justify-end gap-2">
                  <Button variant="outline" asChild>
                    <a href={`tel:${kunde.telefon.replace(/\s/g, "")}`}>
                      <PhoneIcon /> Anrufen
                    </a>
                  </Button>
                  <Button asChild>
                    <a href={`mailto:${kunde.email}`}>
                      <MailIcon /> E-Mail schreiben
                    </a>
                  </Button>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
