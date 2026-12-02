var e=`import { useId, useState } from "react";\r
\r
export interface DonutDatum {\r
  readonly label: string;\r
  readonly value: number;\r
}\r
\r
export interface DonutChartProps {\r
  readonly title: string;\r
  /** Up to three parts plus an optional "기타" part (see otherLabel). */\r
  readonly data: readonly DonutDatum[];\r
  readonly format?: (value: number) => string;\r
  readonly totalLabel?: string;\r
  /** Part drawn in grey, so it never takes a series colour. */\r
  readonly otherLabel?: string;\r
}\r
\r
const COLORS = ["stroke-blue-600", "stroke-orange-500", "stroke-teal-500"];\r
const SWATCH = ["bg-blue-600", "bg-orange-500", "bg-teal-500"];\r
const R = 60;\r
const CIRCUMFERENCE = 2 * Math.PI * R;\r
const GAP = 2;\r
\r
/**\r
 * Donut chart of how parts make up a whole, with a 2px gap between parts. The centre\r
 * shows the total, or the part under the pointer or focus. The legend is the readable\r
 * version: every part with its value and share.\r
 */\r
export function DonutChart({\r
  title,\r
  data,\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  totalLabel = "합계",\r
  otherLabel = "기타",\r
}: DonutChartProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const total = data.reduce((sum, datum) => sum + datum.value, 0) || 1;\r
  const percent = (value: number) => \`\${Math.round((value / total) * 100)}%\`;\r
  const current = active === null ? null : data[active];\r
  const tone = (datum: DonutDatum, index: number, palette: readonly string[], grey: string) =>\r
    datum.label === otherLabel ? grey : (palette[index] ?? grey);\r
  const starts = data.map((_, index) =>\r
    data.slice(0, index).reduce((sum, datum) => sum + (datum.value / total) * CIRCUMFERENCE, 0),\r
  );\r
\r
  return (\r
    <figure aria-labelledby={id} className="grid gap-3">\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <div className="flex items-center gap-4">\r
        <div className="relative size-36 shrink-0">\r
          <svg viewBox="0 0 160 160" aria-hidden="true" className="-rotate-90">\r
            {data.map((datum, index) => {\r
              const length = (datum.value / total) * CIRCUMFERENCE;\r
              const dash = Math.max(length - GAP, 0);\r
              return (\r
                <circle\r
                  key={datum.label}\r
                  cx={80}\r
                  cy={80}\r
                  r={R}\r
                  fill="none"\r
                  strokeWidth={active === index ? 26 : 22}\r
                  strokeDasharray={\`\${dash} \${CIRCUMFERENCE - dash}\`}\r
                  strokeDashoffset={-(starts[index] ?? 0)}\r
                  onPointerEnter={() => setActive(index)}\r
                  onPointerLeave={() => setActive(null)}\r
                  className={\`\${tone(datum, index, COLORS, "stroke-slate-400")} transition-[stroke-width] duration-200\`}\r
                />\r
              );\r
            })}\r
          </svg>\r
          <p\r
            aria-hidden="true"\r
            className="absolute inset-0 grid place-content-center text-center leading-tight"\r
          >\r
            <span className="text-xs text-slate-500">{current ? current.label : totalLabel}</span>\r
            <span className="text-lg font-bold text-slate-900 tabular-nums">\r
              {current ? percent(current.value) : format(total)}\r
            </span>\r
          </p>\r
        </div>\r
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