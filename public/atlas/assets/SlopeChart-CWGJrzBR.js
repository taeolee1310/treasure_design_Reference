var e=`import { useId, useState } from "react";\r
\r
export interface SlopeItem {\r
  readonly label: string;\r
  readonly before: number;\r
  readonly after: number;\r
}\r
\r
export interface SlopeChartProps {\r
  readonly title: string;\r
  readonly items: readonly SlopeItem[];\r
  readonly beforeLabel: string;\r
  readonly afterLabel: string;\r
  readonly format?: (value: number) => string;\r
  readonly min?: number;\r
  readonly max?: number;\r
}\r
\r
const W = 300;\r
const H = 180;\r
const LEFT = 92;\r
const RIGHT = 208;\r
const GAP = 12;\r
\r
/** Pushes label positions apart so close values never print on top of each other. */\r
function dodge(positions: readonly number[]) {\r
  const order = positions.map((y, index) => ({ y, index })).sort((a, b) => a.y - b.y);\r
  const placed: number[] = [];\r
  order.forEach((item, rank) => {\r
    const previous = rank > 0 ? (placed[order[rank - 1]!.index] ?? -Infinity) : -Infinity;\r
    placed[item.index] = Math.max(item.y, previous + GAP);\r
  });\r
  return placed;\r
}\r
\r
/**\r
 * Slope chart: each item's value at two points in time joined by a line, so rises,\r
 * falls and changes in rank stand out. Labels sit at both ends; pointing at an item\r
 * highlights its line and greys the others.\r
 */\r
export function SlopeChart({\r
  title,\r
  items,\r
  beforeLabel,\r
  afterLabel,\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  min,\r
  max,\r
}: SlopeChartProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const all = items.flatMap((item) => [item.before, item.after]);\r
  const low = min ?? Math.min(...all);\r
  const high = max ?? Math.max(...all);\r
  const y = (value: number) => 28 + (1 - (value - low) / (high - low || 1)) * (H - 44);\r
  const leftLabels = dodge(items.map((item) => y(item.before)));\r
  const rightLabels = dodge(items.map((item) => y(item.after)));\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <svg\r
        viewBox={\`0 0 \${W} \${H}\`}\r
        aria-hidden="true"\r
        className="mt-2 w-full"\r
        onPointerLeave={() => setActive(null)}\r
      >\r
        <text x={LEFT} y={12} textAnchor="middle" className="fill-slate-500 text-[10px]">\r
          {beforeLabel}\r
        </text>\r
        <text x={RIGHT} y={12} textAnchor="middle" className="fill-slate-500 text-[10px]">\r
          {afterLabel}\r
        </text>\r
        <line x1={LEFT} x2={LEFT} y1={20} y2={H - 8} className="stroke-slate-200" />\r
        <line x1={RIGHT} x2={RIGHT} y1={20} y2={H - 8} className="stroke-slate-200" />\r
        {items.map((item, index) => {\r
          const up = item.after >= item.before;\r
          const dim = active !== null && active !== index;\r
          return (\r
            <g\r
              key={item.label}\r
              onPointerEnter={() => setActive(index)}\r
              style={{ opacity: dim ? 0.25 : 1 }}\r
              className="transition-opacity"\r
            >\r
              <line\r
                x1={LEFT}\r
                x2={RIGHT}\r
                y1={y(item.before)}\r
                y2={y(item.after)}\r
                strokeWidth={active === index ? 3 : 2}\r
                className={up ? "stroke-blue-600" : "stroke-orange-500"}\r
              />\r
              <circle\r
                cx={LEFT}\r
                cy={y(item.before)}\r
                r={4}\r
                className={up ? "fill-blue-600" : "fill-orange-500"}\r
              />\r
              <circle\r
                cx={RIGHT}\r
                cy={y(item.after)}\r
                r={4}\r
                className={up ? "fill-blue-600" : "fill-orange-500"}\r
              />\r
              <text\r
                x={LEFT - 8}\r
                y={leftLabels[index]}\r
                textAnchor="end"\r
                dominantBaseline="middle"\r
                className="fill-slate-800 text-[10px]"\r
              >\r
                {item.label} {format(item.before)}\r
              </text>\r
              <text\r
                x={RIGHT + 8}\r
                y={rightLabels[index]}\r
                dominantBaseline="middle"\r
                className="fill-slate-800 text-[10px]"\r
              >\r
                {format(item.after)}\r
              </text>\r
            </g>\r
          );\r
        })}\r
      </svg>\r
      <ul className="sr-only">\r
        {items.map((item) => (\r
          <li key={item.label}>\r
            {item.label}: {beforeLabel} {format(item.before)}, {afterLabel} {format(item.after)}\r
          </li>\r
        ))}\r
      </ul>\r
    </figure>\r
  );\r
}\r
`;export{e as default};