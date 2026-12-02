var e=`import { useEffect, useRef, type PointerEvent, type ReactNode } from "react";\r
\r
/** Capture only once the pointer really drags, so plain clicks still reach buttons inside. */\r
function captureOnDrag(event: PointerEvent<HTMLElement>, distance: number) {\r
  if (distance > 4 && !event.currentTarget.hasPointerCapture?.(event.pointerId)) {\r
    event.currentTarget.setPointerCapture?.(event.pointerId);\r
  }\r
}\r
\r
export interface MomentumScrollProps {\r
  readonly children: ReactNode;\r
  readonly label: string;\r
  readonly height?: number;\r
  /** How quickly the glide slows down per frame (0–1, lower stops sooner). */\r
  readonly friction?: number;\r
}\r
\r
/**\r
 * Scroll area that keeps gliding after a mouse drag and slows down gradually, the way\r
 * touch scrolling already does natively. Touch and wheel stay native; the glide is skipped\r
 * when reduced motion is requested.\r
 */\r
export function MomentumScroll({\r
  children,\r
  label,\r
  height = 240,\r
  friction = 0.95,\r
}: MomentumScrollProps) {\r
  const ref = useRef<HTMLDivElement>(null);\r
  const dragRef = useRef<{\r
    y: number;\r
    top: number;\r
    lastY: number;\r
    lastTime: number;\r
    velocity: number;\r
  } | null>(null);\r
  const frameRef = useRef(0);\r
\r
  useEffect(() => () => cancelAnimationFrame(frameRef.current), []);\r
\r
  function handleDown(event: PointerEvent<HTMLDivElement>) {\r
    if (event.pointerType !== "mouse") return;\r
    cancelAnimationFrame(frameRef.current);\r
    dragRef.current = {\r
      y: event.clientY,\r
      top: event.currentTarget.scrollTop,\r
      lastY: event.clientY,\r
      lastTime: performance.now(),\r
      velocity: 0,\r
    };\r
  }\r
\r
  function handleMove(event: PointerEvent<HTMLDivElement>) {\r
    const drag = dragRef.current;\r
    if (!drag) return;\r
    captureOnDrag(event, Math.abs(event.clientY - drag.y));\r
    const now = performance.now();\r
    drag.velocity = (drag.lastY - event.clientY) / Math.max(1, now - drag.lastTime);\r
    drag.lastY = event.clientY;\r
    drag.lastTime = now;\r
    event.currentTarget.scrollTop = drag.top - (event.clientY - drag.y);\r
  }\r
\r
  function handleUp() {\r
    const drag = dragRef.current;\r
    dragRef.current = null;\r
    const element = ref.current;\r
    if (!drag || !element || window.matchMedia?.("(prefers-reduced-motion: reduce)").matches)\r
      return;\r
    let velocity = drag.velocity * 16;\r
    const glide = () => {\r
      element.scrollTop += velocity;\r
      velocity *= friction;\r
      if (Math.abs(velocity) > 0.5) frameRef.current = requestAnimationFrame(glide);\r
    };\r
    frameRef.current = requestAnimationFrame(glide);\r
  }\r
\r
  return (\r
    <div\r
      ref={ref}\r
      role="region"\r
      aria-label={label}\r
      tabIndex={0}\r
      onPointerDown={handleDown}\r
      onPointerMove={handleMove}\r
      onPointerUp={handleUp}\r
      onPointerCancel={handleUp}\r
      className="cursor-grab overflow-y-auto overscroll-contain select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 active:cursor-grabbing"\r
      style={{ height }}\r
    >\r
      {children}\r
    </div>\r
  );\r
}\r
`;export{e as default};