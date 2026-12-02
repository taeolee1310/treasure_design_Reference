var e=`import type { ReactNode } from "react";\r
\r
export interface AllCaughtUpProps {\r
  readonly title?: string;\r
  readonly description?: string;\r
  /** Optional way to look back, e.g. "지난 알림 보기". */\r
  readonly action?: ReactNode;\r
}\r
\r
/**\r
 * Positive empty state for a queue that has been worked through (inbox, to-dos,\r
 * notifications). It confirms the work is done rather than suggesting something is\r
 * missing, and says when new items will show up.\r
 */\r
export function AllCaughtUp({\r
  title = "모두 확인했어요",\r
  description = "새 알림이 오면 여기에 보여 드릴게요.",\r
  action,\r
}: AllCaughtUpProps) {\r
  return (\r
    <div role="status" className="rounded-xl bg-emerald-50 p-5 text-center">\r
      <span\r
        aria-hidden="true"\r
        className="mx-auto grid size-10 place-items-center rounded-full bg-white text-lg font-bold text-emerald-600"\r
      >\r
        ✓\r
      </span>\r
      <p className="mt-3 text-sm font-semibold text-emerald-950">{title}</p>\r
      <p className="mt-1 text-xs text-emerald-800">{description}</p>\r
      {action ? <div className="mt-3 text-xs">{action}</div> : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};