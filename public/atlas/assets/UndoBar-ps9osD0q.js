var e=`import { useEffect, useRef, useState } from "react";\r
\r
export interface UndoBarProps {\r
  /** What just happened, e.g. "메일 1개를 삭제했어요". */\r
  readonly message: string;\r
  readonly onUndo: () => void;\r
  /** Called when the time runs out: commit the action for real here. */\r
  readonly onExpire: () => void;\r
  readonly undoLabel?: string;\r
  readonly durationMs?: number;\r
}\r
\r
/**\r
 * Snackbar that gives a short window to take an action back.\r
 *\r
 * Do the action optimistically in the UI, render this bar, and only commit it in\r
 * \`onExpire\`. The bar shows the remaining time and pauses while hovered or focused,\r
 * so nobody loses the chance to undo while reaching for the button (WCAG 2.2.1).\r
 * Re-mount it (change its \`key\`) for each new action.\r
 */\r
export function UndoBar({\r
  message,\r
  onUndo,\r
  onExpire,\r
  undoLabel = "되돌리기",\r
  durationMs = 5000,\r
}: UndoBarProps) {\r
  const [paused, setPaused] = useState(false);\r
  // Time left before the action is committed; survives pauses and parent re-renders.\r
  const remainingRef = useRef(durationMs);\r
\r
  useEffect(() => {\r
    if (paused) return;\r
    const startedAt = Date.now();\r
    const timer = window.setTimeout(onExpire, remainingRef.current);\r
    return () => {\r
      window.clearTimeout(timer);\r
      remainingRef.current = Math.max(0, remainingRef.current - (Date.now() - startedAt));\r
    };\r
  }, [paused, onExpire]);\r
\r
  return (\r
    <div\r
      role="status"\r
      onPointerEnter={() => setPaused(true)}\r
      onPointerLeave={() => setPaused(false)}\r
      onFocus={() => setPaused(true)}\r
      onBlur={() => setPaused(false)}\r
      className="relative flex w-full max-w-sm items-center gap-3 overflow-hidden rounded-xl bg-slate-900 px-4 py-3 text-sm text-white shadow-lg"\r
    >\r
      <p className="flex-1">{message}</p>\r
      <button\r
        type="button"\r
        onClick={onUndo}\r
        className="shrink-0 rounded-md px-2 py-1 font-semibold text-amber-300 hover:bg-white/10"\r
      >\r
        {undoLabel}\r
      </button>\r
      <span\r
        aria-hidden="true"\r
        className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-amber-300 motion-reduce:hidden"\r
        style={{\r
          animation: \`undo-bar-shrink \${durationMs}ms linear forwards\`,\r
          animationPlayState: paused ? "paused" : "running",\r
        }}\r
      />\r
      <style>\r
        {"@keyframes undo-bar-shrink { from { transform: scaleX(1) } to { transform: scaleX(0) } }"}\r
      </style>\r
    </div>\r
  );\r
}\r
`;export{e as default};