var e=`import { useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";\r
\r
export interface AreaListing {\r
  readonly id: string;\r
  readonly name: string;\r
  readonly price: string;\r
  /** Position on the world map, in map px. */\r
  readonly x: number;\r
  readonly y: number;\r
}\r
\r
export interface SearchThisAreaLabels {\r
  readonly map: string;\r
  readonly searchHere: string;\r
  readonly results: string;\r
  /** Status line, e.g. (count) => \`이 지역 숙소 \${count}개\`. */\r
  readonly count: (count: number) => string;\r
}\r
\r
export interface SearchThisAreaProps {\r
  readonly world: { readonly width: number; readonly height: number };\r
  readonly view: { readonly width: number; readonly height: number };\r
  readonly listings: readonly AreaListing[];\r
  /** Decorative map drawing (roads, area names) in world px. */\r
  readonly background?: ReactNode;\r
  readonly labels: SearchThisAreaLabels;\r
}\r
\r
const KEY_STEP = 40;\r
/** How far the map must move, in px, before offering a new search. */\r
const MOVE_THRESHOLD = 24;\r
\r
/**\r
 * Map search that does not refresh while the map moves. Panning keeps the current results\r
 * (their pins move with the map); once the view has moved, a "search this area" button\r
 * appears, and pressing it replaces pins, list and count together for the new view. The map\r
 * pans by dragging or, when focused, with the arrow keys.\r
 */\r
export function SearchThisArea({ world, view, listings, background, labels }: SearchThisAreaProps) {\r
  const [position, setPosition] = useState({ x: 0, y: 0 });\r
  const [searched, setSearched] = useState({ x: 0, y: 0 });\r
  const drag = useRef<{ x: number; y: number } | null>(null);\r
  const results = listings.filter(\r
    (listing) =>\r
      listing.x >= searched.x &&\r
      listing.x <= searched.x + view.width &&\r
      listing.y >= searched.y &&\r
      listing.y <= searched.y + view.height,\r
  );\r
  const moved =\r
    Math.abs(position.x - searched.x) > MOVE_THRESHOLD ||\r
    Math.abs(position.y - searched.y) > MOVE_THRESHOLD;\r
\r
  function panBy(dx: number, dy: number) {\r
    setPosition((current) => ({\r
      x: Math.min(world.width - view.width, Math.max(0, current.x + dx)),\r
      y: Math.min(world.height - view.height, Math.max(0, current.y + dy)),\r
    }));\r
  }\r
\r
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {\r
    const start = drag.current;\r
    if (!start) return;\r
    panBy(start.x - event.clientX, start.y - event.clientY);\r
    drag.current = { x: event.clientX, y: event.clientY };\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    const moves: Record<string, [number, number]> = {\r
      ArrowLeft: [-KEY_STEP, 0],\r
      ArrowRight: [KEY_STEP, 0],\r
      ArrowUp: [0, -KEY_STEP],\r
      ArrowDown: [0, KEY_STEP],\r
    };\r
    const move = moves[event.key];\r
    if (!move) return;\r
    event.preventDefault();\r
    panBy(...move);\r
  }\r
\r
  return (\r
    <div className="space-y-2 text-sm">\r
      <div className="relative">\r
        <div\r
          role="region"\r
          aria-label={labels.map}\r
          tabIndex={0}\r
          onKeyDown={handleKeyDown}\r
          onPointerDown={(event) => {\r
            event.currentTarget.setPointerCapture?.(event.pointerId);\r
            drag.current = { x: event.clientX, y: event.clientY };\r
          }}\r
          onPointerMove={handlePointerMove}\r
          onPointerUp={() => {\r
            drag.current = null;\r
          }}\r
          className="relative cursor-grab touch-none overflow-hidden rounded-xl bg-emerald-50 select-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none active:cursor-grabbing"\r
          style={{ height: view.height }}\r
        >\r
          <div\r
            className="absolute top-0 left-0"\r
            style={{\r
              width: world.width,\r
              height: world.height,\r
              transform: \`translate(\${-position.x}px, \${-position.y}px)\`,\r
            }}\r
          >\r
            {background}\r
            {results.map((listing) => (\r
              <span\r
                key={listing.id}\r
                data-pin=""\r
                className="absolute -translate-x-1/2 -translate-y-full rounded-full bg-slate-900 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap text-white shadow"\r
                style={{ left: listing.x, top: listing.y }}\r
              >\r
                {listing.price}\r
              </span>\r
            ))}\r
          </div>\r
        </div>\r
        {moved && (\r
          <button\r
            type="button"\r
            onClick={() => setSearched(position)}\r
            className="absolute top-2 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-900 shadow-md ring-1 ring-slate-200 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          >\r
            ↻ {labels.searchHere}\r
          </button>\r
        )}\r
      </div>\r
\r
      <p role="status" className="text-xs font-medium text-slate-700">\r
        {labels.count(results.length)}\r
      </p>\r
      <ul\r
        aria-label={labels.results}\r
        className="max-h-[4.5rem] divide-y divide-slate-100 overflow-y-auto"\r
      >\r
        {results.map((listing) => (\r
          <li key={listing.id} className="flex justify-between py-1.5">\r
            <span className="text-slate-800">{listing.name}</span>\r
            <span className="text-slate-600 tabular-nums">{listing.price}</span>\r
          </li>\r
        ))}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};