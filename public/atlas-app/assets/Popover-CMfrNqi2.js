var e=`import { useEffect, useId, useRef, useState, type ReactNode } from "react";\r
\r
const alignClasses = {\r
  start: "left-0",\r
  end: "right-0",\r
} as const;\r
\r
export interface PopoverProps {\r
  /** Content of the trigger button. */\r
  readonly trigger: ReactNode;\r
  /** Accessible name of the panel. */\r
  readonly title: string;\r
  readonly children: ReactNode;\r
  readonly align?: keyof typeof alignClasses;\r
}\r
\r
/**\r
 * Non-modal popover anchored to a trigger button.\r
 *\r
 * Closes on Escape (returning focus to the trigger) and on pointer down outside.\r
 * The rest of the page stays interactive.\r
 */\r
export function Popover({ trigger, title, children, align = "start" }: PopoverProps) {\r
  const [open, setOpen] = useState(false);\r
  const rootRef = useRef<HTMLDivElement>(null);\r
  const panelRef = useRef<HTMLDivElement>(null);\r
  const triggerRef = useRef<HTMLButtonElement>(null);\r
  const panelId = useId();\r
  const titleId = useId();\r
\r
  useEffect(() => {\r
    if (!open) return;\r
    panelRef.current?.focus();\r
\r
    function handlePointerDown(event: PointerEvent) {\r
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {\r
        setOpen(false);\r
      }\r
    }\r
    document.addEventListener("pointerdown", handlePointerDown);\r
    return () => document.removeEventListener("pointerdown", handlePointerDown);\r
  }, [open]);\r
\r
  function close() {\r
    setOpen(false);\r
    triggerRef.current?.focus();\r
  }\r
\r
  return (\r
    <div\r
      ref={rootRef}\r
      className="relative inline-block"\r
      onKeyDown={(event) => {\r
        if (event.key === "Escape" && open) {\r
          event.stopPropagation();\r
          close();\r
        }\r
      }}\r
    >\r
      <button\r
        ref={triggerRef}\r
        type="button"\r
        aria-expanded={open}\r
        aria-controls={panelId}\r
        onClick={() => setOpen((current) => !current)}\r
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 shadow-xs hover:bg-slate-50"\r
      >\r
        {trigger}\r
      </button>\r
      <div\r
        ref={panelRef}\r
        id={panelId}\r
        role="dialog"\r
        aria-labelledby={titleId}\r
        tabIndex={-1}\r
        hidden={!open}\r
        className={\`absolute top-full z-20 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-4 text-left shadow-lg focus:outline-none \${alignClasses[align]}\`}\r
      >\r
        <p id={titleId} className="text-sm font-semibold text-slate-900">\r
          {title}\r
        </p>\r
        <div className="mt-2 text-sm leading-6 text-slate-600">{children}</div>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};