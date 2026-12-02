var e=`import { useEffect, useId, useRef, type ReactNode } from "react";\r
\r
const sideClasses = {\r
  right: "mr-0 ml-auto rounded-l-2xl",\r
  left: "mr-auto ml-0 rounded-r-2xl",\r
} as const;\r
\r
export interface DrawerProps {\r
  readonly open: boolean;\r
  readonly onClose: () => void;\r
  readonly title: string;\r
  readonly side?: keyof typeof sideClasses;\r
  readonly children: ReactNode;\r
  /** Sticky footer, usually the primary and secondary actions. */\r
  readonly footer?: ReactNode;\r
}\r
\r
/**\r
 * Side panel built on the native modal \`<dialog>\`.\r
 *\r
 * Use it for tasks that need more room than a modal (filters, forms, details)\r
 * while keeping the page underneath in place.\r
 */\r
export function Drawer({ open, onClose, title, side = "right", children, footer }: DrawerProps) {\r
  const dialogRef = useRef<HTMLDialogElement>(null);\r
  const titleId = useId();\r
\r
  useEffect(() => {\r
    const dialog = dialogRef.current;\r
    if (!dialog) return;\r
    if (open && !dialog.open) dialog.showModal();\r
    if (!open && dialog.open) dialog.close();\r
  }, [open]);\r
\r
  return (\r
    <dialog\r
      ref={dialogRef}\r
      aria-labelledby={titleId}\r
      onCancel={(event) => {\r
        event.preventDefault();\r
        onClose();\r
      }}\r
      onClose={() => {\r
        if (open) onClose();\r
      }}\r
      onClick={(event) => {\r
        if (event.target === event.currentTarget) onClose();\r
      }}\r
      className={\`my-0 h-dvh max-h-dvh w-[min(24rem,100%)] max-w-full bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/40 \${sideClasses[side]}\`}\r
    >\r
      <div className="flex h-full flex-col">\r
        <header className="flex items-center justify-between border-b border-slate-200 px-5 py-4">\r
          <h2 id={titleId} className="text-base font-semibold">\r
            {title}\r
          </h2>\r
          <button\r
            type="button"\r
            onClick={onClose}\r
            aria-label="Close"\r
            className="grid size-9 place-items-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-900"\r
          >\r
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-5">\r
              <path d="M5.3 5.3a1 1 0 0 1 1.4 0L10 8.6l3.3-3.3a1 1 0 1 1 1.4 1.4L11.4 10l3.3 3.3a1 1 0 0 1-1.4 1.4L10 11.4l-3.3 3.3a1 1 0 0 1-1.4-1.4L8.6 10 5.3 6.7a1 1 0 0 1 0-1.4Z" />\r
            </svg>\r
          </button>\r
        </header>\r
        <div className="flex-1 overflow-y-auto px-5 py-4">{children}</div>\r
        {footer ? <footer className="border-t border-slate-200 px-5 py-4">{footer}</footer> : null}\r
      </div>\r
    </dialog>\r
  );\r
}\r
`;export{e as default};