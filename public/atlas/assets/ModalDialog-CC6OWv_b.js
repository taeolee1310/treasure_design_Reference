var e=`import { useEffect, useId, useRef, type ReactNode } from "react";\r
\r
export interface ModalDialogProps {\r
  /** Whether the dialog is shown. The parent owns this state. */\r
  readonly open: boolean;\r
  /** Called when the user asks to close the dialog (Escape, backdrop click, or an action). */\r
  readonly onClose: () => void;\r
  readonly title: string;\r
  readonly description?: string;\r
  /** Body content and actions. Put the safest action first and give it \`autoFocus\`. */\r
  readonly children?: ReactNode;\r
  /** Close when the backdrop is clicked. Disable for flows that must not be dismissed by accident. */\r
  readonly dismissOnBackdrop?: boolean;\r
}\r
\r
/**\r
 * Modal dialog built on the native \`<dialog>\` element.\r
 *\r
 * \`showModal()\` gives focus trapping, the top layer, an inert background and\r
 * focus restoration for free, so the component only syncs the \`open\` prop.\r
 */\r
export function ModalDialog({\r
  open,\r
  onClose,\r
  title,\r
  description,\r
  children,\r
  dismissOnBackdrop = true,\r
}: ModalDialogProps) {\r
  const dialogRef = useRef<HTMLDialogElement>(null);\r
  const titleId = useId();\r
  const descriptionId = useId();\r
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
      aria-describedby={description ? descriptionId : undefined}\r
      onCancel={(event) => {\r
        // Keep the parent as the single source of truth for Escape.\r
        event.preventDefault();\r
        onClose();\r
      }}\r
      onClose={() => {\r
        if (open) onClose();\r
      }}\r
      onClick={(event) => {\r
        if (dismissOnBackdrop && event.target === event.currentTarget) onClose();\r
      }}\r
      className="m-auto w-[min(26rem,calc(100%-2rem))] rounded-2xl bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/50 backdrop:backdrop-blur-[2px]"\r
    >\r
      <div className="p-6">\r
        <h2 id={titleId} className="text-lg font-semibold">\r
          {title}\r
        </h2>\r
        {description ? (\r
          <p id={descriptionId} className="mt-2 text-sm leading-6 text-slate-600">\r
            {description}\r
          </p>\r
        ) : null}\r
        {children ? <div className="mt-6">{children}</div> : null}\r
      </div>\r
    </dialog>\r
  );\r
}\r
`;export{e as default};