var e=`import type { ReactNode } from "react";\r
\r
export interface StickyActionBarProps {\r
  /** Short summary on the left, e.g. the price. */\r
  readonly summary: ReactNode;\r
  readonly action: ReactNode;\r
}\r
\r
/**\r
 * Bar pinned to the bottom of the screen with the one action people came for (구매하기,\r
 * 예약하기) and a short summary. It sits inside the thumb zone, clears the home indicator\r
 * (safe-area-inset-bottom), and the page below it gets matching bottom padding so nothing\r
 * is hidden behind it.\r
 */\r
export function StickyActionBar({ summary, action }: StickyActionBarProps) {\r
  return (\r
    <div className="sticky bottom-0 z-10 flex items-center justify-between gap-3 border-t border-slate-200 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur">\r
      <div className="min-w-0 text-sm">{summary}</div>\r
      <div className="shrink-0">{action}</div>\r
    </div>\r
  );\r
}\r
`;export{e as default};