var e=`import { useEffect, useId, useRef, useState, type ReactElement } from "react";\r
\r
const SHOW_DELAY_MS = 300;\r
\r
export interface TooltipTriggerProps {\r
  readonly "aria-describedby": string;\r
}\r
\r
export interface TooltipProps {\r
  /** Short, non-interactive text. Never put links or buttons in a tooltip. */\r
  readonly content: string;\r
  /** Render the trigger and spread the props so it is described by the tooltip. */\r
  readonly children: (triggerProps: TooltipTriggerProps) => ReactElement;\r
}\r
\r
/**\r
 * Tooltip that appears on hover (after a short delay) and immediately on keyboard focus.\r
 *\r
 * Meets WCAG 1.4.13: it is dismissible with Escape, hoverable, and persists\r
 * until the pointer or focus leaves.\r
 */\r
export function Tooltip({ content, children }: TooltipProps) {\r
  const [visible, setVisible] = useState(false);\r
  const timerRef = useRef<number | undefined>(undefined);\r
  const tooltipId = useId();\r
\r
  useEffect(() => () => window.clearTimeout(timerRef.current), []);\r
\r
  function show(delay: number) {\r
    window.clearTimeout(timerRef.current);\r
    timerRef.current = window.setTimeout(() => setVisible(true), delay);\r
  }\r
\r
  function hide() {\r
    window.clearTimeout(timerRef.current);\r
    setVisible(false);\r
  }\r
\r
  return (\r
    <span\r
      className="relative inline-flex"\r
      onPointerEnter={() => show(SHOW_DELAY_MS)}\r
      onPointerLeave={hide}\r
      onFocus={() => show(0)}\r
      onBlur={hide}\r
      onKeyDown={(event) => {\r
        if (event.key === "Escape") hide();\r
      }}\r
    >\r
      {children({ "aria-describedby": tooltipId })}\r
      <span\r
        id={tooltipId}\r
        role="tooltip"\r
        hidden={!visible}\r
        className="absolute bottom-full left-1/2 z-20 w-max max-w-56 -translate-x-1/2 pb-2"\r
      >\r
        <span className="block rounded-md bg-slate-900 px-2.5 py-1.5 text-xs leading-5 text-white shadow-md">\r
          {content}\r
        </span>\r
      </span>\r
    </span>\r
  );\r
}\r
`;export{e as default};