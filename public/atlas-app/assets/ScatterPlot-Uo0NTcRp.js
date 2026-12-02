var e=`import { useId, useState, type PointerEvent } from "react";\r
\r
export interface ScatterPoint {\r
  readonly x: number;\r
  readonly y: number;\r
}\r
\r
export interface ScatterPlotProps {\r
  readonly title: string;\r
  readonly points: readonly ScatterPoint[];\r
  readonly xLabel: string;\r
  readonly yLabel: string;\r
  readonly xMax: number;\r
  readonly yMax: number;\r
  readonly describe: (point: ScatterPoint) => string;\r
  /** Dashed lines at the mean of each axis. */\r
  readonly showMean?: boolean;\r
  readonly meanLabel?: (x: number, y: number) => string;\r
  readonly tableLabel?: string;\r
}\r
\r
const W = 320;\r
const H = 200;\r
const PAD = { top: 12, right: 16, bottom: 28, left: 32 };\r
\r
/**\r
 * Dots placed by two values, to show whether they move together and which points sit\r
 * apart. Pointing anywhere picks the nearest dot and reads it out; optional mean lines\r
 * split the plot into quadrants. A table lists every point.\r
 */\r
export function ScatterPlot({\r
  title,\r
  points,\r
  xLabel,\r
  yLabel,\r
  xMax,\r
  yMax,\r
  describe,\r
  showMean = false,\r
  meanLabel = (x, y) => \`평균 \${x} · \${y}\`,\r
  tableLabel = "표로 보기",\r
}: ScatterPlotProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const x = (value: number) => PAD.left + (value / xMax) * (W - PAD.left - PAD.right);\r
  const y = (value: number) => PAD.top + (1 - value / yMax) * (H - PAD.top - PAD.bottom);\r
  const meanX = points.reduce((sum, p) => sum + p.x, 0) / (points.length || 1);\r
  const meanY = points.reduce((sum, p) => sum + p.y, 0) / (points.length || 1);\r
\r
  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {\r
    const box = event.currentTarget.getBoundingClientRect();\r
    const px = ((event.clientX - box.left) / box.width) * W;\r
    const py = ((event.clientY - box.top) / box.height) * H;\r
    let best = -1;\r
    let bestDistance = 24 * 24;\r
    points.forEach((point, index) => {\r
      const distance = (x(point.x) - px) ** 2 + (y(point.y) - py) ** 2;\r
      if (distance < bestDistance) {\r
        best = index;\r
        bestDistance = distance;\r
      }\r
    });\r
    setActive(best >= 0 ? best : null);\r
  }\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <svg\r
        viewBox={\`0 0 \${W} \${H}\`}\r
        aria-hidden="true"\r
        className="mt-2 w-full touch-none"\r
        onPointerMove={handlePointerMove}\r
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
        {showMean ? (\r
          <g className="stroke-slate-400" strokeDasharray="4 3">\r
            <line x1={x(meanX)} x2={x(meanX)} y1={PAD.top} y2={H - PAD.bottom} />\r
            <line x1={PAD.left} x2={W - PAD.right} y1={y(meanY)} y2={y(meanY)} />\r
          </g>\r
        ) : null}\r
        {points.map((point, index) => (\r
          <circle\r
            key={index}\r
            cx={x(point.x)}\r
            cy={y(point.y)}\r
            r={active === index ? 6 : 4}\r
            strokeWidth={2}\r
            className={\`stroke-white \${active === index ? "fill-blue-800" : "fill-blue-600"}\`}\r
          />\r
        ))}\r
      </svg>\r
      <p aria-hidden="true" className="h-4 text-xs text-slate-700 tabular-nums">\r
        {active !== null && points[active]\r
          ? describe(points[active])\r
          : showMean\r
            ? meanLabel(Math.round(meanX * 10) / 10, Math.round(meanY * 10) / 10)\r
            : ""}\r
      </p>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
          <thead>\r
            <tr className="text-slate-500">\r
              <th scope="col" className="font-normal">\r
                {xLabel}\r
              </th>\r
              <th scope="col" className="font-normal">\r
                {yLabel}\r
              </th>\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {points.map((point, index) => (\r
              <tr key={index}>\r
                <td>{point.x}</td>\r
                <td>{point.y}</td>\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      </details>\r
    </figure>\r
  );\r
}\r
`;export{e as default};