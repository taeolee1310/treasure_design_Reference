var e=`import type { ReactNode } from "react";\r
\r
export interface SplitViewProps {\r
  readonly list: ReactNode;\r
  readonly detail: ReactNode;\r
  /** On narrow containers only one pane shows; this picks which. */\r
  readonly showDetail: boolean;\r
  readonly onBack: () => void;\r
  readonly backLabel?: string;\r
}\r
\r
/**\r
 * List and detail side by side when there is room, one at a time when there is not.\r
 * It reacts to its own width (container query), not the window, so it also works inside\r
 * panels. On the narrow layout the detail gets a back button to the list.\r
 */\r
export function SplitView({\r
  list,\r
  detail,\r
  showDetail,\r
  onBack,\r
  backLabel = "목록",\r
}: SplitViewProps) {\r
  return (\r
    <div className="@container h-full">\r
      <div className="grid h-full @sm:grid-cols-[9rem_1fr]">\r
        <div\r
          className={\`min-h-0 overflow-y-auto border-slate-200 @sm:block @sm:border-r \${showDetail ? "hidden" : "block"}\`}\r
        >\r
          {list}\r
        </div>\r
        <div className={\`min-h-0 overflow-y-auto @sm:block \${showDetail ? "block" : "hidden"}\`}>\r
          <button\r
            type="button"\r
            onClick={onBack}\r
            className="m-2 rounded-md px-2 py-1 text-sm text-slate-600 hover:bg-slate-100 @sm:hidden"\r
          >\r
            <span aria-hidden="true">← </span>\r
            {backLabel}\r
          </button>\r
          {detail}\r
        </div>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};