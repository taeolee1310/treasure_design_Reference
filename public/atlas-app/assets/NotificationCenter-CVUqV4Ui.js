var e=`import { useEffect, useId, useRef, useState } from "react";\r
\r
export interface NotificationItem {\r
  readonly id: string;\r
  readonly title: string;\r
  readonly time: string;\r
  readonly read: boolean;\r
}\r
\r
export interface NotificationCenterProps {\r
  readonly notifications: readonly NotificationItem[];\r
  readonly onRead: (id: string) => void;\r
  readonly onReadAll: () => void;\r
  /** Panel heading and the bell's base name. */\r
  readonly title?: string;\r
  readonly readAllLabel?: string;\r
}\r
\r
/**\r
 * Bell button with an unread count that opens the list of recent notifications.\r
 *\r
 * The unread count is part of the button's name ("알림, 안 읽음 3개"), so it is not\r
 * conveyed by the red badge alone. The panel is a non-modal dialog: Escape or a click\r
 * outside closes it and focus returns to the bell.\r
 */\r
export function NotificationCenter({\r
  notifications,\r
  onRead,\r
  onReadAll,\r
  title = "알림",\r
  readAllLabel = "모두 읽음",\r
}: NotificationCenterProps) {\r
  const [open, setOpen] = useState(false);\r
  const rootRef = useRef<HTMLDivElement>(null);\r
  const buttonRef = useRef<HTMLButtonElement>(null);\r
  const panelRef = useRef<HTMLDivElement>(null);\r
  const panelId = useId();\r
  const titleId = useId();\r
  const unread = notifications.filter((item) => !item.read).length;\r
\r
  useEffect(() => {\r
    if (!open) return;\r
    panelRef.current?.focus();\r
    function handlePointerDown(event: PointerEvent) {\r
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);\r
    }\r
    function handleKeyDown(event: KeyboardEvent) {\r
      if (event.key !== "Escape") return;\r
      setOpen(false);\r
      buttonRef.current?.focus();\r
    }\r
    document.addEventListener("pointerdown", handlePointerDown);\r
    document.addEventListener("keydown", handleKeyDown);\r
    return () => {\r
      document.removeEventListener("pointerdown", handlePointerDown);\r
      document.removeEventListener("keydown", handleKeyDown);\r
    };\r
  }, [open]);\r
\r
  return (\r
    <div ref={rootRef} className="relative inline-block">\r
      <button\r
        ref={buttonRef}\r
        type="button"\r
        aria-label={unread > 0 ? \`\${title}, 안 읽음 \${unread}개\` : title}\r
        aria-expanded={open}\r
        aria-controls={panelId}\r
        onClick={() => setOpen((value) => !value)}\r
        className="relative grid size-10 place-items-center rounded-full border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"\r
      >\r
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-5">\r
          <path d="M10 2a5 5 0 0 0-5 5v2.6L3.7 12.2A1 1 0 0 0 4.6 14h10.8a1 1 0 0 0 .9-1.8L15 9.6V7a5 5 0 0 0-5-5Zm-2 13.5a2 2 0 0 0 4 0H8Z" />\r
        </svg>\r
        {unread > 0 ? (\r
          <span\r
            aria-hidden="true"\r
            className="absolute -top-1 -right-1 grid h-5 min-w-5 place-items-center rounded-full bg-rose-600 px-1 text-xs font-semibold text-white"\r
          >\r
            {unread}\r
          </span>\r
        ) : null}\r
      </button>\r
      <div\r
        ref={panelRef}\r
        id={panelId}\r
        role="dialog"\r
        aria-labelledby={titleId}\r
        tabIndex={-1}\r
        hidden={!open}\r
        className="absolute top-full right-0 z-20 mt-2 w-72 rounded-xl border border-slate-200 bg-white text-left shadow-lg focus:outline-none"\r
      >\r
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-2.5">\r
          <h2 id={titleId} className="text-sm font-semibold text-slate-900">\r
            {title}\r
          </h2>\r
          <button\r
            type="button"\r
            onClick={() => {\r
              onReadAll();\r
              // The button disables itself; keep focus inside the panel.\r
              panelRef.current?.focus();\r
            }}\r
            disabled={unread === 0}\r
            className="text-xs font-medium text-slate-600 underline-offset-2 hover:underline disabled:no-underline disabled:opacity-40"\r
          >\r
            {readAllLabel}\r
          </button>\r
        </div>\r
        <ul className="max-h-64 overflow-y-auto py-1">\r
          {notifications.map((item) => (\r
            <li key={item.id}>\r
              <button\r
                type="button"\r
                onClick={() => onRead(item.id)}\r
                className="flex w-full items-start gap-3 px-4 py-2.5 text-left hover:bg-slate-50"\r
              >\r
                <span\r
                  aria-hidden="true"\r
                  className={\`mt-1.5 size-2 shrink-0 rounded-full \${item.read ? "bg-transparent" : "bg-blue-600"}\`}\r
                />\r
                <span className="flex-1">\r
                  <span\r
                    className={\`block text-sm \${item.read ? "text-slate-500" : "font-medium text-slate-900"}\`}\r
                  >\r
                    {item.title}\r
                    {item.read ? null : <span className="sr-only"> (안 읽음)</span>}\r
                  </span>\r
                  <span className="block text-xs text-slate-400">{item.time}</span>\r
                </span>\r
              </button>\r
            </li>\r
          ))}\r
        </ul>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};