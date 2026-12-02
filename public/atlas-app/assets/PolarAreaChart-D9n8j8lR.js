var e=`import { useId, useState } from "react";\r
\r
export interface PolarDatum {\r
  readonly label: string;\r
  readonly value: number;\r
}\r
\r
export interface PolarAreaChartProps {\r
  readonly title: string;\r
  /** Usually a cycle: months, hours, days of the week. */\r
  readonly data: readonly PolarDatum[];\r
  readonly format?: (value: number) => string;\r
  readonly tableLabel?: string;\r
}\r
\r
const C = 110;\r
const R = 86;\r
\r
function wedge(start: number, end: number, radius: number) {\r
  const point = (turn: number) => {\r
    const angle = turn * 2 * Math.PI - Math.PI / 2;\r
    return \`\${C + radius * Math.cos(angle)} \${C + radius * Math.sin(angle)}\`;\r
  };\r
  return \`M \${C} \${C} L \${point(start)} A \${radius} \${radius} 0 0 1 \${point(end)} Z\`;\r
}\r
\r
/**\r
 * Polar area (rose) chart: equal-angle wedges around a circle, each reaching out by its\r
 * value, for values that repeat in a cycle such as months. Radius grows with the square\r
 * root so a wedge's area, not its length, matches the value. Pointing at a wedge reads it.\r
 */\r
export function PolarAreaChart({\r
  title,\r
  data,\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  tableLabel = "표로 보기",\r
}: PolarAreaChartProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const max = Math.max(...data.map((datum) => datum.value), 1);\r
  const radius = (value: number) => Math.sqrt(value / max) * R;\r
  const turn = 1 / Math.max(data.length, 1);\r
  const current = active === null ? null : data[active];\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <svg\r
        viewBox="0 0 220 220"\r
        aria-hidden="true"\r
        className="mx-auto mt-1 w-full max-w-60"\r
        onPointerLeave={() => setActive(null)}\r
      >\r
        {[0.25, 0.5, 1].map((ratio) => (\r
          <circle\r
            key={ratio}\r
            cx={C}\r
            cy={C}\r
            r={Math.sqrt(ratio) * R}\r
            fill="none"\r
            className="stroke-slate-200"\r
          />\r
        ))}\r
        {data.map((datum, index) => (\r
          <path\r
            key={datum.label}\r
            d={wedge(index * turn, (index + 1) * turn, radius(datum.value))}\r
            strokeWidth={2}\r
            onPointerEnter={() => setActive(index)}\r
            className={\`stroke-white \${active === index ? "fill-blue-800" : "fill-blue-600"}\`}\r
          />\r
        ))}\r
        {data.map((datum, index) => {\r
          const angle = (index + 0.5) * turn * 2 * Math.PI - Math.PI / 2;\r
          return (\r
            <text\r
              key={datum.label}\r
              x={C + (R + 12) * Math.cos(angle)}\r
              y={C + (R + 12) * Math.sin(angle)}\r
              textAnchor="middle"\r
              dominantBaseline="middle"\r
              className="fill-slate-500 text-[9px]"\r
            >\r
              {datum.label}\r
            </text>\r
          );\r
        })}\r
      </svg>\r
      <p aria-hidden="true" className="h-4 text-center text-xs text-slate-700 tabular-nums">\r
        {current ? \`\${current.label} · \${format(current.value)}\` : ""}\r
      </p>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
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