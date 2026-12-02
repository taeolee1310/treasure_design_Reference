var e=`import type { ReactNode } from "react";\r
\r
export interface FPatternItem {\r
  readonly id: string;\r
  readonly heading: string;\r
  readonly summary: string;\r
  readonly meta?: string;\r
}\r
\r
export interface FPatternProps {\r
  /** Top horizontal bar: the main headline scanned across the full width. */\r
  readonly headline: ReactNode;\r
  /** Second horizontal bar: lead copy or key summary scanned slightly shorter. */\r
  readonly lead: ReactNode;\r
  /** Vertical left spine: scannable headings with keywords front-loaded on the left. */\r
  readonly items: readonly FPatternItem[];\r
}\r
\r
/**\r
 * Text-heavy layout designed around the F-shaped scanning pattern: full-width headline on top,\r
 * shorter lead summary underneath, and front-loaded headings aligned down the left edge so\r
 * readers can scan vertically and dip in where needed.\r
 */\r
export function FPattern({ headline, lead, items }: FPatternProps) {\r
  return (\r
    <article className="grid h-full grid-rows-[auto_auto_1fr] gap-2.5 p-4 text-left">\r
      <div>{headline}</div>\r
      <div className="max-w-[82%]">{lead}</div>\r
      <ul className="divide-y divide-slate-100 border-t border-slate-100">\r
        {items.map((item) => (\r
          <li key={item.id} className="py-2">\r
            <div className="flex items-baseline justify-between gap-2">\r
              <h4 className="text-xs font-bold text-slate-900">{item.heading}</h4>\r
              {item.meta ? <span className="text-[11px] text-slate-400">{item.meta}</span> : null}\r
            </div>\r
            <p className="mt-0.5 truncate text-xs text-slate-600">{item.summary}</p>\r
          </li>\r
        ))}\r
      </ul>\r
    </article>\r
  );\r
}\r
`;export{e as default};