var e=`import { useState, type KeyboardEvent } from "react";\r
\r
export interface SeatMapLabels {\r
  /** Name of the whole seat grid, e.g. "좌석 배치도". */\r
  readonly map: string;\r
  /** Text on the bar that marks the front, e.g. "스크린". */\r
  readonly screen: string;\r
  readonly available: string;\r
  readonly selected: string;\r
  readonly booked: string;\r
}\r
\r
export interface SeatMapProps {\r
  /** Row letters, front to back, e.g. ["A", "B", "C"]. */\r
  readonly rows: readonly string[];\r
  readonly seatsPerRow: number;\r
  /** A gap is drawn after this seat number, e.g. 4 for an aisle in the middle. */\r
  readonly aisleAfter?: number;\r
  /** Seats already sold, e.g. ["A1", "C8"]. */\r
  readonly booked: readonly string[];\r
  readonly maxSelected: number;\r
  readonly onChange: (selected: readonly string[]) => void;\r
  readonly labels: SeatMapLabels;\r
}\r
\r
/**\r
 * Seat picker laid out like the room. Each seat is a toggle button named by its seat code\r
 * and state; sold seats keep their place but show × instead of a number, so the state does\r
 * not rely on colour. Arrow keys move between seats (one seat is in the tab order at a\r
 * time), and Space or Enter toggles the focused seat.\r
 */\r
export function SeatMap({\r
  rows,\r
  seatsPerRow,\r
  aisleAfter,\r
  booked,\r
  maxSelected,\r
  onChange,\r
  labels,\r
}: SeatMapProps) {\r
  const [selected, setSelected] = useState<readonly string[]>([]);\r
  const [focus, setFocus] = useState({ row: 0, seat: 0 });\r
  const seatId = (row: number, seat: number) => \`\${rows[row]}\${seat + 1}\`;\r
\r
  function toggle(seat: string) {\r
    if (booked.includes(seat)) return;\r
    const isSelected = selected.includes(seat);\r
    if (!isSelected && selected.length >= maxSelected) return;\r
    const next = isSelected\r
      ? selected.filter((code) => code !== seat)\r
      : [...selected, seat].toSorted((a, b) => a.localeCompare(b, "en", { numeric: true }));\r
    setSelected(next);\r
    onChange(next);\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    const moves: Record<string, [number, number]> = {\r
      ArrowUp: [-1, 0],\r
      ArrowDown: [1, 0],\r
      ArrowLeft: [0, -1],\r
      ArrowRight: [0, 1],\r
    };\r
    const move = moves[event.key];\r
    if (!move) return;\r
    event.preventDefault();\r
    const row = Math.min(rows.length - 1, Math.max(0, focus.row + move[0]));\r
    const seat = Math.min(seatsPerRow - 1, Math.max(0, focus.seat + move[1]));\r
    setFocus({ row, seat });\r
    event.currentTarget\r
      .querySelector<HTMLButtonElement>(\`[data-seat="\${seatId(row, seat)}"]\`)\r
      ?.focus();\r
  }\r
\r
  const seatClass = {\r
    available: "border-slate-300 bg-white text-slate-600 hover:border-slate-500",\r
    selected: "border-slate-900 bg-slate-900 font-semibold text-white",\r
    booked: "cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400",\r
  } as const;\r
\r
  return (\r
    <div className="space-y-2 text-xs">\r
      <div aria-hidden="true" className="mx-auto h-1.5 w-3/4 rounded-full bg-slate-300" />\r
      <p aria-hidden="true" className="text-center text-[11px] text-slate-500">\r
        {labels.screen}\r
      </p>\r
      <div role="group" aria-label={labels.map} onKeyDown={handleKeyDown} className="space-y-1">\r
        {rows.map((row, rowIndex) => (\r
          <div key={row} className="flex items-center justify-center gap-1">\r
            <span aria-hidden="true" className="w-4 text-center text-slate-400">\r
              {row}\r
            </span>\r
            {Array.from({ length: seatsPerRow }, (_, seatIndex) => {\r
              const code = seatId(rowIndex, seatIndex);\r
              const state = booked.includes(code)\r
                ? "booked"\r
                : selected.includes(code)\r
                  ? "selected"\r
                  : "available";\r
              const isFocusable = focus.row === rowIndex && focus.seat === seatIndex;\r
              return (\r
                <button\r
                  key={code}\r
                  type="button"\r
                  data-seat={code}\r
                  aria-label={\`\${code} \${labels[state]}\`}\r
                  aria-pressed={state === "booked" ? undefined : state === "selected"}\r
                  aria-disabled={state === "booked" || undefined}\r
                  tabIndex={isFocusable ? 0 : -1}\r
                  onFocus={() => setFocus({ row: rowIndex, seat: seatIndex })}\r
                  onClick={() => toggle(code)}\r
                  className={\`grid size-6 place-items-center rounded-t-md rounded-b-sm border text-[10px] tabular-nums focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 focus-visible:outline-none \${seatClass[state]} \${aisleAfter === seatIndex + 1 ? "mr-3" : ""}\`}\r
                >\r
                  {state === "booked" ? "×" : seatIndex + 1}\r
                </button>\r
              );\r
            })}\r
          </div>\r
        ))}\r
      </div>\r
      <ul aria-hidden="true" className="flex justify-center gap-3 text-[11px] text-slate-500">\r
        <li className="flex items-center gap-1">\r
          <span className="size-3 rounded-sm border border-slate-300 bg-white" />\r
          {labels.available}\r
        </li>\r
        <li className="flex items-center gap-1">\r
          <span className="size-3 rounded-sm bg-slate-900" />\r
          {labels.selected}\r
        </li>\r
        <li className="flex items-center gap-1">\r
          <span className="grid size-3 place-items-center rounded-sm bg-slate-100 text-[9px] leading-none">\r
            ×\r
          </span>\r
          {labels.booked}\r
        </li>\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};