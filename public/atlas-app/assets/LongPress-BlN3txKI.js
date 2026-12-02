var e=`import { useRef, type PointerEvent, type ReactNode } from "react";\r
\r
export interface LongPressProps {\r
  readonly children: ReactNode;\r
  /** Called after holding still for \`delayMs\`, on right-click, or on Shift+F10 / the Menu key. */\r
  readonly onLongPress: () => void;\r
  readonly onPress?: () => void;\r
  readonly delayMs?: number;\r
  /** Accessible name; mention the hidden actions, e.g. "메시지, 길게 눌러 반응 달기". */\r
  readonly label: string;\r
}\r
\r
/**\r
 * Hold to open hidden actions (reactions, a context menu). The same actions open with a\r
 * right-click or the keyboard's context-menu keys, and the hold is cancelled if the finger\r
 * moves, so scrolling never triggers it.\r
 */\r
export function LongPress({\r
  children,\r
  onLongPress,\r
  onPress,\r
  delayMs = 500,\r
  label,\r
}: LongPressProps) {\r
  const timerRef = useRef(0);\r
  const firedRef = useRef(false);\r
  const startRef = useRef<{ x: number; y: number } | null>(null);\r
\r
  function cancel() {\r
    window.clearTimeout(timerRef.current);\r
    startRef.current = null;\r
  }\r
\r
  return (\r
    <button\r
      type="button"\r
      aria-label={label}\r
      aria-haspopup="menu"\r
      onPointerDown={(event: PointerEvent<HTMLButtonElement>) => {\r
        firedRef.current = false;\r
        startRef.current = { x: event.clientX, y: event.clientY };\r
        timerRef.current = window.setTimeout(() => {\r
          firedRef.current = true;\r
          onLongPress();\r
        }, delayMs);\r
      }}\r
      onPointerMove={(event) => {\r
        const start = startRef.current;\r
        if (start && Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8) cancel();\r
      }}\r
      onPointerUp={cancel}\r
      onPointerLeave={cancel}\r
      onPointerCancel={cancel}\r
      onClick={() => {\r
        if (!firedRef.current) onPress?.();\r
      }}\r
      onContextMenu={(event) => {\r
        event.preventDefault();\r
        cancel();\r
        onLongPress();\r
      }}\r
      onKeyDown={(event) => {\r
        if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {\r
          event.preventDefault();\r
          onLongPress();\r
        }\r
      }}\r
      className="touch-manipulation text-left select-none [-webkit-touch-callout:none]"\r
    >\r
      {children}\r
    </button>\r
  );\r
}\r
`;export{e as default};