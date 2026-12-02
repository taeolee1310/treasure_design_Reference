var e=`import { useEffect, useId, useRef, type ReactNode } from "react";\r
\r
export interface AlertDialogProps {\r
  readonly open: boolean;\r
  readonly title: string;\r
  readonly description: string;\r
  /** The response the situation asks for, e.g. "로그인 유지". Receives initial focus. */\r
  readonly actionLabel: string;\r
  readonly onAction: () => void;\r
  /** Optional second response, e.g. "로그아웃". Escape triggers it when provided. */\r
  readonly cancelLabel?: string;\r
  readonly onCancel?: () => void;\r
  /** Extra live content such as a countdown. */\r
  readonly children?: ReactNode;\r
}\r
\r
/**\r
 * Urgent message that interrupts the user and needs a response (role="alertdialog").\r
 *\r
 * Unlike a regular modal it is usually opened by the system, not by a click, and it\r
 * cannot be dismissed by clicking the backdrop. Escape runs the cancel response when\r
 * there is one; otherwise the user must pick the action.\r
 */\r
export function AlertDialog({\r
  open,\r
  title,\r
  description,\r
  actionLabel,\r
  onAction,\r
  cancelLabel,\r
  onCancel,\r
  children,\r
}: AlertDialogProps) {\r
  const dialogRef = useRef<HTMLDialogElement>(null);\r
  const actionRef = useRef<HTMLButtonElement>(null);\r
  const titleId = useId();\r
  const descriptionId = useId();\r
\r
  useEffect(() => {\r
    const dialog = dialogRef.current;\r
    if (!dialog) return;\r
    if (open && !dialog.open) {\r
      dialog.showModal();\r
      actionRef.current?.focus();\r
    }\r
    if (!open && dialog.open) dialog.close();\r
  }, [open]);\r
\r
  return (\r
    <dialog\r
      ref={dialogRef}\r
      role="alertdialog"\r
      aria-modal="true"\r
      aria-labelledby={titleId}\r
      aria-describedby={descriptionId}\r
      onCancel={(event) => {\r
        event.preventDefault();\r
        onCancel?.();\r
      }}\r
      className="m-auto w-[min(24rem,calc(100%-2rem))] rounded-2xl bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/60"\r
    >\r
      <div className="p-6">\r
        <div className="flex items-start gap-3">\r
          <span\r
            aria-hidden="true"\r
            className="grid size-9 shrink-0 place-items-center rounded-full bg-amber-100 text-base font-bold text-amber-700"\r
          >\r
            !\r
          </span>\r
          <div>\r
            <h2 id={titleId} className="text-lg font-semibold">\r
              {title}\r
            </h2>\r
            <p id={descriptionId} className="mt-1.5 text-sm leading-6 text-slate-600">\r
              {description}\r
            </p>\r
            {children ? <div className="mt-3">{children}</div> : null}\r
          </div>\r
        </div>\r
        <div className="mt-6 flex justify-end gap-2">\r
          {cancelLabel ? (\r
            <button\r
              type="button"\r
              onClick={onCancel}\r
              className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"\r
            >\r
              {cancelLabel}\r
            </button>\r
          ) : null}\r
          <button\r
            ref={actionRef}\r
            type="button"\r
            onClick={onAction}\r
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
          >\r
            {actionLabel}\r
          </button>\r
        </div>\r
      </div>\r
    </dialog>\r
  );\r
}\r
`;export{e as default};