var e=`import { useId } from "react";\r
\r
export interface RadarSeries {\r
  readonly name: string;\r
  readonly values: readonly number[];\r
}\r
\r
export interface RadarChartProps {\r
  readonly title: string;\r
  /** Three to eight measures on the same scale, e.g. scores out of 5. */\r
  readonly axes: readonly string[];\r
  readonly max: number;\r
  /** One or two series; more overlap too much to read. */\r
  readonly series: readonly RadarSeries[];\r
  readonly tableLabel?: string;\r
}\r
\r
const STROKES = ["stroke-blue-600", "stroke-orange-500"];\r
const FILLS = ["fill-blue-600/15", "fill-orange-500/15"];\r
const SWATCH = ["bg-blue-600", "bg-orange-500"];\r
const C = 120;\r
const R = 78;\r
\r
/**\r
 * Radar (spider) chart: several measures on one scale arranged around a circle, so the\r
 * shape shows strengths at a glance. Two series at most, each named in the legend, and\r
 * a table with every score.\r
 */\r
export function RadarChart({\r
  title,\r
  axes,\r
  max,\r
  series,\r
  tableLabel = "표로 보기",\r
}: RadarChartProps) {\r
  const id = useId();\r
  const point = (index: number, value: number) => {\r
    const angle = (index / axes.length) * 2 * Math.PI - Math.PI / 2;\r
    const radius = (value / max) * R;\r
    return [C + radius * Math.cos(angle), 110 + radius * Math.sin(angle)] as const;\r
  };\r
  const ring = (ratio: number) =>\r
    axes.map((_, index) => point(index, max * ratio).join(",")).join(" ");\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      {series.length > 1 ? (\r
        <ul className="mt-2 flex gap-3 text-xs text-slate-600">\r
          {series.map((s, index) => (\r
            <li key={s.name} className="flex items-center gap-1">\r
              <span aria-hidden="true" className={\`size-2.5 rounded-sm \${SWATCH[index]}\`} />\r
              {s.name}\r
            </li>\r
          ))}\r
        </ul>\r
      ) : null}\r
      <svg viewBox="0 0 240 220" aria-hidden="true" className="mx-auto mt-1 w-full max-w-64">\r
        {[0.25, 0.5, 0.75, 1].map((ratio) => (\r
          <polygon key={ratio} points={ring(ratio)} fill="none" className="stroke-slate-200" />\r
        ))}\r
        {axes.map((axis, index) => {\r
          const [x, y] = point(index, max);\r
          const [lx, ly] = point(index, max * 1.2);\r
          return (\r
            <g key={axis}>\r
              <line x1={C} y1={110} x2={x} y2={y} className="stroke-slate-200" />\r
              <text\r
                x={lx}\r
                y={ly}\r
                textAnchor="middle"\r
                dominantBaseline="middle"\r
                className="fill-slate-600 text-[10px]"\r
              >\r
                {axis}\r
              </text>\r
            </g>\r
          );\r
        })}\r
        {series.map((s, index) => (\r
          <polygon\r
            key={s.name}\r
            points={s.values.map((value, i) => point(i, value).join(",")).join(" ")}\r
            strokeWidth={2}\r
            strokeLinejoin="round"\r
            className={\`\${FILLS[index]} \${STROKES[index]} transition-opacity duration-300\`}\r
          />\r
        ))}\r
      </svg>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
          <thead>\r
            <tr className="text-slate-500">\r
              <th scope="col" className="font-normal" />\r
              {series.map((s) => (\r
                <th key={s.name} scope="col" className="font-normal">\r
                  {s.name}\r
                </th>\r
              ))}\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {axes.map((axis, index) => (\r
              <tr key={axis}>\r
                <th scope="row" className="font-normal text-slate-600">\r
                  {axis}\r
                </th>\r
                {series.map((s) => (\r
                  <td key={s.name}>\r
                    {s.values[index]} / {max}\r
                  </td>\r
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