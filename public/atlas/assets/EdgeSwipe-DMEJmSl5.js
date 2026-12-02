var e=`import { useRef, useState, type PointerEvent, type ReactNode } from "react";\r
\r
const EDGE = 24;\r
\r
/** Capture only once the pointer really drags, so plain clicks still reach buttons inside. */\r
function captureOnDrag(event: PointerEvent<HTMLElement>, distance: number) {\r
  if (distance > 4 && !event.currentTarget.hasPointerCapture?.(event.pointerId)) {\r
    event.currentTarget.setPointerCapture?.(event.pointerId);\r
  }\r
}\r
\r
export interface EdgeSwipeProps {\r
  readonly children: ReactNode;\r
  /** Panel revealed by swiping in from the left edge. */\r
  readonly panel: ReactNode;\r
  readonly open: boolean;\r
  readonly onOpenChange: (open: boolean) => void;\r
  readonly panelLabel: string;\r
  readonly width?: number;\r
}\r
\r
/**\r
 * Swipe in from the left edge to pull out a panel (menu, back). Only drags that start\r
 * within the first 24 px count, so normal horizontal scrolling still works. A menu button\r
 * and Escape open and close it too.\r
 */\r
export function EdgeSwipe({\r
  children,\r
  panel,\r
  open,\r
  onOpenChange,\r
  panelLabel,\r
  width = 180,\r
}: EdgeSwipeProps) {\r
  const [drag, setDrag] = useState<number | null>(null);\r
  const startRef = useRef<number | null>(null);\r
  const downRef = useRef(0);\r
  const offset = drag ?? (open ? width : 0);\r
\r
  function handleDown(event: PointerEvent<HTMLDivElement>) {\r
    const left = event.currentTarget.getBoundingClientRect().left;\r
    if (!open && event.clientX - left > EDGE) return;\r
    downRef.current = event.clientX;\r
    startRef.current = event.clientX - (open ? width : 0);\r
  }\r
\r
  function handleUp() {\r
    if (startRef.current === null) return;\r
    startRef.current = null;\r
    if (drag !== null) onOpenChange(drag > width / 2);\r
    setDrag(null);\r
  }\r
\r
  return (\r
    <div\r
      onPointerDown={handleDown}\r
      onPointerMove={(event) => {\r
        if (startRef.current === null) return;\r
        const moved = Math.abs(event.clientX - downRef.current);\r
        captureOnDrag(event, moved);\r
        if (moved > 4) setDrag(Math.min(width, Math.max(0, event.clientX - startRef.current)));\r
      }}\r
      onPointerUp={handleUp}\r
      onPointerCancel={handleUp}\r
      onKeyDown={(event) => {\r
        if (event.key === "Escape" && open) onOpenChange(false);\r
      }}\r
      className="relative h-full touch-pan-y overflow-hidden"\r
    >\r
      {children}\r
      <span\r
        aria-hidden="true"\r
        className="absolute inset-0 bg-slate-900"\r
        style={{ opacity: (offset / width) * 0.3, pointerEvents: open ? "auto" : "none" }}\r
        onClick={() => onOpenChange(false)}\r
      />\r
      <nav\r
        aria-label={panelLabel}\r
        hidden={!open && drag === null}\r
        className={\`absolute inset-y-0 left-0 bg-white shadow-xl \${drag === null ? "transition-transform duration-200 motion-reduce:transition-none" : ""}\`}\r
        style={{ width, transform: \`translateX(\${offset - width}px)\` }}\r
      >\r
        {panel}\r
      </nav>\r
    </div>\r
  );\r
}\r
`;export{e as default};