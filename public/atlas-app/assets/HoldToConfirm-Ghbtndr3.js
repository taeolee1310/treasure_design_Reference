var e=`import { useEffect, useId, useRef, useState } from "react";\r
\r
export interface HoldToConfirmProps {\r
  readonly label: string;\r
  readonly onConfirm: () => void;\r
  /** How long to hold, in ms. */\r
  readonly holdMs?: number;\r
  /** Explains the gesture; linked to the button. */\r
  readonly hint: string;\r
}\r
\r
/**\r
 * Button that only fires after being held down (pointer, Space or Enter) for a moment,\r
 * to stop destructive actions happening by accident. A fill shows the progress; letting\r
 * go early cancels. The hint explains the gesture, since it is not obvious.\r
 */\r
export function HoldToConfirm({ label, onConfirm, holdMs = 1500, hint }: HoldToConfirmProps) {\r
  const [holding, setHolding] = useState(false);\r
  const timerRef = useRef(0);\r
  const hintId = useId();\r
\r
  useEffect(() => () => window.clearTimeout(timerRef.current), []);\r
\r
  function start() {\r
    if (holding) return;\r
    setHolding(true);\r
    timerRef.current = window.setTimeout(() => {\r
      setHolding(false);\r
      onConfirm();\r
    }, holdMs);\r
  }\r
\r
  function cancel() {\r
    window.clearTimeout(timerRef.current);\r
    setHolding(false);\r
  }\r
\r
  return (\r
    <div>\r
      <button\r
        type="button"\r
        aria-describedby={hintId}\r
        onPointerDown={start}\r
        onPointerUp={cancel}\r
        onPointerLeave={cancel}\r
        onPointerCancel={cancel}\r
        onKeyDown={(event) => {\r
          if ((event.key === " " || event.key === "Enter") && !event.repeat) {\r
            event.preventDefault();\r
            start();\r
          }\r
        }}\r
        onKeyUp={(event) => {\r
          if (event.key === " " || event.key === "Enter") cancel();\r
        }}\r
        onContextMenu={(event) => event.preventDefault()}\r
        className="relative h-11 w-full touch-none overflow-hidden rounded-lg border border-rose-300 bg-white px-4 text-sm font-semibold text-rose-700 select-none focus-visible:ring-2 focus-visible:ring-rose-500 focus-visible:ring-offset-2 focus-visible:outline-none"\r
      >\r
        <span\r
          aria-hidden="true"\r
          className="absolute inset-0 origin-left bg-rose-100 motion-reduce:transition-none"\r
          style={{\r
            transform: holding ? "scaleX(1)" : "scaleX(0)",\r
            transition: holding ? \`transform \${holdMs}ms linear\` : "transform 150ms ease-out",\r
          }}\r
        />\r
        <span className="relative">{label}</span>\r
      </button>\r
      <p id={hintId} className="mt-1.5 text-xs text-slate-500">\r
        {hint}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};