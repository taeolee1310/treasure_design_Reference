var e=`import { useRef, useState, type KeyboardEvent } from "react";\r
\r
export interface MapRegion {\r
  readonly id: string;\r
  readonly name: string;\r
  /** Tile column and row; neighbouring regions sit in neighbouring tiles. */\r
  readonly col: number;\r
  readonly row: number;\r
  /** Missing values are drawn hatched, never as the lightest step. */\r
  readonly value: number | null;\r
}\r
\r
export interface ChoroplethMapLabels {\r
  readonly title: string;\r
  readonly legend: string;\r
  readonly noData: string;\r
  /** Text of a legend step; the last step has no upper bound, e.g. \`\${from} 이상\`. */\r
  readonly step: (range: readonly [number, number | null]) => string;\r
  readonly readout: (region: MapRegion, step: number | null) => string;\r
  readonly hint: string;\r
}\r
\r
export interface ChoroplethMapProps {\r
  readonly regions: readonly MapRegion[];\r
  /** Upper bounds of each colour step except the last, e.g. [1000, 2000, 3000, 4000]. */\r
  readonly breaks: readonly number[];\r
  readonly labels: ChoroplethMapLabels;\r
}\r
\r
const STEPS = ["bg-sky-100", "bg-sky-200", "bg-sky-400", "bg-sky-600", "bg-sky-800"];\r
const INK = ["text-slate-800", "text-slate-800", "text-slate-900", "text-white", "text-white"];\r
const TILE = 30;\r
const GAP = 3;\r
\r
export function stepOf(value: number, breaks: readonly number[]) {\r
  const index = breaks.findIndex((limit) => value < limit);\r
  return index === -1 ? breaks.length : index;\r
}\r
\r
/**\r
 * Value map drawn as equal tiles placed like the real regions, so a large district does not\r
 * look more important than a small one. Values fall into a few labelled steps of one hue;\r
 * pressing a legend step keeps only its regions in colour. Arrow keys move between tiles by\r
 * position and the readout names the region, its value and its step.\r
 */\r
export function ChoroplethMap({ regions, breaks, labels }: ChoroplethMapProps) {\r
  const [active, setActive] = useState<string | null>(null);\r
  const [focusId, setFocusId] = useState(regions[0]?.id);\r
  const [filter, setFilter] = useState<number | null>(null);\r
  const tiles = useRef(new Map<string, HTMLButtonElement>());\r
  const cols = Math.max(...regions.map((region) => region.col)) + 1;\r
  const rows = Math.max(...regions.map((region) => region.row)) + 1;\r
  const ranges = Array.from(\r
    { length: breaks.length + 1 },\r
    (_, index) => [index === 0 ? 0 : breaks[index - 1]!, breaks[index] ?? null] as const,\r
  );\r
  const shown = regions.find((region) => region.id === active);\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, from: MapRegion) {\r
    const move = {\r
      ArrowLeft: [-1, 0],\r
      ArrowRight: [1, 0],\r
      ArrowUp: [0, -1],\r
      ArrowDown: [0, 1],\r
    }[event.key];\r
    if (!move) return;\r
    event.preventDefault();\r
    const [dx, dy] = move as [number, number];\r
    // Nearest tile in that direction, preferring the same row or column.\r
    const next = regions\r
      .filter((region) =>\r
        dx ? Math.sign(region.col - from.col) === dx : Math.sign(region.row - from.row) === dy,\r
      )\r
      .toSorted((left, right) => {\r
        const score = (region: MapRegion) =>\r
          dx\r
            ? Math.abs(region.col - from.col) + Math.abs(region.row - from.row) * 2\r
            : Math.abs(region.row - from.row) + Math.abs(region.col - from.col) * 2;\r
        return score(left) - score(right);\r
      })[0];\r
    if (!next) return;\r
    setFocusId(next.id);\r
    setActive(next.id);\r
    tiles.current.get(next.id)?.focus();\r
  }\r
\r
  return (\r
    <figure className="text-sm">\r
      <figcaption className="font-semibold text-slate-900">{labels.title}</figcaption>\r
      <div\r
        role="group"\r
        aria-label={\`\${labels.title}, \${labels.hint}\`}\r
        className="relative mx-auto mt-2"\r
        style={{ width: cols * TILE + (cols - 1) * GAP, height: rows * TILE + (rows - 1) * GAP }}\r
        onMouseLeave={() => setActive(null)}\r
      >\r
        {regions.map((region) => {\r
          const step = region.value === null ? null : stepOf(region.value, breaks);\r
          const dimmed = filter !== null && step !== filter;\r
          return (\r
            <button\r
              key={region.id}\r
              ref={(node) => {\r
                if (node) tiles.current.set(region.id, node);\r
                else tiles.current.delete(region.id);\r
              }}\r
              type="button"\r
              tabIndex={region.id === focusId ? 0 : -1}\r
              aria-label={labels.readout(region, step)}\r
              onMouseEnter={() => setActive(region.id)}\r
              onFocus={() => {\r
                setFocusId(region.id);\r
                setActive(region.id);\r
              }}\r
              onKeyDown={(event) => handleKeyDown(event, region)}\r
              className={\`absolute grid place-items-center rounded text-[10px] leading-none font-medium transition-opacity motion-reduce:transition-none focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-slate-900 focus-visible:outline-none \${\r
                step === null\r
                  ? "bg-[repeating-linear-gradient(45deg,#f1f5f9_0_4px,#cbd5e1_4px_5px)] text-slate-600"\r
                  : \`\${STEPS[step]} \${INK[step]}\`\r
              } \${dimmed ? "opacity-25" : ""} \${region.id === active ? "ring-2 ring-slate-900" : ""}\`}\r
              style={{\r
                left: region.col * (TILE + GAP),\r
                top: region.row * (TILE + GAP),\r
                width: TILE,\r
                height: TILE,\r
              }}\r
            >\r
              {region.name.replace(/구$/, "")}\r
            </button>\r
          );\r
        })}\r
      </div>\r
      <p\r
        aria-live="polite"\r
        className="mt-1.5 min-h-4 text-center text-xs text-slate-700 tabular-nums"\r
      >\r
        {shown\r
          ? labels.readout(shown, shown.value === null ? null : stepOf(shown.value, breaks))\r
          : ""}\r
      </p>\r
      <div\r
        role="group"\r
        aria-label={labels.legend}\r
        className="mt-1 flex flex-wrap justify-center gap-1 text-[10px]"\r
      >\r
        {ranges.map((range, index) => (\r
          <button\r
            key={index}\r
            type="button"\r
            aria-pressed={filter === index}\r
            onClick={() => setFilter((current) => (current === index ? null : index))}\r
            className="flex items-center gap-1 rounded border border-transparent px-1 py-0.5 text-slate-600 tabular-nums aria-pressed:border-slate-900 aria-pressed:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          >\r
            <span aria-hidden="true" className={\`size-2.5 rounded-sm \${STEPS[index]}\`} />\r
            {labels.step(range)}\r
          </button>\r
        ))}\r
        <span className="flex items-center gap-1 px-1 py-0.5 text-slate-600">\r
          <span\r
            aria-hidden="true"\r
            className="size-2.5 rounded-sm bg-[repeating-linear-gradient(45deg,#f1f5f9_0_2px,#94a3b8_2px_3px)]"\r
          />\r
          {labels.noData}\r
        </span>\r
      </div>\r
    </figure>\r
  );\r
}\r
`;export{e as default};