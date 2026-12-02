var e=`import { useId } from "react";\r
\r
export interface BarDatum {\r
  readonly label: string;\r
  readonly value: number;\r
}\r
\r
export interface BarChartProps {\r
  readonly title: string;\r
  readonly data: readonly BarDatum[];\r
  readonly format?: (value: number) => string;\r
  /** Upper end of the scale; defaults to the largest value. */\r
  readonly max?: number;\r
}\r
\r
/**\r
 * Horizontal bars that compare categories by length, starting from zero. Each row is\r
 * text (label and value), so screen readers read the numbers; the bar is decoration.\r
 * Bars ease to their new length when the data changes.\r
 */\r
export function BarChart({\r
  title,\r
  data,\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  max,\r
}: BarChartProps) {\r
  const id = useId();\r
  const top = max ?? Math.max(...data.map((datum) => datum.value), 1);\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <ul className="mt-3 grid gap-2">\r
        {data.map((datum) => (\r
          <li\r
            key={datum.label}\r
            className="group grid grid-cols-[3.5rem_1fr] items-center gap-2 text-xs"\r
          >\r
            <span className="text-slate-600">{datum.label}</span>\r
            <span className="flex items-center gap-2">\r
              <span\r
                aria-hidden="true"\r
                style={{ width: \`\${(datum.value / top) * 85}%\` }}\r
                className="h-3 rounded-r bg-blue-600 transition-[width] duration-500 group-hover:bg-blue-500 motion-reduce:transition-none"\r
              />\r
              <span className="font-medium text-slate-900 tabular-nums">{format(datum.value)}</span>\r
            </span>\r
          </li>\r
        ))}\r
      </ul>\r
    </figure>\r
  );\r
}\r
`;export{e as default};