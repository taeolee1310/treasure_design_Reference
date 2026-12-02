var e=`import { useId, useState } from "react";\r
\r
export interface BubbleDatum {\r
  readonly label: string;\r
  readonly x: number;\r
  readonly y: number;\r
  /** Drawn as the bubble's area, not its radius. */\r
  readonly size: number;\r
}\r
\r
export interface BubbleChartProps {\r
  readonly title: string;\r
  readonly data: readonly BubbleDatum[];\r
  readonly xLabel: string;\r
  readonly yLabel: string;\r
  readonly sizeLabel: string;\r
  readonly describe: (datum: BubbleDatum) => string;\r
  readonly sizeNote?: (sizeLabel: string) => string;\r
  readonly xMax?: number;\r
  readonly yMax?: number;\r
  readonly tableLabel?: string;\r
}\r
\r
const W = 320;\r
const H = 200;\r
const PAD = { top: 12, right: 16, bottom: 28, left: 36 };\r
\r
/**\r
 * Bubbles placed by two values with a third as area, for comparing groups on three\r
 * measures at once. Overlaps stay readable with translucent fills and a surface ring;\r
 * pointing at a bubble brings it forward and reads it out. A table lists every number.\r
 */\r
export function BubbleChart({\r
  title,\r
  data,\r
  xLabel,\r
  yLabel,\r
  sizeLabel,\r
  describe,\r
  sizeNote = (label) => \`원 크기: \${label}\`,\r
  xMax,\r
  yMax,\r
  tableLabel = "표로 보기",\r
}: BubbleChartProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const maxX = xMax ?? Math.max(...data.map((d) => d.x)) * 1.1;\r
  const maxY = yMax ?? Math.max(...data.map((d) => d.y)) * 1.1;\r
  const maxSize = Math.max(...data.map((d) => d.size), 1);\r
  const x = (value: number) => PAD.left + (value / maxX) * (W - PAD.left - PAD.right);\r
  const y = (value: number) => PAD.top + (1 - value / maxY) * (H - PAD.top - PAD.bottom);\r
  const r = (size: number) => 4 + Math.sqrt(size / maxSize) * 24;\r
  const order = data\r
    .map((datum, index) => ({ datum, index }))\r
    .sort((a, b) =>\r
      a.index === active ? 1 : b.index === active ? -1 : b.datum.size - a.datum.size,\r
    );\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <p className="mt-1 text-xs text-slate-500">{sizeNote(sizeLabel)}</p>\r
      <svg\r
        viewBox={\`0 0 \${W} \${H}\`}\r
        aria-hidden="true"\r
        className="mt-1 w-full"\r
        onPointerLeave={() => setActive(null)}\r
      >\r
        <line\r
          x1={PAD.left}\r
          x2={W - PAD.right}\r
          y1={H - PAD.bottom}\r
          y2={H - PAD.bottom}\r
          className="stroke-slate-300"\r
        />\r
        <line\r
          x1={PAD.left}\r
          x2={PAD.left}\r
          y1={PAD.top}\r
          y2={H - PAD.bottom}\r
          className="stroke-slate-300"\r
        />\r
        <text x={W - PAD.right} y={H - 6} textAnchor="end" className="fill-slate-500 text-[10px]">\r
          {xLabel} →\r
        </text>\r
        <text x={4} y={PAD.top + 4} className="fill-slate-500 text-[10px]">\r
          ↑ {yLabel}\r
        </text>\r
        {order.map(({ datum, index }) => (\r
          <g key={datum.label} onPointerEnter={() => setActive(index)}>\r
            <circle\r
              cx={x(datum.x)}\r
              cy={y(datum.y)}\r
              r={r(datum.size)}\r
              strokeWidth={2}\r
              className={\`stroke-white \${active === index ? "fill-blue-600" : "fill-blue-600/45"} transition-colors\`}\r
            />\r
            <text\r
              x={x(datum.x)}\r
              y={y(datum.y)}\r
              textAnchor="middle"\r
              dominantBaseline="middle"\r
              className={\`pointer-events-none text-[10px] \${active === index ? "fill-white font-semibold" : "fill-slate-900"}\`}\r
            >\r
              {datum.label}\r
            </text>\r
          </g>\r
        ))}\r
      </svg>\r
      <p aria-hidden="true" className="h-4 text-xs text-slate-700">\r
        {active !== null && data[active] ? describe(data[active]) : ""}\r
      </p>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
          <thead>\r
            <tr className="text-slate-500">\r
              <th scope="col" className="font-normal" />\r
              <th scope="col" className="font-normal">\r
                {xLabel}\r
              </th>\r
              <th scope="col" className="font-normal">\r
                {yLabel}\r
              </th>\r
              <th scope="col" className="font-normal">\r
                {sizeLabel}\r
              </th>\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {data.map((datum) => (\r
              <tr key={datum.label}>\r
                <th scope="row" className="font-normal text-slate-600">\r
                  {datum.label}\r
                </th>\r
                <td>{datum.x}</td>\r
                <td>{datum.y}</td>\r
                <td>{datum.size}</td>\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      </details>\r
    </figure>\r
  );\r
}\r
`;export{e as default};