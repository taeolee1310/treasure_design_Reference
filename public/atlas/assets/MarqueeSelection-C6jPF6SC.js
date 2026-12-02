var e=`import { useRef, useState, type PointerEvent, type ReactNode } from "react";\r
\r
export interface MarqueeItem {\r
  readonly id: string;\r
  readonly label: string;\r
  /** Picture drawn above the label, e.g. a thumbnail. */\r
  readonly preview: ReactNode;\r
}\r
\r
export interface MarqueeSelectionProps {\r
  readonly label: string;\r
  readonly items: readonly MarqueeItem[];\r
  readonly onChange?: (selectedIds: readonly string[]) => void;\r
}\r
\r
interface Box {\r
  readonly x: number;\r
  readonly y: number;\r
  readonly width: number;\r
  readonly height: number;\r
}\r
\r
/**\r
 * Item grid where dragging from empty space draws a selection box. Every item the box\r
 * touches is selected while the box moves, so growing or shrinking it updates the selection\r
 * at each boundary. Items are also toggle buttons (click or Space), Ctrl/⌘+A selects all and\r
 * Escape clears, so the selection never depends on dragging.\r
 */\r
export function MarqueeSelection({ label, items, onChange }: MarqueeSelectionProps) {\r
  const areaRef = useRef<HTMLDivElement>(null);\r
  const itemRefs = useRef(new Map<string, HTMLElement>());\r
  const startRef = useRef<{ x: number; y: number } | null>(null);\r
  const [box, setBox] = useState<Box | null>(null);\r
  const [selected, setSelected] = useState<readonly string[]>([]);\r
\r
  function commit(next: readonly string[]) {\r
    setSelected(next);\r
    onChange?.(next);\r
  }\r
\r
  function pointAt(event: PointerEvent) {\r
    const area = areaRef.current!.getBoundingClientRect();\r
    return { x: event.clientX - area.left, y: event.clientY - area.top };\r
  }\r
\r
  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {\r
    // Only empty space starts a box; pressing an item toggles it instead.\r
    if ((event.target as HTMLElement).closest("[data-marquee-item]")) return;\r
    event.currentTarget.setPointerCapture?.(event.pointerId);\r
    startRef.current = pointAt(event);\r
    setBox({ ...startRef.current, width: 0, height: 0 });\r
    commit([]);\r
  }\r
\r
  function handlePointerMove(event: PointerEvent<HTMLDivElement>) {\r
    const start = startRef.current;\r
    if (!start) return;\r
    const point = pointAt(event);\r
    const next = {\r
      x: Math.min(start.x, point.x),\r
      y: Math.min(start.y, point.y),\r
      width: Math.abs(point.x - start.x),\r
      height: Math.abs(point.y - start.y),\r
    };\r
    setBox(next);\r
    const area = areaRef.current!.getBoundingClientRect();\r
    const touched = items\r
      .filter((item) => {\r
        const rect = itemRefs.current.get(item.id)?.getBoundingClientRect();\r
        if (!rect) return false;\r
        const left = rect.left - area.left;\r
        const top = rect.top - area.top;\r
        return (\r
          left < next.x + next.width &&\r
          left + rect.width > next.x &&\r
          top < next.y + next.height &&\r
          top + rect.height > next.y\r
        );\r
      })\r
      .map((item) => item.id);\r
    if (touched.join() !== selected.join()) commit(touched);\r
  }\r
\r
  function endBox() {\r
    startRef.current = null;\r
    setBox(null);\r
  }\r
\r
  function toggle(id: string) {\r
    commit(\r
      selected.includes(id)\r
        ? selected.filter((selectedId) => selectedId !== id)\r
        : items\r
            .map((item) => item.id)\r
            .filter((itemId) => itemId === id || selected.includes(itemId)),\r
    );\r
  }\r
\r
  return (\r
    <div\r
      ref={areaRef}\r
      role="group"\r
      aria-label={label}\r
      onPointerDown={handlePointerDown}\r
      onPointerMove={handlePointerMove}\r
      onPointerUp={endBox}\r
      onPointerCancel={endBox}\r
      onKeyDown={(event) => {\r
        if (event.key === "Escape") commit([]);\r
        if (event.key === "a" && (event.ctrlKey || event.metaKey)) {\r
          event.preventDefault();\r
          commit(items.map((item) => item.id));\r
        }\r
      }}\r
      className="relative grid touch-none grid-cols-3 gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 select-none"\r
    >\r
      {items.map((item) => {\r
        const isSelected = selected.includes(item.id);\r
        return (\r
          <button\r
            key={item.id}\r
            ref={(element) => {\r
              if (element) itemRefs.current.set(item.id, element);\r
              else itemRefs.current.delete(item.id);\r
            }}\r
            type="button"\r
            data-marquee-item=""\r
            aria-pressed={isSelected}\r
            onClick={() => toggle(item.id)}\r
            className={\`relative rounded-lg p-1 text-left text-xs text-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none \${isSelected ? "bg-blue-100 ring-2 ring-blue-500" : "hover:bg-white"}\`}\r
          >\r
            <span className="block overflow-hidden rounded-md">{item.preview}</span>\r
            <span className="mt-1 block truncate">{item.label}</span>\r
            {isSelected && (\r
              <span\r
                aria-hidden="true"\r
                className="absolute top-2 right-2 grid size-4 place-items-center rounded-full bg-blue-600 text-[10px] text-white"\r
              >\r
                ✓\r
              </span>\r
            )}\r
          </button>\r
        );\r
      })}\r
      {box && (\r
        <span\r
          aria-hidden="true"\r
          className="pointer-events-none absolute border border-blue-500 bg-blue-500/10"\r
          style={{ left: box.x, top: box.y, width: box.width, height: box.height }}\r
        />\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};