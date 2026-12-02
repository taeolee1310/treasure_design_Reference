var e=`import { useId, useState } from "react";\r
\r
export interface StackSeries {\r
  readonly key: string;\r
  readonly label: string;\r
}\r
\r
export interface StackRow {\r
  readonly label: string;\r
  readonly values: Readonly<Record<string, number>>;\r
}\r
\r
export interface StackedBarChartProps {\r
  readonly title: string;\r
  /** At most three series; fold the rest into one "기타" series. */\r
  readonly series: readonly StackSeries[];\r
  readonly rows: readonly StackRow[];\r
  /** "count" compares totals between rows; "percent" compares the make-up of each row. */\r
  readonly mode?: "count" | "percent";\r
  readonly format?: (value: number) => string;\r
  readonly tableLabel?: string;\r
}\r
\r
const COLORS = ["bg-blue-600", "bg-orange-500", "bg-teal-500"];\r
\r
/**\r
 * Horizontal stacked bars: each bar is a total split into the same series in the same\r
 * order, with a 2px gap between parts. Hovering a part shows its value; the legend\r
 * names every series and a table under the chart lists every number.\r
 */\r
export function StackedBarChart({\r
  title,\r
  series,\r
  rows,\r
  mode = "count",\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  tableLabel = "표로 보기",\r
}: StackedBarChartProps) {\r
  const id = useId();\r
  const [hover, setHover] = useState<{ row: string; key: string } | null>(null);\r
  const totals = rows.map((row) => series.reduce((sum, s) => sum + (row.values[s.key] ?? 0), 0));\r
  const top = Math.max(...totals, 1);\r
  const hovered = hover ? rows.find((row) => row.label === hover.row) : undefined;\r
  const hoveredSeries = hover ? series.find((s) => s.key === hover.key) : undefined;\r
  const hoveredTotal = hovered ? totals[rows.indexOf(hovered)] || 1 : 1;\r
  const hoveredValue = hovered && hoveredSeries ? (hovered.values[hoveredSeries.key] ?? 0) : 0;\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <ul className="mt-2 flex gap-3 text-xs text-slate-600">\r
        {series.map((s, index) => (\r
          <li key={s.key} className="flex items-center gap-1">\r
            <span aria-hidden="true" className={\`size-2.5 rounded-sm \${COLORS[index]}\`} />\r
            {s.label}\r
          </li>\r
        ))}\r
      </ul>\r
      <div aria-hidden="true" className="mt-3 grid gap-2">\r
        {rows.map((row, rowIndex) => {\r
          const total = totals[rowIndex] ?? 0;\r
          const width = mode === "percent" ? 100 : (total / top) * 100;\r
          return (\r
            <div key={row.label} className="grid grid-cols-[2.5rem_1fr] items-center gap-2 text-xs">\r
              <span className="text-slate-600">{row.label}</span>\r
              <span className="flex h-4 gap-[2px]" style={{ width: \`\${width}%\` }}>\r
                {series.map((s, index) => (\r
                  <span\r
                    key={s.key}\r
                    onPointerEnter={() => setHover({ row: row.label, key: s.key })}\r
                    onPointerLeave={() => setHover(null)}\r
                    style={{ flexGrow: row.values[s.key] ?? 0 }}\r
                    className={\`basis-0 first:rounded-l last:rounded-r \${COLORS[index]} transition-[flex-grow] duration-500 hover:brightness-110 motion-reduce:transition-none\`}\r
                  />\r
                ))}\r
              </span>\r
            </div>\r
          );\r
        })}\r
      </div>\r
      <p aria-hidden="true" className="mt-2 h-4 text-xs text-slate-700">\r
        {hovered && hoveredSeries\r
          ? \`\${hovered.label} · \${hoveredSeries.label} \${format(hoveredValue)} (\${Math.round((hoveredValue / hoveredTotal) * 100)}%)\`\r
          : ""}\r
      </p>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
          <thead>\r
            <tr className="text-slate-500">\r
              <th scope="col" className="font-normal" />\r
              {series.map((s) => (\r
                <th key={s.key} scope="col" className="font-normal">\r
                  {s.label}\r
                </th>\r
              ))}\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {rows.map((row) => (\r
              <tr key={row.label}>\r
                <th scope="row" className="font-normal text-slate-600">\r
                  {row.label}\r
                </th>\r
                {series.map((s) => (\r
                  <td key={s.key}>{format(row.values[s.key] ?? 0)}</td>\r
                ))}\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      </details>\r
    </figure>\r
  );\r
}\r
`;export{e as default};