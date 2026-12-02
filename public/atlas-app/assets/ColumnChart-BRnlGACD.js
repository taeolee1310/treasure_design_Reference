var e=`import { useId, useState } from "react";\r
\r
export interface ColumnDatum {\r
  readonly label: string;\r
  readonly value: number;\r
}\r
\r
export interface ColumnChartProps {\r
  readonly title: string;\r
  readonly data: readonly ColumnDatum[];\r
  readonly format?: (value: number) => string;\r
  /** Top of the scale; keep it fixed when the data can change so heights stay comparable. */\r
  readonly max?: number;\r
  readonly tableLabel?: string;\r
}\r
\r
/**\r
 * Vertical columns that compare values along an ordered axis such as months, from a\r
 * zero baseline with three gridlines. Pointing at a column shows its value; a table\r
 * under the chart lists every number. Columns ease to their new height.\r
 */\r
export function ColumnChart({\r
  title,\r
  data,\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  max,\r
  tableLabel = "표로 보기",\r
}: ColumnChartProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const top = max ?? Math.max(...data.map((datum) => datum.value), 1);\r
  const current = active === null ? null : data[active];\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <div aria-hidden="true" className="relative mt-3 ml-8 h-36 border-b border-slate-300">\r
        {[0.5, 1].map((ratio) => (\r
          <span\r
            key={ratio}\r
            className="absolute inset-x-0 border-t border-slate-200"\r
            style={{ bottom: \`\${ratio * 100}%\` }}\r
          >\r
            <span className="absolute -top-2 -left-8 w-7 text-right text-[10px] text-slate-500">\r
              {format(top * ratio)}\r
            </span>\r
          </span>\r
        ))}\r
        <div\r
          className="absolute inset-0 flex items-end gap-[2px] px-1"\r
          onPointerLeave={() => setActive(null)}\r
        >\r
          {data.map((datum, index) => (\r
            <span\r
              key={datum.label}\r
              className="flex h-full flex-1 items-end justify-center"\r
              onPointerEnter={() => setActive(index)}\r
            >\r
              <span\r
                className={\`w-3/5 rounded-t bg-blue-600 transition-[height] duration-500 motion-reduce:transition-none \${active === index ? "bg-blue-500" : ""}\`}\r
                style={{ height: \`\${(datum.value / top) * 100}%\` }}\r
              />\r
            </span>\r
          ))}\r
        </div>\r
      </div>\r
      <div aria-hidden="true" className="ml-8 flex px-1 text-[10px] text-slate-500">\r
        {data.map((datum) => (\r
          <span key={datum.label} className="flex-1 text-center">\r
            {datum.label}\r
          </span>\r
        ))}\r
      </div>\r
      <p aria-hidden="true" className="mt-1 h-4 text-xs text-slate-700 tabular-nums">\r
        {current ? \`\${current.label} · \${format(current.value)}\` : ""}\r
      </p>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
          <thead>\r
            <tr className="text-slate-500">\r
              <th scope="col" className="font-normal" />\r
              <th scope="col" className="font-normal">\r
                값\r
              </th>\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {data.map((datum) => (\r
              <tr key={datum.label}>\r
                <th scope="row" className="font-normal text-slate-600">\r
                  {datum.label}\r
                </th>\r
                <td>{format(datum.value)}</td>\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      </details>\r
    </figure>\r
  );\r
}\r
`;export{e as default};