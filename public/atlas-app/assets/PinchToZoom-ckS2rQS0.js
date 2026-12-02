var e=`import { useRef, useState, type PointerEvent, type ReactNode } from "react";\r
\r
export interface PinchToZoomProps {\r
  readonly children: ReactNode;\r
  readonly label: string;\r
  readonly min?: number;\r
  readonly max?: number;\r
  readonly zoomInLabel?: string;\r
  readonly zoomOutLabel?: string;\r
  readonly resetLabel?: string;\r
}\r
\r
/**\r
 * Picture that zooms with two fingers (pointer events), Ctrl/⌘ + wheel or a trackpad\r
 * pinch, and with + / − buttons for everyone else. Double-click toggles between 1× and 2×.\r
 * The zoom level is shown as text.\r
 */\r
export function PinchToZoom({\r
  children,\r
  label,\r
  min = 1,\r
  max = 3,\r
  zoomInLabel = "확대",\r
  zoomOutLabel = "축소",\r
  resetLabel = "원래 크기",\r
}: PinchToZoomProps) {\r
  const [scale, setScale] = useState(1);\r
  const pointers = useRef(new Map<number, { x: number; y: number }>());\r
  const startRef = useRef<{ distance: number; scale: number } | null>(null);\r
  const clamp = (value: number) => Math.min(max, Math.max(min, value));\r
  const distance = () => {\r
    const [a, b] = [...pointers.current.values()];\r
    return a && b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;\r
  };\r
\r
  function handleDown(event: PointerEvent<HTMLDivElement>) {\r
    event.currentTarget.setPointerCapture?.(event.pointerId);\r
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });\r
    if (pointers.current.size === 2) startRef.current = { distance: distance(), scale };\r
  }\r
\r
  function handleMove(event: PointerEvent<HTMLDivElement>) {\r
    if (!pointers.current.has(event.pointerId)) return;\r
    pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY });\r
    const start = startRef.current;\r
    if (start && pointers.current.size === 2 && start.distance > 0)\r
      setScale(clamp(start.scale * (distance() / start.distance)));\r
  }\r
\r
  function handleUp(event: PointerEvent<HTMLDivElement>) {\r
    pointers.current.delete(event.pointerId);\r
    if (pointers.current.size < 2) startRef.current = null;\r
  }\r
\r
  const button =\r
    "grid size-8 place-items-center rounded-full bg-white/90 text-sm text-slate-800 shadow hover:bg-white disabled:opacity-40";\r
\r
  return (\r
    <div className="relative overflow-hidden rounded-xl bg-slate-100">\r
      <div\r
        role="img"\r
        aria-label={\`\${label}, \${Math.round(scale * 100)}%\`}\r
        onPointerDown={handleDown}\r
        onPointerMove={handleMove}\r
        onPointerUp={handleUp}\r
        onPointerCancel={handleUp}\r
        onDoubleClick={() => setScale((value) => (value > 1 ? 1 : 2))}\r
        onWheel={(event) => {\r
          if (!event.ctrlKey && !event.metaKey) return;\r
          event.preventDefault();\r
          setScale((value) => clamp(value * (event.deltaY < 0 ? 1.1 : 0.9)));\r
        }}\r
        className="touch-none"\r
      >\r
        <div\r
          className="origin-center transition-transform duration-100 motion-reduce:transition-none"\r
          style={{ transform: \`scale(\${scale})\` }}\r
        >\r
          {children}\r
        </div>\r
      </div>\r
      <div className="absolute right-2 bottom-2 flex items-center gap-1">\r
        <span\r
          aria-live="polite"\r
          className="mr-1 rounded-full bg-black/50 px-2 py-0.5 text-xs text-white tabular-nums"\r
        >\r
          {Math.round(scale * 100)}%\r
        </span>\r
        <button\r
          type="button"\r
          aria-label={zoomOutLabel}\r
          disabled={scale <= min}\r
          onClick={() => setScale((value) => clamp(value - 0.5))}\r
          className={button}\r
        >\r
          <span aria-hidden="true">−</span>\r
        </button>\r
        <button\r
          type="button"\r
          aria-label={zoomInLabel}\r
          disabled={scale >= max}\r
          onClick={() => setScale((value) => clamp(value + 0.5))}\r
          className={button}\r
        >\r
          <span aria-hidden="true">+</span>\r
        </button>\r
        <button\r
          type="button"\r
          onClick={() => setScale(1)}\r
          className="rounded-full bg-white/90 px-2 py-1 text-xs text-slate-800 shadow"\r
        >\r
          {resetLabel}\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};