var e=`import { useEffect, useId, useRef, type ReactNode } from "react";\r
\r
interface BottomSheetProps {\r
  readonly open: boolean;\r
  readonly title: string;\r
  readonly onClose: () => void;\r
  readonly children: ReactNode;\r
  readonly closeLabel?: string;\r
}\r
\r
export function BottomSheet({\r
  open,\r
  title,\r
  onClose,\r
  children,\r
  closeLabel = "닫기",\r
}: BottomSheetProps) {\r
  const ref = useRef<HTMLDialogElement>(null);\r
  const titleId = useId();\r
\r
  useEffect(() => {\r
    const dialog = ref.current;\r
    if (open && dialog && !dialog.open) dialog.showModal();\r
    if (!open && dialog?.open) dialog.close();\r
  }, [open]);\r
\r
  return (\r
    <dialog\r
      ref={ref}\r
      aria-labelledby={titleId}\r
      onCancel={(event) => {\r
        event.preventDefault();\r
        onClose();\r
      }}\r
      onClick={(event) => {\r
        if (event.target === event.currentTarget) onClose();\r
      }}\r
      className="fixed inset-x-0 top-auto bottom-0 mx-auto mb-0 max-h-[80dvh] w-full max-w-md overflow-y-auto rounded-t-2xl border-0 bg-white p-0 text-slate-900 transition-transform duration-200 backdrop:bg-slate-900/50 motion-reduce:transition-none starting:translate-y-full"\r
    >\r
      <div className="p-5">\r
        <div className="mb-4 flex items-center justify-between gap-4">\r
          <h2 id={titleId} className="font-semibold">\r
            {title}\r
          </h2>\r
          <button\r
            type="button"\r
            className="rounded-md border border-slate-200 px-3 py-1 text-sm"\r
            onClick={onClose}\r
          >\r
            {closeLabel}\r
          </button>\r
        </div>\r
        {children}\r
      </div>\r
    </dialog>\r
  );\r
}\r
`;export{e as default};