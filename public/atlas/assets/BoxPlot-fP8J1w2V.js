var e=`import { useId, useState } from "react";\r
\r
export interface BoxGroup {\r
  readonly label: string;\r
  readonly values: readonly number[];\r
}\r
\r
export interface BoxPlotProps {\r
  readonly title: string;\r
  readonly groups: readonly BoxGroup[];\r
  readonly min: number;\r
  readonly max: number;\r
  readonly format?: (value: number) => string;\r
  readonly labels?: {\r
    readonly median: string;\r
    readonly middle: string;\r
    readonly range: string;\r
    readonly outliers: string;\r
  };\r
  readonly tableLabel?: string;\r
}\r
\r
export interface BoxStats {\r
  readonly low: number;\r
  readonly q1: number;\r
  readonly median: number;\r
  readonly q3: number;\r
  readonly high: number;\r
  readonly outliers: readonly number[];\r
}\r
\r
function quantile(sorted: readonly number[], p: number) {\r
  const position = (sorted.length - 1) * p;\r
  const base = Math.floor(position);\r
  const next = sorted[base + 1] ?? sorted[base] ?? 0;\r
  return (sorted[base] ?? 0) + (position - base) * (next - (sorted[base] ?? 0));\r
}\r
\r
/** Quartiles by linear interpolation; whiskers reach the furthest values within 1.5 × IQR. */\r
export function boxStats(values: readonly number[]): BoxStats {\r
  const sorted = [...values].sort((a, b) => a - b);\r
  const q1 = quantile(sorted, 0.25);\r
  const median = quantile(sorted, 0.5);\r
  const q3 = quantile(sorted, 0.75);\r
  const fence = (q3 - q1) * 1.5;\r
  const inside = sorted.filter((value) => value >= q1 - fence && value <= q3 + fence);\r
  return {\r
    low: inside[0] ?? q1,\r
    q1,\r
    median,\r
    q3,\r
    high: inside.at(-1) ?? q3,\r
    outliers: sorted.filter((value) => value < q1 - fence || value > q3 + fence),\r
  };\r
}\r
\r
/**\r
 * Box plot: for each group the middle half of the values as a box, the median as a\r
 * line, whiskers to the usual range and dots for values far outside it. Good for\r
 * comparing spread, not just averages. Pointing at a row reads its numbers.\r
 */\r
export function BoxPlot({\r
  title,\r
  groups,\r
  min,\r
  max,\r
  format = (value) => String(Math.round(value * 10) / 10),\r
  labels = { median: "중앙값", middle: "가운데 50%", range: "범위", outliers: "동떨어진 값" },\r
  tableLabel = "표로 보기",\r
}: BoxPlotProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const stats = groups.map((group) => boxStats(group.values));\r
  const x = (value: number) => \`\${((value - min) / (max - min)) * 100}%\`;\r
  const current = active === null ? null : stats[active];\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <div aria-hidden="true" className="mt-3 grid gap-3" onPointerLeave={() => setActive(null)}>\r
        {groups.map((group, index) => {\r
          const s = stats[index];\r
          if (!s) return null;\r
          return (\r
            <div\r
              key={group.label}\r
              className="grid grid-cols-[2.5rem_1fr] items-center gap-2 text-xs"\r
              onPointerEnter={() => setActive(index)}\r
            >\r
              <span className="text-slate-600">{group.label}</span>\r
              <span className={\`relative h-6 rounded \${active === index ? "bg-slate-50" : ""}\`}>\r
                <span\r
                  className="absolute top-1/2 h-px bg-slate-500"\r
                  style={{ left: x(s.low), width: \`calc(\${x(s.high)} - \${x(s.low)})\` }}\r
                />\r
                <span\r
                  className="absolute top-1.5 bottom-1.5 w-px bg-slate-500"\r
                  style={{ left: x(s.low) }}\r
                />\r
                <span\r
                  className="absolute top-1.5 bottom-1.5 w-px bg-slate-500"\r
                  style={{ left: x(s.high) }}\r
                />\r
                <span\r
                  className="absolute inset-y-0.5 rounded-sm border-2 border-blue-600 bg-blue-100"\r
                  style={{ left: x(s.q1), width: \`calc(\${x(s.q3)} - \${x(s.q1)})\` }}\r
                />\r
                <span\r
                  className="absolute inset-y-0 w-0.5 bg-slate-900"\r
                  style={{ left: x(s.median) }}\r
                />\r
                {s.outliers.map((value) => (\r
                  <span\r
                    key={value}\r
                    className="absolute top-1/2 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-orange-500 bg-white"\r
                    style={{ left: x(value) }}\r
                  />\r
                ))}\r
              </span>\r
            </div>\r
          );\r
        })}\r
        <div className="ml-12 flex justify-between text-[10px] text-slate-500">\r
          <span>{format(min)}</span>\r
          <span>{format(max)}</span>\r
        </div>\r
      </div>\r
      <p aria-hidden="true" className="mt-1 h-4 text-xs text-slate-700 tabular-nums">\r
        {current && active !== null\r
          ? \`\${groups[active]?.label} · \${labels.median} \${format(current.median)} · \${labels.middle} \${format(current.q1)}~\${format(current.q3)}\`\r
          : ""}\r
      </p>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
          <thead>\r
            <tr className="text-slate-500">\r
              <th scope="col" className="font-normal" />\r
              <th scope="col" className="font-normal">\r
                {labels.median}\r
              </th>\r
              <th scope="col" className="font-normal">\r
                {labels.middle}\r
              </th>\r
              <th scope="col" className="font-normal">\r
                {labels.range}\r
              </th>\r
              <th scope="col" className="font-normal">\r
                {labels.outliers}\r
              </th>\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {groups.map((group, index) => {\r
              const s = stats[index];\r
              if (!s) return null;\r
              return (\r
                <tr key={group.label}>\r
                  <th scope="row" className="font-normal text-slate-600">\r
                    {group.label}\r
                  </th>\r
                  <td>{format(s.median)}</td>\r
                  <td>\r
                    {format(s.q1)}~{format(s.q3)}\r
                  </td>\r
                  <td>\r
                    {format(s.low)}~{format(s.high)}\r
                  </td>\r
                  <td>{s.outliers.map(format).join(", ") || "-"}</td>\r
                </tr>\r
              );\r
            })}\r
          </tbody>\r
        </table>\r
      </details>\r
    </figure>\r
  );\r
}\r
`;export{e as default};