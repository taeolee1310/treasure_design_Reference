var e=`import { useId, useState } from "react";\r
\r
export interface PieDatum {\r
  readonly label: string;\r
  readonly value: number;\r
}\r
\r
export interface PieChartProps {\r
  readonly title: string;\r
  /** Up to three parts plus an optional "기타" part (see otherLabel). */\r
  readonly data: readonly PieDatum[];\r
  readonly format?: (value: number) => string;\r
  /** Part drawn in grey, so it never takes a series colour. */\r
  readonly otherLabel?: string;\r
}\r
\r
const FILLS = ["fill-blue-600", "fill-orange-500", "fill-teal-500"];\r
const SWATCH = ["bg-blue-600", "bg-orange-500", "bg-teal-500"];\r
\r
function slice(start: number, end: number) {\r
  const point = (turn: number) => {\r
    const angle = turn * 2 * Math.PI - Math.PI / 2;\r
    return \`\${80 + 70 * Math.cos(angle)} \${80 + 70 * Math.sin(angle)}\`;\r
  };\r
  if (end - start >= 0.9999) return "M 80 10 A 70 70 0 1 1 79.99 10 Z";\r
  return \`M 80 80 L \${point(start)} A 70 70 0 \${end - start > 0.5 ? 1 : 0} 1 \${point(end)} Z\`;\r
}\r
\r
/**\r
 * Pie of how a few parts make up a whole, separated by a 2px surface line, with the\r
 * share written on large slices. Pointing at a slice or its legend row brings it\r
 * forward; the legend lists every part with its value and share.\r
 */\r
export function PieChart({\r
  title,\r
  data,\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  otherLabel = "기타",\r
}: PieChartProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const total = data.reduce((sum, datum) => sum + datum.value, 0) || 1;\r
  const starts = data.map((_, index) =>\r
    data.slice(0, index).reduce((sum, datum) => sum + datum.value / total, 0),\r
  );\r
  const tone = (datum: PieDatum, index: number, palette: readonly string[], grey: string) =>\r
    datum.label === otherLabel ? grey : (palette[index] ?? grey);\r
  const percent = (value: number) => \`\${Math.round((value / total) * 100)}%\`;\r
\r
  return (\r
    <figure aria-labelledby={id} className="grid gap-3">\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <div className="flex items-center gap-4">\r
        <svg viewBox="0 0 160 160" aria-hidden="true" className="size-36 shrink-0">\r
          {data.map((datum, index) => {\r
            const start = starts[index] ?? 0;\r
            const end = start + datum.value / total;\r
            const mid = ((start + end) / 2) * 2 * Math.PI - Math.PI / 2;\r
            return (\r
              <g\r
                key={datum.label}\r
                onPointerEnter={() => setActive(index)}\r
                onPointerLeave={() => setActive(null)}\r
                className="transition-opacity duration-200"\r
                style={{ opacity: active === null || active === index ? 1 : 0.35 }}\r
              >\r
                <path\r
                  d={slice(start, end)}\r
                  strokeWidth={2}\r
                  className={\`stroke-white \${tone(datum, index, FILLS, "fill-slate-400")}\`}\r
                />\r
                {datum.value / total >= 0.15 ? (\r
                  <text\r
                    x={80 + 44 * Math.cos(mid)}\r
                    y={80 + 44 * Math.sin(mid)}\r
                    textAnchor="middle"\r
                    dominantBaseline="middle"\r
                    className="fill-white text-[11px] font-semibold"\r
                  >\r
                    {percent(datum.value)}\r
                  </text>\r
                ) : null}\r
              </g>\r
            );\r
          })}\r
        </svg>\r
        <ul className="grid gap-1.5 text-xs">\r
          {data.map((datum, index) => (\r
            <li key={datum.label}>\r
              <button\r
                type="button"\r
                onPointerEnter={() => setActive(index)}\r
                onPointerLeave={() => setActive(null)}\r
                onFocus={() => setActive(index)}\r
                onBlur={() => setActive(null)}\r
                className="flex items-center gap-1.5 rounded text-left text-slate-700"\r
              >\r
                <span\r
                  aria-hidden="true"\r
                  className={\`size-2.5 rounded-sm \${tone(datum, index, SWATCH, "bg-slate-400")}\`}\r
                />\r
                {datum.label}\r
                <span className="text-slate-900 tabular-nums">\r
                  {format(datum.value)} · {percent(datum.value)}\r
                </span>\r
              </button>\r
            </li>\r
          ))}\r
        </ul>\r
      </div>\r
    </figure>\r
  );\r
}\r
`;export{e as default};