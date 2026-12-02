var e=`import { useRef, useState, type KeyboardEvent, type PointerEvent } from "react";\r
\r
export interface Waypoint {\r
  readonly id: string;\r
  readonly name: string;\r
  /** Position on the map, in map units (see \`mapSize\`). */\r
  readonly x: number;\r
  readonly y: number;\r
}\r
\r
export interface WaypointReorderLabels {\r
  readonly map: string;\r
  readonly list: string;\r
  /** Accessible name of a stop's drag handle, including the arrow-key hint. */\r
  readonly handle: (name: string) => string;\r
  /** Text between two stops, e.g. (minutes) => \`도보 \${minutes}분\`. */\r
  readonly leg: (minutes: number) => string;\r
  /** Status line with the whole trip, e.g. (minutes) => \`총 도보 \${minutes}분\`. */\r
  readonly total: (minutes: number) => string;\r
}\r
\r
export interface WaypointReorderProps {\r
  /** The first stop is the starting point and stays first. */\r
  readonly stops: readonly Waypoint[];\r
  readonly mapSize: { readonly width: number; readonly height: number };\r
  /** Travel time between two stops in minutes. */\r
  readonly minutesBetween: (from: Waypoint, to: Waypoint) => number;\r
  readonly initialSelectedId?: string;\r
  readonly labels: WaypointReorderLabels;\r
}\r
\r
/**\r
 * Itinerary editor where the list order drives the map. Dragging a stop by its handle (or\r
 * pressing ↑/↓ on the handle) reorders it; pin numbers, the route line and every leg time\r
 * update together. Selection belongs to the stop, not the position, so a selected stop stays\r
 * selected wherever it moves. The first stop is the start and does not move.\r
 */\r
export function WaypointReorder({\r
  stops,\r
  mapSize,\r
  minutesBetween,\r
  initialSelectedId,\r
  labels,\r
}: WaypointReorderProps) {\r
  const [order, setOrder] = useState(() => stops.map((stop) => stop.id));\r
  const [selectedId, setSelectedId] = useState(initialSelectedId);\r
  const drag = useRef<{ id: string; startY: number; startIndex: number; stride: number } | null>(\r
    null,\r
  );\r
  const handleRefs = useRef(new Map<string, HTMLButtonElement>());\r
  const route = order.map((id) => stops.find((stop) => stop.id === id)!);\r
  const legs = route.slice(1).map((stop, index) => minutesBetween(route[index]!, stop));\r
  const total = legs.reduce((sum, minutes) => sum + minutes, 0);\r
\r
  function moveTo(id: string, target: number) {\r
    setOrder((current) => {\r
      const from = current.indexOf(id);\r
      const to = Math.min(current.length - 1, Math.max(1, target));\r
      if (from === to) return current;\r
      const next = current.filter((stopId) => stopId !== id);\r
      next.splice(to, 0, id);\r
      return next;\r
    });\r
  }\r
\r
  function handlePointerDown(event: PointerEvent<HTMLButtonElement>, id: string) {\r
    event.currentTarget.setPointerCapture?.(event.pointerId);\r
    const item = event.currentTarget.closest("li");\r
    drag.current = {\r
      id,\r
      startY: event.clientY,\r
      startIndex: order.indexOf(id),\r
      // One step is a list item, which includes the leg line under it.\r
      stride: item?.offsetHeight || 48,\r
    };\r
  }\r
\r
  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {\r
    const current = drag.current;\r
    if (!current) return;\r
    const steps = Math.round((event.clientY - current.startY) / current.stride);\r
    moveTo(current.id, current.startIndex + steps);\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, id: string) {\r
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;\r
    event.preventDefault();\r
    moveTo(id, order.indexOf(id) + (event.key === "ArrowDown" ? 1 : -1));\r
    // Keep focus on the handle after the list re-renders.\r
    requestAnimationFrame(() => handleRefs.current.get(id)?.focus());\r
  }\r
\r
  return (\r
    <div className="flex gap-3 text-sm">\r
      <svg\r
        role="img"\r
        aria-label={labels.map}\r
        viewBox={\`0 0 \${mapSize.width} \${mapSize.height}\`}\r
        className="w-32 shrink-0 self-start rounded-lg bg-emerald-50"\r
      >\r
        <polyline\r
          points={route.map((stop) => \`\${stop.x},\${stop.y}\`).join(" ")}\r
          fill="none"\r
          strokeWidth={3}\r
          strokeLinejoin="round"\r
          strokeDasharray="6 4"\r
          className="stroke-blue-500"\r
        />\r
        {route.map((stop, index) => (\r
          <g key={stop.id}>\r
            {stop.id === selectedId && (\r
              <circle cx={stop.x} cy={stop.y} r={15} className="fill-blue-500/25" />\r
            )}\r
            <circle\r
              cx={stop.x}\r
              cy={stop.y}\r
              r={10}\r
              className={index === 0 ? "fill-slate-700" : "fill-blue-600"}\r
            />\r
            <text\r
              x={stop.x}\r
              y={stop.y + 4}\r
              textAnchor="middle"\r
              className="fill-white text-[11px] font-semibold"\r
            >\r
              {index + 1}\r
            </text>\r
          </g>\r
        ))}\r
      </svg>\r
\r
      <div className="min-w-0 flex-1 space-y-2">\r
        <ol aria-label={labels.list}>\r
          {route.map((stop, index) => (\r
            <li key={stop.id}>\r
              <div\r
                className={\`flex items-center gap-2 rounded-lg border px-2 py-1 \${stop.id === selectedId ? "border-blue-500 bg-blue-50" : "border-slate-200 bg-white"}\`}\r
              >\r
                <span\r
                  aria-hidden="true"\r
                  className={\`grid size-5 shrink-0 place-items-center rounded-full text-[11px] font-semibold text-white \${index === 0 ? "bg-slate-700" : "bg-blue-600"}\`}\r
                >\r
                  {index + 1}\r
                </span>\r
                <button\r
                  type="button"\r
                  aria-pressed={stop.id === selectedId}\r
                  onClick={() => setSelectedId(stop.id)}\r
                  className="min-w-0 flex-1 truncate text-left text-slate-800 focus-visible:underline focus-visible:outline-none"\r
                >\r
                  {stop.name}\r
                </button>\r
                {index > 0 && (\r
                  <button\r
                    ref={(element) => {\r
                      if (element) handleRefs.current.set(stop.id, element);\r
                      else handleRefs.current.delete(stop.id);\r
                    }}\r
                    type="button"\r
                    aria-label={labels.handle(stop.name)}\r
                    onPointerDown={(event) => handlePointerDown(event, stop.id)}\r
                    onPointerMove={handlePointerMove}\r
                    onPointerUp={() => {\r
                      drag.current = null;\r
                    }}\r
                    onKeyDown={(event) => handleKeyDown(event, stop.id)}\r
                    className="grid size-6 shrink-0 cursor-grab touch-none place-items-center rounded text-slate-400 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none active:cursor-grabbing"\r
                  >\r
                    <span aria-hidden="true">⠿</span>\r
                  </button>\r
                )}\r
              </div>\r
              {index < legs.length && (\r
                <p className="py-0.5 pl-3.5 text-[11px] text-slate-500">\r
                  ↓ {labels.leg(legs[index]!)}\r
                </p>\r
              )}\r
            </li>\r
          ))}\r
        </ol>\r
        <p role="status" className="text-xs font-medium text-slate-700">\r
          {labels.total(total)}\r
        </p>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};