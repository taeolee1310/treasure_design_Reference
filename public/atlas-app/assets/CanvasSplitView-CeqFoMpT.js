var e=`import type { ReactNode } from "react";\r
\r
export interface CanvasSplitViewProps {\r
  /** Conversation pane shown on the left side. */\r
  readonly chat: ReactNode;\r
  /** Document or artifact title shown in the right canvas header. */\r
  readonly title: string;\r
  /** Current version tag, e.g. "v1" or "v2". */\r
  readonly version: string;\r
  readonly content: string;\r
  readonly onChange: (next: string) => void;\r
  readonly canvasLabel?: string;\r
}\r
\r
/**\r
 * Side-by-side layout pairing an AI conversation on the left with a live editable document\r
 * or artifact canvas on the right so users can iterate without losing chat context.\r
 */\r
export function CanvasSplitView({\r
  chat,\r
  title,\r
  version,\r
  content,\r
  onChange,\r
  canvasLabel = "캔버스 문서",\r
}: CanvasSplitViewProps) {\r
  return (\r
    <div className="grid w-full max-w-md grid-cols-1 overflow-hidden rounded-2xl border border-slate-200 bg-white sm:grid-cols-2">\r
      <div className="flex flex-col justify-between border-b border-slate-200 bg-slate-50/60 p-3 sm:border-r sm:border-b-0">\r
        {chat}\r
      </div>\r
      <section aria-label={canvasLabel} className="flex flex-col p-3">\r
        <header className="mb-2 flex items-center justify-between gap-2">\r
          <h3 className="text-xs font-semibold text-slate-900">{title}</h3>\r
          <span className="rounded bg-blue-50 px-1.5 py-0.5 text-[11px] font-medium text-blue-700">\r
            {version}\r
          </span>\r
        </header>\r
        <textarea\r
          aria-label={title}\r
          value={content}\r
          onChange={(event) => onChange(event.target.value)}\r
          rows={4}\r
          className="w-full flex-1 resize-none rounded-lg border border-slate-200 p-2 text-xs leading-relaxed text-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        />\r
      </section>\r
    </div>\r
  );\r
}\r
`;export{e as default};