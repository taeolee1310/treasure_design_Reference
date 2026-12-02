var e=`import { useRef, useState, type PointerEvent, type ReactNode } from "react";\r
\r
const ACTION_WIDTH = 72;\r
\r
/** Capture only once the pointer really drags, so plain clicks still reach buttons inside. */\r
function captureOnDrag(event: PointerEvent<HTMLElement>, distance: number) {\r
  if (distance > 4 && !event.currentTarget.hasPointerCapture?.(event.pointerId)) {\r
    event.currentTarget.setPointerCapture?.(event.pointerId);\r
  }\r
}\r
\r
export interface SwipeToDeleteProps {\r
  readonly children: ReactNode;\r
  readonly onDelete: () => void;\r
  /** Name of the delete button, e.g. "회의록 삭제". */\r
  readonly deleteLabel: string;\r
  readonly actionText?: string;\r
}\r
\r
/**\r
 * Row that slides left to reveal a delete button; a long swipe deletes straight away.\r
 * The delete button is a real button in the tab order and shows when the row has focus,\r
 * so the action never depends on the gesture.\r
 */\r
export function SwipeToDelete({\r
  children,\r
  onDelete,\r
  deleteLabel,\r
  actionText = "삭제",\r
}: SwipeToDeleteProps) {\r
  const [offset, setOffset] = useState(0);\r
  const [dragging, setDragging] = useState(false);\r
  const startRef = useRef<{ x: number; offset: number } | null>(null);\r
  const widthRef = useRef(0);\r
\r
  function handleDown(event: PointerEvent<HTMLDivElement>) {\r
    startRef.current = { x: event.clientX, offset };\r
    widthRef.current = event.currentTarget.offsetWidth;\r
    setDragging(true);\r
  }\r
\r
  function handleMove(event: PointerEvent<HTMLDivElement>) {\r
    const start = startRef.current;\r
    if (!start) return;\r
    captureOnDrag(event, Math.abs(event.clientX - start.x));\r
    setOffset(Math.min(0, start.offset + event.clientX - start.x));\r
  }\r
\r
  function handleUp() {\r
    startRef.current = null;\r
    setDragging(false);\r
    const width = widthRef.current || 1;\r
    if (-offset > width * 0.6) onDelete();\r
    else setOffset(-offset > ACTION_WIDTH / 2 ? -ACTION_WIDTH : 0);\r
  }\r
\r
  return (\r
    <div className="group relative overflow-hidden bg-rose-600">\r
      <button\r
        type="button"\r
        aria-label={deleteLabel}\r
        onClick={onDelete}\r
        onFocus={() => setOffset(-ACTION_WIDTH)}\r
        onBlur={() => setOffset(0)}\r
        className="absolute inset-y-0 right-0 text-sm font-semibold text-white focus-visible:outline-none"\r
        style={{ width: ACTION_WIDTH }}\r
      >\r
        {actionText}\r
      </button>\r
      <div\r
        onPointerDown={handleDown}\r
        onPointerMove={handleMove}\r
        onPointerUp={handleUp}\r
        onPointerCancel={handleUp}\r
        className={\`relative touch-pan-y bg-white select-none \${dragging ? "" : "transition-transform duration-200 motion-reduce:transition-none"}\`}\r
        style={{ transform: \`translateX(\${offset}px)\` }}\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};