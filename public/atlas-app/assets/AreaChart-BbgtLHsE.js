var e=`import { useId, useState, type KeyboardEvent, type PointerEvent } from "react";\r
\r
export interface AreaChartProps {\r
  readonly title: string;\r
  readonly labels: readonly string[];\r
  readonly values: readonly number[];\r
  readonly format?: (value: number) => string;\r
  readonly tableLabel?: string;\r
}\r
\r
const W = 320;\r
const H = 160;\r
const PAD = { top: 12, right: 12, bottom: 22, left: 34 };\r
\r
function niceMax(value: number) {\r
  const step = 10 ** Math.floor(Math.log10(Math.max(value, 1)));\r
  return Math.ceil(value / step) * step;\r
}\r
\r
/**\r
 * One series drawn as a line with the area below it filled, for volume over time from a\r
 * zero baseline. Pointer or ←/→ moves a crosshair and reads the value; a table under\r
 * the chart lists every number.\r
 */\r
export function AreaChart({\r
  title,\r
  labels,\r
  values,\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  tableLabel = "표로 보기",\r
}: AreaChartProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const top = niceMax(Math.max(...values));\r
  const step = (W - PAD.left - PAD.right) / Math.max(values.length - 1, 1);\r
  const x = (index: number) => PAD.left + index * step;\r
  const y = (value: number) => PAD.top + (1 - value / top) * (H - PAD.top - PAD.bottom);\r
  const line = values.map((value, index) => \`\${x(index)},\${y(value)}\`).join(" ");\r
  const base = H - PAD.bottom;\r
  const labelEvery = Math.ceil(labels.length / 7);\r
\r
  function handlePointerMove(event: PointerEvent<SVGSVGElement>) {\r
    const box = event.currentTarget.getBoundingClientRect();\r
    const px = ((event.clientX - box.left) / box.width) * W;\r
    setActive(Math.min(values.length - 1, Math.max(0, Math.round((px - PAD.left) / step))));\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;\r
    event.preventDefault();\r
    const delta = event.key === "ArrowRight" ? 1 : -1;\r
    setActive((current) =>\r
      Math.min(\r
        values.length - 1,\r
        Math.max(0, (current ?? (delta > 0 ? -1 : values.length)) + delta),\r
      ),\r
    );\r
  }\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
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
          {labels.map((label, index) =>\r
            index % labelEvery === 0 ? (\r
              <text\r
                key={label}\r
                x={x(index)}\r
                y={H - 6}\r
                textAnchor="middle"\r
                className="fill-slate-500 text-[9px]"\r
              >\r
                {label}\r
              </text>\r
            ) : null,\r
          )}\r
          <polygon\r
            points={\`\${x(0)},\${base} \${line} \${x(values.length - 1)},\${base}\`}\r
            className="fill-blue-600/15"\r
          />\r
          <polyline\r
            points={line}\r
            fill="none"\r
            strokeWidth={2}\r
            strokeLinejoin="round"\r
            className="stroke-blue-600"\r
          />\r
          {active !== null ? (\r
            <g>\r
              <line\r
                x1={x(active)}\r
                x2={x(active)}\r
                y1={PAD.top}\r
                y2={base}\r
                className="stroke-slate-400"\r
              />\r
              <circle\r
                cx={x(active)}\r
                cy={y(values[active] ?? 0)}\r
                r={4}\r
                strokeWidth={2}\r
                className="fill-blue-600 stroke-white"\r
              />\r
            </g>\r
          ) : null}\r
        </svg>\r
      </div>\r
      <p aria-live="polite" className="mt-1 h-4 text-xs text-slate-700 tabular-nums">\r
        {active !== null ? \`\${labels[active]} · \${format(values[active] ?? 0)}\` : ""}\r
      </p>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
          <tbody>\r
            {labels.map((label, index) => (\r
              <tr key={label}>\r
                <th scope="row" className="font-normal text-slate-600">\r
                  {label}\r
                </th>\r
                <td>{format(values[index] ?? 0)}</td>\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      </details>\r
    </figure>\r
  );\r
}\r
`;export{e as default};