import {
  type ColumnDef,
  type ColumnFiltersState,
  type FilterFn,
  type SortingState,
  type VisibilityState,
  flexRender,
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { LayoutGroup, motion } from "motion/react"
import { useCallback, useMemo, useState } from "react"
import {
  ArrowDownIcon,
  ArrowUpDownIcon,
  ArrowUpIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  Columns3Icon,
  LayoutGridIcon,
  SearchIcon,
  TableIcon,
  XIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { GEWERKE, STATUSWERTE, STATUS_LABEL, datum, eur, type Kunde } from "@/data/kunden"
import { cn } from "@/lib/utils"
import { KundenDetail, StatusBadge, initialen, sanft } from "./detail"
import { FacetFilter } from "./filter"

const inListe: FilterFn<Kunde> = (row, id, value: string[]) => value.includes(row.getValue(id))

// Volltextsuche über Name, Firma, Nummer, E-Mail, Telefon, Ort und PLZ (ohne Akzente, ohne Groß/klein).
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "")
const suche: FilterFn<Kunde> = (row, _id, value: string) => {
  const k = row.original
  const text = norm([k.vorname, k.nachname, k.firma, k.nummer, k.email, k.telefon, k.ort, k.plz].join(" "))
  return norm(value).split(/\s+/).every((w) => text.includes(w))
}

function SortKopf({ label, column }: { label: string; column: import("@tanstack/react-table").Column<Kunde> }) {
  const s = column.getIsSorted()
  const Icon = s === "asc" ? ArrowUpIcon : s === "desc" ? ArrowDownIcon : ArrowUpDownIcon
  return (
    <Button variant="ghost" size="sm" className="-ml-3 h-8" onClick={() => column.toggleSorting(s === "asc")}>
      {label}
      <Icon className={cn("size-3.5", !s && "opacity-40")} />
    </Button>
  )
}

const spalten: ColumnDef<Kunde>[] = [
  {
    id: "name",
    accessorFn: (k) => `${k.nachname} ${k.vorname}`,
    header: ({ column }) => <SortKopf label="Kunde" column={column} />,
    cell: ({ row }) => {
      const k = row.original
      return (
        <div className="flex items-center gap-3">
          <div className="bg-primary/10 text-primary grid size-8 shrink-0 place-items-center rounded-full text-xs font-bold">
            {initialen(k)}
          </div>
          <div className="min-w-0">
            <div className="font-medium">
              {k.vorname} {k.nachname}
            </div>
            <div className="text-muted-foreground truncate text-xs">{k.firma ?? k.email}</div>
          </div>
        </div>
      )
    },
    enableHiding: false,
  },
  { accessorKey: "nummer", header: "Nr.", cell: ({ getValue }) => <span className="text-muted-foreground font-mono text-xs">{getValue<string>()}</span> },
  { accessorKey: "ort", header: ({ column }) => <SortKopf label="Ort" column={column} /> },
  { accessorKey: "gewerk", header: "Gewerk", filterFn: inListe },
  {
    accessorKey: "status",
    header: "Status",
    filterFn: inListe,
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
  { accessorKey: "quelle", header: "Quelle", filterFn: inListe },
  { accessorKey: "sprache", header: "Sprache", filterFn: inListe },
  {
    accessorKey: "volumen",
    header: ({ column }) => (
      <div className="text-right">
        <SortKopf label="Volumen" column={column} />
      </div>
    ),
    cell: ({ getValue }) => <div className="text-right tabular-nums">{eur(getValue<number>())}</div>,
  },
  {
    accessorKey: "eingang",
    header: ({ column }) => <SortKopf label="Eingang" column={column} />,
    cell: ({ getValue }) => <span className="tabular-nums">{datum(getValue<string>())}</span>,
  },
]

const SPALTEN_NAMEN: Record<string, string> = {
  nummer: "Nr.",
  ort: "Ort",
  gewerk: "Gewerk",
  status: "Status",
  quelle: "Quelle",
  sprache: "Sprache",
  volumen: "Volumen",
  eingang: "Eingang",
}

type Ansicht = "karten" | "tabelle"

export function Kundenliste({ daten }: { daten: Kunde[] }) {
  const [sorting, setSorting] = useState<SortingState>([{ id: "eingang", desc: true }])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState("")
  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>({ quelle: false, sprache: false })
  const [ansicht, setAnsicht] = useState<Ansicht>("karten")
  const [offen, setOffen] = useState<{ kunde: Kunde; vonKarte: boolean } | null>(null)

  const table = useReactTable({
    data: daten,
    columns: spalten,
    state: { sorting, columnFilters, globalFilter, columnVisibility },
    initialState: { pagination: { pageSize: 12 } },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    onColumnVisibilityChange: setColumnVisibility,
    globalFilterFn: suche,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getFacetedRowModel: getFacetedRowModel(),
    getFacetedUniqueValues: getFacetedUniqueValues(),
  })

  const gefiltert = table.getFilteredRowModel().rows
  const kennzahlen = useMemo(() => {
    const ks = gefiltert.map((r) => r.original)
    const offeneVol = ks.filter((k) => ["angebot", "termin"].includes(k.status)).reduce((s, k) => s + k.volumen, 0)
    return {
      anzahl: ks.length,
      neu: ks.filter((k) => k.status === "neu").length,
      offen: offeneVol,
      auftrag: ks.filter((k) => ["auftrag", "abgeschlossen"].includes(k.status)).reduce((s, k) => s + k.volumen, 0),
    }
  }, [gefiltert])

  const filterAktiv = columnFilters.length > 0 || globalFilter !== ""
  const schliessen = useCallback(() => setOffen(null), [])
  const option = (werte: readonly string[], label?: Record<string, string>) => werte.map((v) => ({ value: v, label: label?.[v] ?? v }))

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {[
          ["Kunden", String(kennzahlen.anzahl), filterAktiv ? "gefiltert" : "gesamt"],
          ["Neue Anfragen", String(kennzahlen.neu), "noch ohne Angebot"],
          ["Offenes Volumen", eur(kennzahlen.offen), "Angebot gesendet oder Termin"],
          ["Auftragsvolumen", eur(kennzahlen.auftrag), "Auftrag oder abgeschlossen"],
        ].map(([titel, wert, info]) => (
          <Card key={titel} className="gap-1 py-4">
            <CardHeader className="px-4">
              <CardDescription>{titel}</CardDescription>
              <CardTitle className="text-xl tabular-nums sm:text-2xl">{wert}</CardTitle>
            </CardHeader>
            <CardContent className="text-muted-foreground px-4 text-xs">{info}</CardContent>
          </Card>
        ))}
      </div>

      {/* Werkzeugleiste: Suche, Filter, Ansicht */}
      <div className="flex flex-wrap items-center gap-2">
        <div className="relative w-full sm:w-72">
          <SearchIcon className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            value={globalFilter}
            onChange={(e) => setGlobalFilter(e.target.value)}
            placeholder="Name, Ort, E-Mail, Nr. suchen …"
            className="bg-background h-9 pl-9"
            aria-label="Kunden suchen"
          />
        </div>
        <FacetFilter column={table.getColumn("status")} title="Status" options={option(STATUSWERTE, STATUS_LABEL)} />
        <FacetFilter column={table.getColumn("gewerk")} title="Gewerk" options={option(GEWERKE)} />
        <FacetFilter
          column={table.getColumn("quelle")}
          title="Quelle"
          options={option(["WP10-Landingpage", "Webseite", "Instagram", "Empfehlung", "Telefon"])}
        />
        <FacetFilter column={table.getColumn("sprache")} title="Sprache" options={option(["DE", "FR", "EN"])} />
        {filterAktiv && (
          <Button
            variant="ghost"
            size="sm"
            className="h-9"
            onClick={() => {
              table.resetColumnFilters()
              setGlobalFilter("")
            }}
          >
            Zurücksetzen <XIcon />
          </Button>
        )}

        <div className="ml-auto flex items-center gap-2">
          {ansicht === "tabelle" && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="h-9">
                  <Columns3Icon /> Spalten
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>Spalten anzeigen</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {table
                  .getAllColumns()
                  .filter((c) => c.getCanHide())
                  .map((c) => (
                    <DropdownMenuCheckboxItem
                      key={c.id}
                      checked={c.getIsVisible()}
                      onCheckedChange={(v) => c.toggleVisibility(!!v)}
                      onSelect={(e) => e.preventDefault()}
                    >
                      {SPALTEN_NAMEN[c.id] ?? c.id}
                    </DropdownMenuCheckboxItem>
                  ))}
              </DropdownMenuContent>
            </DropdownMenu>
          )}
          <div className="bg-background inline-flex rounded-md border p-0.5" role="tablist" aria-label="Ansicht">
            {(
              [
                ["karten", "Karten", LayoutGridIcon],
                ["tabelle", "Tabelle", TableIcon],
              ] as const
            ).map(([wert, label, Icon]) => (
              <button
                key={wert}
                role="tab"
                aria-selected={ansicht === wert}
                onClick={() => setAnsicht(wert)}
                className={cn(
                  "relative inline-flex h-7 items-center gap-1.5 rounded px-2.5 text-sm font-medium transition-colors",
                  ansicht === wert ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {ansicht === wert && (
                  <motion.span layoutId="ansicht-marker" transition={sanft} className="bg-primary absolute inset-0 rounded" />
                )}
                <Icon className="relative size-4" />
                <span className="relative">{label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      <LayoutGroup>
        {ansicht === "karten" ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {table.getRowModel().rows.map((row) => {
              const k = row.original
              const istOffen = offen?.kunde.id === k.id && offen.vonKarte
              return (
                <motion.button
                  key={k.id}
                  layoutId={`karte-${k.id}`}
                  transition={sanft}
                  onClick={() => setOffen({ kunde: k, vonKarte: true })}
                  className={cn(
                    "bg-card group relative overflow-hidden rounded-2xl border p-4 text-left shadow-xs transition-shadow hover:shadow-md",
                    "focus-visible:ring-ring/50 outline-none focus-visible:ring-[3px]",
                    istOffen && "invisible",
                  )}
                  style={{ borderRadius: 16 }}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  aria-label={`${k.vorname} ${k.nachname} öffnen`}
                >
                  <div className="bg-primary absolute inset-x-0 top-0 h-1 origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100" />
                  <div className="flex items-start gap-3">
                    <motion.div
                      layoutId={`avatar-${k.id}`}
                      transition={sanft}
                      className="bg-primary/10 text-primary grid size-10 shrink-0 place-items-center rounded-full text-sm font-bold"
                    >
                      {initialen(k)}
                    </motion.div>
                    <div className="min-w-0 flex-1">
                      <motion.div layoutId={`name-${k.id}`} transition={sanft} className="truncate font-semibold">
                        {k.vorname} {k.nachname}
                      </motion.div>
                      <div className="text-muted-foreground truncate text-xs">
                        {k.plz} {k.ort}
                      </div>
                    </div>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2">
                    <StatusBadge status={k.status} layoutId={`status-${k.id}`} />
                    <span className="text-sm font-semibold tabular-nums">{eur(k.volumen)}</span>
                  </div>
                  <div className="text-muted-foreground mt-3 flex justify-between text-xs">
                    <span>{k.gewerk}</span>
                    <span className="tabular-nums">{datum(k.eingang)}</span>
                  </div>
                </motion.button>
              )
            })}
          </div>
        ) : (
          <div className="bg-card overflow-hidden rounded-xl border">
            <Table>
              <TableHeader>
                {table.getHeaderGroups().map((hg) => (
                  <TableRow key={hg.id}>
                    {hg.headers.map((h) => (
                      <TableHead key={h.id} className="px-4">
                        {h.isPlaceholder ? null : flexRender(h.column.columnDef.header, h.getContext())}
                      </TableHead>
                    ))}
                  </TableRow>
                ))}
              </TableHeader>
              <TableBody>
                {table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    className="cursor-pointer"
                    tabIndex={0}
                    onClick={() => setOffen({ kunde: row.original, vonKarte: false })}
                    onKeyDown={(e) => e.key === "Enter" && setOffen({ kunde: row.original, vonKarte: false })}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id} className="px-4">
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        )}

        {table.getRowModel().rows.length === 0 && (
          <div className="text-muted-foreground bg-card rounded-xl border py-16 text-center text-sm">
            Keine Kunden gefunden. Suche oder Filter anpassen.
          </div>
        )}

        <KundenDetail kunde={offen?.kunde ?? null} vonKarte={offen?.vonKarte ?? false} onClose={schliessen} />
      </LayoutGroup>

      {/* Seitenumschaltung */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <span className="text-muted-foreground">
          {gefiltert.length} {gefiltert.length === 1 ? "Kunde" : "Kunden"}
        </span>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-muted-foreground hidden sm:inline">Pro Seite</span>
            <Select value={String(table.getState().pagination.pageSize)} onValueChange={(v) => table.setPageSize(Number(v))}>
              <SelectTrigger size="sm" className="bg-background w-20">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[12, 24, 48].map((n) => (
                  <SelectItem key={n} value={String(n)}>
                    {n}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <span className="tabular-nums">
            Seite {table.getState().pagination.pageIndex + 1} von {Math.max(1, table.getPageCount())}
          </span>
          <div className="flex gap-1">
            <Button variant="outline" size="icon" className="size-8" onClick={() => table.previousPage()} disabled={!table.getCanPreviousPage()} aria-label="Vorherige Seite">
              <ChevronLeftIcon />
            </Button>
            <Button variant="outline" size="icon" className="size-8" onClick={() => table.nextPage()} disabled={!table.getCanNextPage()} aria-label="Nächste Seite">
              <ChevronRightIcon />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
