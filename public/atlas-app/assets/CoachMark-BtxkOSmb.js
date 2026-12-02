var e=`import { useEffect, useId, useRef, type ReactNode } from "react";\r
\r
export interface CoachMarkProps {\r
  readonly open: boolean;\r
  readonly message: string;\r
  readonly onClose: () => void;\r
  /** The control the tip points at. */\r
  readonly children: ReactNode;\r
  readonly closeLabel?: string;\r
  readonly align?: "start" | "end";\r
}\r
\r
/**\r
 * One-time tip that dims everything except one control and points at it with a short\r
 * message. The control stays usable; 확인 or Escape closes the tip, and focus goes to\r
 * 확인 when it opens. Put it inside an overflow-hidden screen so the dim stays there.\r
 */\r
export function CoachMark({\r
  open,\r
  message,\r
  onClose,\r
  children,\r
  closeLabel = "확인",\r
  align = "end",\r
}: CoachMarkProps) {\r
  const id = useId();\r
  const closeRef = useRef<HTMLButtonElement>(null);\r
\r
  useEffect(() => {\r
    if (open) closeRef.current?.focus();\r
  }, [open]);\r
\r
  return (\r
    <span className="relative inline-flex">\r
      {children}\r
      {open ? (\r
        <>\r
          <span\r
            aria-hidden="true"\r
            className="pointer-events-none absolute -inset-1 rounded-xl ring-2 ring-white shadow-[0_0_0_9999px_rgba(15,23,42,0.55)]"\r
          />\r
          <span\r
            role="dialog"\r
            aria-labelledby={id}\r
            onKeyDown={(event) => {\r
              if (event.key === "Escape") onClose();\r
            }}\r
            className={\`absolute top-full z-10 mt-3 w-52 rounded-xl bg-white p-3 text-left shadow-xl \${align === "end" ? "right-0" : "left-0"}\`}\r
          >\r
            <span\r
              aria-hidden="true"\r
              className={\`absolute -top-1.5 size-3 rotate-45 bg-white \${align === "end" ? "right-4" : "left-4"}\`}\r
            />\r
            <span id={id} className="relative block text-sm text-slate-800">\r
              {message}\r
            </span>\r
            <button\r
              ref={closeRef}\r
              type="button"\r
              onClick={onClose}\r
              className="relative mt-2 rounded-md bg-slate-900 px-3 py-1 text-xs font-semibold text-white"\r
            >\r
              {closeLabel}\r
            </button>\r
          </span>\r
        </>\r
      ) : null}\r
    </span>\r
  );\r
}\r
`;export{e as default};