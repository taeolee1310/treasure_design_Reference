var e=`import { useRef, useState, type PointerEvent, type ReactNode } from "react";\r
\r
export interface SwipeToDismissProps {\r
  readonly title: string;\r
  readonly children: ReactNode;\r
  readonly onDismiss: () => void;\r
  readonly closeLabel?: string;\r
  /** Drag distance (px) that closes the sheet. */\r
  readonly threshold?: number;\r
}\r
\r
/**\r
 * Bottom sheet that closes when its handle is dragged down far enough; otherwise it\r
 * springs back. A close button and Escape do the same, so the gesture is optional.\r
 */\r
export function SwipeToDismiss({\r
  title,\r
  children,\r
  onDismiss,\r
  closeLabel = "닫기",\r
  threshold = 80,\r
}: SwipeToDismissProps) {\r
  const [drag, setDrag] = useState(0);\r
  const [dragging, setDragging] = useState(false);\r
  const startRef = useRef<number | null>(null);\r
\r
  function handleDown(event: PointerEvent<HTMLDivElement>) {\r
    event.currentTarget.setPointerCapture?.(event.pointerId);\r
    startRef.current = event.clientY;\r
    setDragging(true);\r
  }\r
\r
  function handleUp() {\r
    startRef.current = null;\r
    setDragging(false);\r
    if (drag > threshold) onDismiss();\r
    else setDrag(0);\r
  }\r
\r
  return (\r
    <section\r
      role="dialog"\r
      aria-label={title}\r
      onKeyDown={(event) => {\r
        if (event.key === "Escape") onDismiss();\r
      }}\r
      className={\`rounded-t-2xl bg-white shadow-xl \${dragging ? "" : "transition-transform duration-200 motion-reduce:transition-none"}\`}\r
      style={{ transform: \`translateY(\${drag}px)\` }}\r
    >\r
      <div\r
        onPointerDown={handleDown}\r
        onPointerMove={(event) => {\r
          if (startRef.current !== null) setDrag(Math.max(0, event.clientY - startRef.current));\r
        }}\r
        onPointerUp={handleUp}\r
        onPointerCancel={handleUp}\r
        className="flex cursor-grab touch-none justify-center pt-2 pb-1"\r
      >\r
        <span aria-hidden="true" className="h-1 w-10 rounded-full bg-slate-300" />\r
      </div>\r
      <div className="flex items-center justify-between px-4 pb-2">\r
        <h3 className="text-sm font-semibold text-slate-900">{title}</h3>\r
        <button\r
          type="button"\r
          onClick={onDismiss}\r
          className="rounded-md px-2 py-1 text-xs text-slate-600 hover:bg-slate-100"\r
        >\r
          {closeLabel}\r
        </button>\r
      </div>\r
      <div className="px-4 pb-4 text-sm text-slate-700">{children}</div>\r
    </section>\r
  );\r
}\r
`;export{e as default};