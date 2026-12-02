var e=`import { useId, useState } from "react";\r
\r
export interface HistogramProps {\r
  readonly title: string;\r
  /** Raw values; the chart counts them into bins. */\r
  readonly values: readonly number[];\r
  readonly min: number;\r
  readonly max: number;\r
  readonly binSize: number;\r
  /** Name of one bin, e.g. "2만~3만 원". */\r
  readonly formatBin: (start: number, end: number) => string;\r
  readonly formatCount?: (count: number) => string;\r
  /** Labels the two ends of the axis. */\r
  readonly formatEdge?: (value: number) => string;\r
  readonly tableLabel?: string;\r
}\r
\r
/**\r
 * Distribution of many values: the range is cut into equal bins and each bar is how\r
 * many values fall in it. Bars touch (1px gap) because the bins are continuous. Pointing\r
 * at a bar reads its range and count; a table lists every bin.\r
 */\r
export function Histogram({\r
  title,\r
  values,\r
  min,\r
  max,\r
  binSize,\r
  formatBin,\r
  formatCount = (count) => \`\${count}건\`,\r
  formatEdge = (value) => String(value),\r
  tableLabel = "표로 보기",\r
}: HistogramProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const bins = Array.from({ length: Math.ceil((max - min) / binSize) }, (_, index) => {\r
    const start = min + index * binSize;\r
    const end = start + binSize;\r
    const count = values.filter(\r
      (value) => value >= start && (value < end || (end >= max && value <= max)),\r
    ).length;\r
    return { start, end, count };\r
  });\r
  const top = Math.max(...bins.map((bin) => bin.count), 1);\r
  const current = active === null ? null : bins[active];\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <div\r
        aria-hidden="true"\r
        className="mt-3 flex h-32 items-end gap-px border-b border-slate-300"\r
        onPointerLeave={() => setActive(null)}\r
      >\r
        {bins.map((bin, index) => (\r
          <span\r
            key={bin.start}\r
            className="flex h-full flex-1 items-end"\r
            onPointerEnter={() => setActive(index)}\r
          >\r
            <span\r
              className={\`w-full rounded-t-[3px] transition-[height] duration-300 motion-reduce:transition-none \${active === index ? "bg-blue-800" : "bg-blue-600"}\`}\r
              style={{ height: \`\${(bin.count / top) * 100}%\` }}\r
            />\r
          </span>\r
        ))}\r
      </div>\r
      <div aria-hidden="true" className="flex justify-between text-[10px] text-slate-500">\r
        <span>{formatEdge(min)}</span>\r
        <span>{formatEdge(max)}</span>\r
      </div>\r
      <p aria-hidden="true" className="mt-1 h-4 text-xs text-slate-700 tabular-nums">\r
        {current ? \`\${formatBin(current.start, current.end)} · \${formatCount(current.count)}\` : ""}\r
      </p>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
          <tbody>\r
            {bins.map((bin) => (\r
              <tr key={bin.start}>\r
                <th scope="row" className="font-normal text-slate-600">\r
                  {formatBin(bin.start, bin.end)}\r
                </th>\r
                <td>{formatCount(bin.count)}</td>\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      </details>\r
    </figure>\r
  );\r
}\r
`;export{e as default};