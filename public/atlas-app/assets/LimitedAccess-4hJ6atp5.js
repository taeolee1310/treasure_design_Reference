var e=`import type { ReactNode } from "react";\r
\r
export interface LimitedAccessProps {\r
  /** e.g. "사진 3장만 볼 수 있어요". */\r
  readonly summary: string;\r
  readonly manageLabel?: string;\r
  readonly onManage: () => void;\r
  readonly children: ReactNode;\r
}\r
\r
/**\r
 * Library view when people allowed only some items (selected photos). It works with\r
 * what it got, says so in one line, and offers to change the selection right where it\r
 * is needed instead of asking for everything up front.\r
 */\r
export function LimitedAccess({\r
  summary,\r
  manageLabel = "선택 변경",\r
  onManage,\r
  children,\r
}: LimitedAccessProps) {\r
  return (\r
    <section className="grid gap-2">\r
      <div\r
        role="status"\r
        className="flex items-center justify-between gap-2 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700"\r
      >\r
        <span>{summary}</span>\r
        <button type="button" onClick={onManage} className="shrink-0 font-semibold text-blue-700">\r
          {manageLabel}\r
        </button>\r
      </div>\r
      {children}\r
    </section>\r
  );\r
}\r
`;export{e as default};