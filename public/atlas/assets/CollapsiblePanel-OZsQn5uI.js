var e=`import { useId, type ReactNode } from "react";\r
\r
export interface CollapsiblePanelProps {\r
  readonly title: string;\r
  readonly open: boolean;\r
  readonly onOpenChange: (open: boolean) => void;\r
  readonly children: ReactNode;\r
  readonly collapseLabel?: string;\r
  readonly expandLabel?: string;\r
  /** Width when open, in px. */\r
  readonly width?: number;\r
}\r
\r
/**\r
 * Side area (properties, filters, comments) that folds into a narrow rail to give the\r
 * main content more room. The rail keeps a button with aria-expanded, so the panel can\r
 * always be brought back; folded content is hidden from keyboard and screen readers.\r
 */\r
export function CollapsiblePanel({\r
  title,\r
  open,\r
  onOpenChange,\r
  children,\r
  collapseLabel = "패널 접기",\r
  expandLabel = "패널 펼치기",\r
  width = 176,\r
}: CollapsiblePanelProps) {\r
  const id = useId();\r
  return (\r
    <aside\r
      aria-label={title}\r
      className="flex shrink-0 flex-col border-l border-slate-200 bg-white transition-[width] duration-200 motion-reduce:transition-none"\r
      style={{ width: open ? width : 40 }}\r
    >\r
      <div className="flex h-10 items-center justify-between gap-2 border-b border-slate-100 px-2">\r
        {open ? (\r
          <h3 className="truncate pl-1 text-xs font-semibold text-slate-900">{title}</h3>\r
        ) : null}\r
        <button\r
          type="button"\r
          aria-expanded={open}\r
          aria-controls={id}\r
          aria-label={open ? collapseLabel : expandLabel}\r
          onClick={() => onOpenChange(!open)}\r
          className="grid size-7 shrink-0 place-items-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          <span aria-hidden="true">{open ? "»" : "«"}</span>\r
        </button>\r
      </div>\r
      <div id={id} hidden={!open} className="min-w-0 flex-1 overflow-y-auto p-3 text-sm">\r
        {children}\r
      </div>\r
    </aside>\r
  );\r
}\r
`;export{e as default};