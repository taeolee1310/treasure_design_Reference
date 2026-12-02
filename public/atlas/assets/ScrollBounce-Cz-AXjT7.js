var e=`import { useRef, useState, type PointerEvent, type ReactNode } from "react";\r
\r
/** Capture only once the pointer really drags, so plain clicks still reach buttons inside. */\r
function captureOnDrag(event: PointerEvent<HTMLElement>, distance: number) {\r
  if (distance > 4 && !event.currentTarget.hasPointerCapture?.(event.pointerId)) {\r
    event.currentTarget.setPointerCapture?.(event.pointerId);\r
  }\r
}\r
\r
export interface ScrollBounceProps {\r
  readonly children: ReactNode;\r
  readonly label: string;\r
  readonly height?: number;\r
}\r
\r
/**\r
 * Scroll area that stretches a little when pulled past the top or bottom and springs\r
 * back, so people feel the end of the list. It also sets overscroll-behavior: contain so\r
 * reaching the end does not start scrolling the page behind it.\r
 */\r
export function ScrollBounce({ children, label, height = 240 }: ScrollBounceProps) {\r
  const [stretch, setStretch] = useState(0);\r
  const [dragging, setDragging] = useState(false);\r
  const startRef = useRef<{ y: number; top: number } | null>(null);\r
\r
  function handleDown(event: PointerEvent<HTMLDivElement>) {\r
    startRef.current = { y: event.clientY, top: event.currentTarget.scrollTop };\r
    setDragging(true);\r
  }\r
\r
  function handleMove(event: PointerEvent<HTMLDivElement>) {\r
    const start = startRef.current;\r
    if (!start) return;\r
    captureOnDrag(event, Math.abs(event.clientY - start.y));\r
    const element = event.currentTarget;\r
    const max = element.scrollHeight - element.clientHeight;\r
    const target = start.top - (event.clientY - start.y);\r
    element.scrollTop = target;\r
    // Past an edge, move a third of the finger's distance: it feels like resistance.\r
    if (target < 0) setStretch(-target / 3);\r
    else if (target > max) setStretch(-(target - max) / 3);\r
    else setStretch(0);\r
  }\r
\r
  function handleUp() {\r
    startRef.current = null;\r
    setDragging(false);\r
    setStretch(0);\r
  }\r
\r
  return (\r
    <div\r
      role="region"\r
      aria-label={label}\r
      tabIndex={0}\r
      onPointerDown={handleDown}\r
      onPointerMove={handleMove}\r
      onPointerUp={handleUp}\r
      onPointerCancel={handleUp}\r
      className="touch-none overflow-y-auto overscroll-contain select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"\r
      style={{ height }}\r
    >\r
      <div\r
        className={\r
          dragging ? "" : "transition-transform duration-300 ease-out motion-reduce:transition-none"\r
        }\r
        style={{ transform: \`translateY(\${stretch}px)\` }}\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};