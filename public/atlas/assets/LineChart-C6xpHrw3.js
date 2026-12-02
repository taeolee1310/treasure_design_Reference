var e=`import { useId, useState, type KeyboardEvent, type PointerEvent } from "react";\r
\r
export interface LineSeries {\r
  readonly name: string;\r
  readonly values: readonly number[];\r
}\r
\r
export interface LineChartProps {\r
  readonly title: string;\r
  /** X-axis labels, one per value, in order. */\r
  readonly labels: readonly string[];\r
  /** One to three series; the first is drawn in the strongest colour. */\r
  readonly series: readonly LineSeries[];\r
  readonly format?: (value: number) => string;\r
  readonly tableLabel?: string;\r
}\r
\r
const STROKES = ["stroke-blue-600", "stroke-orange-500", "stroke-teal-500"];\r
const FILLS = ["fill-blue-600", "fill-orange-500", "fill-teal-500"];\r
const BG = ["bg-blue-600", "bg-orange-500", "bg-teal-500"];\r
const W = 320;\r
const H = 160;\r
const PAD = { top: 12, right: 44, bottom: 22, left: 34 };\r
\r
function niceMax(value: number) {\r
  const step = 10 ** Math.floor(Math.log10(Math.max(value, 1)));\r
  return Math.ceil(value / step) * step;\r
}\r
\r
/**\r
 * Line chart for values along an ordered axis such as months. Pointer or ←/→ moves a\r
 * crosshair whose readout lists every series at that point; each line is named at its\r
 * end and in the legend, and a table under the chart lists every number.\r
 */\r
export function LineChart({\r
  title,\r
  labels,\r
  series,\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  tableLabel = "표로 보기",\r
}: LineChartProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const top = niceMax(Math.max(...series.flatMap((s) => s.values)));\r
  const step = (W - PAD.left - PAD.right) / Math.max(labels.length - 1, 1);\r
  const x = (index: number) => PAD.left + index * step;\r
  const y = (value: number) => PAD.top + (1 - value / top) * (H - PAD.top - PAD.bottom);\r
\r
  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {\r
    const box = event.currentTarget.getBoundingClientRect();\r
    const px = ((event.clientX - box.left) / box.width) * W;\r
    setActive(Math.min(labels.length - 1, Math.max(0, Math.round((px - PAD.left) / step))));\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;\r
    event.preventDefault();\r
    const delta = event.key === "ArrowRight" ? 1 : -1;\r
    setActive((current) =>\r
      Math.min(\r
        labels.length - 1,\r
        Math.max(0, (current ?? (delta > 0 ? -1 : labels.length)) + delta),\r
      ),\r
    );\r
  }\r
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
              <span aria-hidden="true" className={\`h-0.5 w-3 rounded \${BG[index]}\`} />\r
              {s.name}\r
            </li>\r
          ))}\r
        </ul>\r
      ) : null}\r
      <div\r
        tabIndex={0}\r
        role="group"\r
        aria-label={\`\${title}, 좌우 화살표로 값 보기\`}\r
        onKeyDown={handleKeyDown}\r
        onBlur={() => setActive(null)}\r
        className="mt-2 rounded focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
      >\r
        <svg\r
          viewBox={\`0 0 \${W} \${H}\`}\r
          aria-hidden="true"\r
          className="w-full touch-none"\r
          onPointerMove={handlePointerMove}\r
          onPointerLeave={() => setActive(null)}\r
        >\r
          {[0, 0.5, 1].map((ratio) => (\r
            <g key={ratio}>\r
              <line\r
                x1={PAD.left}\r
                x2={W - PAD.right}\r
                y1={y(top * ratio)}\r
                y2={y(top * ratio)}\r
                className="stroke-slate-200"\r
              />\r
              <text\r
                x={PAD.left - 6}\r
                y={y(top * ratio)}\r
                textAnchor="end"\r
                dominantBaseline="middle"\r
                className="fill-slate-500 text-[9px]"\r
              >\r
                {format(top * ratio)}\r
              </text>\r
            </g>\r
          ))}\r
          {labels.map((label, index) => (\r
            <text\r
              key={label}\r
              x={x(index)}\r
              y={H - 6}\r
              textAnchor="middle"\r
              className="fill-slate-500 text-[9px]"\r
            >\r
              {label}\r
            </text>\r
          ))}\r
          {active !== null ? (\r
            <line\r
              x1={x(active)}\r
              x2={x(active)}\r
              y1={PAD.top}\r
              y2={H - PAD.bottom}\r
              className="stroke-slate-400"\r
            />\r
          ) : null}\r
          {series.map((s, index) => {\r
            const last = s.values.length - 1;\r
            return (\r
              <g key={s.name}>\r
                <polyline\r
                  points={s.values.map((value, i) => \`\${x(i)},\${y(value)}\`).join(" ")}\r
                  fill="none"\r
                  strokeWidth={2}\r
                  strokeLinejoin="round"\r
                  strokeLinecap="round"\r
                  className={STROKES[index]}\r
                />\r
                <text\r
                  x={x(last) + 6}\r
                  y={y(s.values[last] ?? 0)}\r
                  dominantBaseline="middle"\r
                  className="fill-slate-700 text-[9px]"\r
                >\r
                  {s.name}\r
                </text>\r
                {active !== null ? (\r
                  <circle\r
                    cx={x(active)}\r
                    cy={y(s.values[active] ?? 0)}\r
                    r={4}\r
                    strokeWidth={2}\r
                    className={\`stroke-white \${FILLS[index]}\`}\r
                  />\r
                ) : null}\r
              </g>\r
            );\r
          })}\r
        </svg>\r
      </div>\r
      <p aria-live="polite" className="mt-1 h-4 text-xs text-slate-700 tabular-nums">\r
        {active !== null\r
          ? \`\${labels[active]} · \${series.map((s) => \`\${s.name} \${format(s.values[active] ?? 0)}\`).join(", ")}\`\r
          : ""}\r
      </p>\r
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
            {labels.map((label, index) => (\r
              <tr key={label}>\r
                <th scope="row" className="font-normal text-slate-600">\r
                  {label}\r
                </th>\r
                {series.map((s) => (\r
                  <td key={s.name}>{format(s.values[index] ?? 0)}</td>\r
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