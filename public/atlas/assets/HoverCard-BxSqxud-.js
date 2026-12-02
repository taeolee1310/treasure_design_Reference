var e=`import { useEffect, useRef, useState, type ReactNode } from "react";\r
\r
export interface HoverCardProps {\r
  /** A focusable trigger, usually a link to the full page (e.g. a profile). */\r
  readonly children: ReactNode;\r
  /** Preview shown while hovering or focusing the trigger. Keep it non-interactive. */\r
  readonly content: ReactNode;\r
  /** Wait before opening, so passing the pointer over a link does not flash the card. */\r
  readonly openDelay?: number;\r
  /** Grace period that lets the pointer travel from the trigger into the card. */\r
  readonly closeDelay?: number;\r
}\r
\r
/**\r
 * Rich preview of a link, shown on hover (after a delay) and on keyboard focus.\r
 *\r
 * The card only repeats what the link leads to, so it is hidden from assistive\r
 * technology and contains nothing focusable; the link itself stays the way to the\r
 * full information. Escape hides the card.\r
 */\r
export function HoverCard({\r
  children,\r
  content,\r
  openDelay = 500,\r
  closeDelay = 250,\r
}: HoverCardProps) {\r
  const [open, setOpen] = useState(false);\r
  const timerRef = useRef<number | undefined>(undefined);\r
\r
  useEffect(() => () => window.clearTimeout(timerRef.current), []);\r
\r
  function schedule(next: boolean, delay: number) {\r
    window.clearTimeout(timerRef.current);\r
    timerRef.current = window.setTimeout(() => setOpen(next), delay);\r
  }\r
\r
  return (\r
    <span\r
      className="relative inline-block"\r
      onPointerEnter={() => schedule(true, openDelay)}\r
      onPointerLeave={() => schedule(false, closeDelay)}\r
      onFocus={() => schedule(true, 0)}\r
      onBlur={() => schedule(false, 0)}\r
      onKeyDown={(event) => {\r
        if (event.key === "Escape") schedule(false, 0);\r
      }}\r
    >\r
      {children}\r
      {open ? (\r
        <span\r
          aria-hidden="true"\r
          className="absolute top-full left-0 z-20 mt-2 block w-64 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-lg"\r
        >\r
          {content}\r
        </span>\r
      ) : null}\r
    </span>\r
  );\r
}\r
`;export{e as default};