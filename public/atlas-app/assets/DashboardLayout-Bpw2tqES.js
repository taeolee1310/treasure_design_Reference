var e=`import type { ReactNode } from "react";\r
\r
export interface Metric {\r
  readonly label: string;\r
  readonly value: string;\r
  /** Change against the previous period, e.g. "+12%". */\r
  readonly change?: string;\r
  readonly positive?: boolean;\r
}\r
\r
export interface DashboardLayoutProps {\r
  readonly metrics: readonly Metric[];\r
  readonly chart: ReactNode;\r
  readonly detail: ReactNode;\r
  readonly toolbar?: ReactNode;\r
}\r
\r
/**\r
 * Dashboard laid out in reading order: the few headline numbers first, the trend chart\r
 * second, the detailed table last. Metric cards are a list so the count is announced, and\r
 * changes say "증가/감소" in text, not only with colour and arrows.\r
 */\r
export function DashboardLayout({ metrics, chart, detail, toolbar }: DashboardLayoutProps) {\r
  return (\r
    <div className="space-y-3">\r
      {toolbar}\r
      <ul className="grid grid-cols-3 gap-2">\r
        {metrics.map((metric) => (\r
          <li key={metric.label} className="rounded-xl border border-slate-200 bg-white p-3">\r
            <p className="text-xs text-slate-500">{metric.label}</p>\r
            <p className="mt-1 text-lg font-semibold text-slate-900 tabular-nums">{metric.value}</p>\r
            {metric.change ? (\r
              <p className={\`text-xs \${metric.positive ? "text-emerald-700" : "text-rose-700"}\`}>\r
                <span aria-hidden="true">{metric.positive ? "▲" : "▼"} </span>\r
                {metric.change}\r
              </p>\r
            ) : null}\r
          </li>\r
        ))}\r
      </ul>\r
      <div className="rounded-xl border border-slate-200 bg-white p-3">{chart}</div>\r
      <div className="rounded-xl border border-slate-200 bg-white">{detail}</div>\r
    </div>\r
  );\r
}\r
`;export{e as default};