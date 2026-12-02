var e=`import { useId, useRef, type PointerEvent } from "react";\r
\r
/** Inclusive index range of the brushed points. */\r
export type BrushRange = readonly [start: number, end: number];\r
\r
export interface ChartBrushingProps {\r
  readonly title: string;\r
  /** Axis labels, one per value, e.g. "1일" … "30일". */\r
  readonly labels: readonly string[];\r
  readonly values: readonly number[];\r
  readonly range: BrushRange | null;\r
  readonly onRangeChange: (range: BrushRange | null) => void;\r
  /** Labels of the keyboard controls under the chart, e.g. "시작일" and "종료일". */\r
  readonly startLabel: string;\r
  readonly endLabel: string;\r
  /** Text of the button that clears the selection, e.g. "전체 보기". */\r
  readonly clearLabel: string;\r
}\r
\r
const W = 320;\r
const H = 80;\r
const PAD = { top: 8, right: 8, bottom: 18, left: 8 };\r
\r
/**\r
 * Line chart where dragging across the plot selects a continuous interval. The interval is\r
 * shaded, the rest of the line is dimmed, and the range is reported to the parent so linked\r
 * views (lists, totals) can follow it. Two pickers under the chart set the same range from\r
 * the keyboard, and a clear button returns to the whole period.\r
 */\r
export function ChartBrushing({\r
  title,\r
  labels,\r
  values,\r
  range,\r
  onRangeChange,\r
  startLabel,\r
  endLabel,\r
  clearLabel,\r
}: ChartBrushingProps) {\r
  const id = useId();\r
  const anchorRef = useRef<number | null>(null);\r
  const last = Math.max(values.length - 1, 1);\r
  const top = Math.max(...values, 1) * 1.1;\r
  const x = (index: number) => PAD.left + (index / last) * (W - PAD.left - PAD.right);\r
  const y = (value: number) => PAD.top + (1 - value / top) * (H - PAD.top - PAD.bottom);\r
  const half = (W - PAD.left - PAD.right) / last / 2;\r
  const line = values.map((value, index) => \`\${index ? "L" : "M"}\${x(index)},\${y(value)}\`).join("");\r
  const area = \`\${line}L\${x(values.length - 1)},\${H - PAD.bottom}L\${x(0)},\${H - PAD.bottom}Z\`;\r
  const ticks = [0, Math.round(last / 2), last];\r
\r
  function indexAt(event: PointerEvent<SVGSVGElement>) {\r
    const box = event.currentTarget.getBoundingClientRect();\r
    const px = ((event.clientX - box.left) / box.width) * W;\r
    const ratio = (px - PAD.left) / (W - PAD.left - PAD.right);\r
    return Math.min(values.length - 1, Math.max(0, Math.round(ratio * last)));\r
  }\r
\r
  function extendTo(index: number) {\r
    const anchor = anchorRef.current;\r
    if (anchor === null) return;\r
    onRangeChange([Math.min(anchor, index), Math.max(anchor, index)]);\r
  }\r
\r
  function setStart(start: number) {\r
    onRangeChange([start, Math.max(start, range?.[1] ?? values.length - 1)]);\r
  }\r
\r
  function setEnd(end: number) {\r
    onRangeChange([Math.min(range?.[0] ?? 0, end), end]);\r
  }\r
\r
  const selectClass =\r
    "rounded-md border border-slate-300 bg-white px-1.5 py-1 text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none";\r
\r
  return (\r
    <figure className="space-y-2">\r
      <figcaption id={\`\${id}-title\`} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <svg\r
        viewBox={\`0 0 \${W} \${H}\`}\r
        aria-labelledby={\`\${id}-title\`}\r
        role="img"\r
        className="w-full cursor-crosshair touch-none select-none"\r
        onPointerDown={(event) => {\r
          event.currentTarget.setPointerCapture?.(event.pointerId);\r
          const index = indexAt(event);\r
          anchorRef.current = index;\r
          onRangeChange([index, index]);\r
        }}\r
        onPointerMove={(event) => extendTo(indexAt(event))}\r
        onPointerUp={() => {\r
          anchorRef.current = null;\r
        }}\r
        onPointerCancel={() => {\r
          anchorRef.current = null;\r
        }}\r
      >\r
        <path d={area} className="fill-blue-500/10" />\r
        {range && (\r
          <rect\r
            x={x(range[0]) - half}\r
            y={PAD.top - 4}\r
            width={x(range[1]) - x(range[0]) + half * 2}\r
            height={H - PAD.top - PAD.bottom + 4}\r
            className="fill-blue-500/15 stroke-blue-500"\r
            strokeWidth={1}\r
          />\r
        )}\r
        <path\r
          d={line}\r
          fill="none"\r
          strokeWidth={2}\r
          strokeLinejoin="round"\r
          className={range ? "stroke-slate-300" : "stroke-blue-600"}\r
        />\r
        {range && (\r
          <path\r
            d={values\r
              .slice(range[0], range[1] + 1)\r
              .map((value, offset) => \`\${offset ? "L" : "M"}\${x(range[0] + offset)},\${y(value)}\`)\r
              .join("")}\r
            fill="none"\r
            strokeWidth={2.5}\r
            strokeLinejoin="round"\r
            className="stroke-blue-600"\r
          />\r
        )}\r
        <line\r
          x1={PAD.left}\r
          x2={W - PAD.right}\r
          y1={H - PAD.bottom}\r
          y2={H - PAD.bottom}\r
          className="stroke-slate-200"\r
        />\r
        {ticks.map((index) => (\r
          <text\r
            key={index}\r
            x={x(index)}\r
            y={H - 4}\r
            textAnchor={index === 0 ? "start" : index === last ? "end" : "middle"}\r
            className="fill-slate-500 text-[10px]"\r
          >\r
            {labels[index]}\r
          </text>\r
        ))}\r
      </svg>\r
\r
      <div className="flex flex-wrap items-center gap-2 text-sm text-slate-600">\r
        <label className="flex items-center gap-1.5">\r
          {startLabel}\r
          <select\r
            value={range?.[0] ?? 0}\r
            onChange={(event) => setStart(Number(event.target.value))}\r
            className={selectClass}\r
          >\r
            {labels.map((label, index) => (\r
              <option key={label} value={index}>\r
                {label}\r
              </option>\r
            ))}\r
          </select>\r
        </label>\r
        <label className="flex items-center gap-1.5">\r
          {endLabel}\r
          <select\r
            value={range?.[1] ?? values.length - 1}\r
            onChange={(event) => setEnd(Number(event.target.value))}\r
            className={selectClass}\r
          >\r
            {labels.map((label, index) => (\r
              <option key={label} value={index}>\r
                {label}\r
              </option>\r
            ))}\r
          </select>\r
        </label>\r
        <button\r
          type="button"\r
          disabled={!range}\r
          onClick={() => onRangeChange(null)}\r
          className="ml-auto rounded-md px-2 py-1 text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:text-slate-300 disabled:hover:bg-transparent"\r
        >\r
          {clearLabel}\r
        </button>\r
      </div>\r
    </figure>\r
  );\r
}\r
`;export{e as default};