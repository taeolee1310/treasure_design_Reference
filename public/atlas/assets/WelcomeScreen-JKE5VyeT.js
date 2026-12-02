var e=`import { useEffect, useId, useRef, type ReactNode } from "react";\r
\r
export interface WelcomeScreenProps {\r
  readonly open: boolean;\r
  readonly title: string;\r
  readonly body: string;\r
  readonly art?: ReactNode;\r
  readonly startLabel: string;\r
  readonly exploreLabel?: string;\r
  readonly onStart: () => void;\r
  readonly onExplore: () => void;\r
}\r
\r
/**\r
 * First-visit greeting in a modal dialog: one sentence on what the service does, a start\r
 * button and a quieter way to look around first. It uses the native <dialog>, so focus\r
 * stays inside and Escape counts as looking around.\r
 */\r
export function WelcomeScreen({\r
  open,\r
  title,\r
  body,\r
  art,\r
  startLabel,\r
  exploreLabel = "먼저 둘러볼게요",\r
  onStart,\r
  onExplore,\r
}: WelcomeScreenProps) {\r
  const id = useId();\r
  const ref = useRef<HTMLDialogElement>(null);\r
\r
  useEffect(() => {\r
    const dialog = ref.current;\r
    if (!dialog) return;\r
    if (open && !dialog.open) dialog.showModal();\r
    if (!open && dialog.open) dialog.close();\r
  }, [open]);\r
\r
  return (\r
    <dialog\r
      ref={ref}\r
      aria-labelledby={id}\r
      onCancel={(event) => {\r
        event.preventDefault();\r
        onExplore();\r
      }}\r
      className="m-auto w-72 rounded-2xl p-6 text-center shadow-2xl backdrop:bg-slate-900/50"\r
    >\r
      {art ? (\r
        <div aria-hidden="true" className="mb-4">\r
          {art}\r
        </div>\r
      ) : null}\r
      <h2 id={id} className="text-lg font-bold text-slate-900">\r
        {title}\r
      </h2>\r
      <p className="mt-1 text-sm text-slate-600">{body}</p>\r
      <div className="mt-5 grid gap-2">\r
        <button\r
          type="button"\r
          autoFocus\r
          onClick={onStart}\r
          className="rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
        >\r
          {startLabel}\r
        </button>\r
        <button\r
          type="button"\r
          onClick={onExplore}\r
          className="rounded-lg py-2 text-sm text-slate-600 hover:bg-slate-100"\r
        >\r
          {exploreLabel}\r
        </button>\r
      </div>\r
    </dialog>\r
  );\r
}\r
`;export{e as default};