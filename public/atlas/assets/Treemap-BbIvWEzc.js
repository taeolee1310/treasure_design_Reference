var e=`import { useId, useState } from "react";\r
\r
export interface TreemapDatum {\r
  readonly label: string;\r
  readonly value: number;\r
}\r
\r
export interface TreemapProps {\r
  readonly title: string;\r
  readonly data: readonly TreemapDatum[];\r
  readonly format?: (value: number) => string;\r
  readonly tableLabel?: string;\r
}\r
\r
interface Rect {\r
  readonly index: number;\r
  readonly x: number;\r
  readonly y: number;\r
  readonly w: number;\r
  readonly h: number;\r
}\r
\r
const W = 300;\r
const H = 180;\r
const SHADES = [\r
  "fill-blue-800",\r
  "fill-blue-700",\r
  "fill-blue-600",\r
  "fill-blue-500",\r
  "fill-blue-400",\r
];\r
\r
/** Squarified layout: rows of rectangles whose aspect ratios stay close to 1. */\r
function squarify(values: readonly number[]): Rect[] {\r
  const total = values.reduce((sum, value) => sum + value, 0) || 1;\r
  const areas = values.map((value) => (value / total) * W * H);\r
  const rects: Rect[] = [];\r
  let x = 0;\r
  let y = 0;\r
  let w = W;\r
  let h = H;\r
  let row: number[] = [];\r
  const worst = (indices: readonly number[], side: number) => {\r
    const sizes = indices.map((index) => areas[index] ?? 0);\r
    const sum = sizes.reduce((a, b) => a + b, 0);\r
    return Math.max(\r
      ...sizes.map((size) =>\r
        Math.max((side * side * size) / (sum * sum), (sum * sum) / (side * side * size)),\r
      ),\r
    );\r
  };\r
  const place = (indices: readonly number[]) => {\r
    const sum = indices.reduce((a, index) => a + (areas[index] ?? 0), 0);\r
    if (w >= h) {\r
      const width = sum / h;\r
      let cy = y;\r
      for (const index of indices) {\r
        const height = (areas[index] ?? 0) / width;\r
        rects.push({ index, x, y: cy, w: width, h: height });\r
        cy += height;\r
      }\r
      x += width;\r
      w -= width;\r
    } else {\r
      const height = sum / w;\r
      let cx = x;\r
      for (const index of indices) {\r
        const width = (areas[index] ?? 0) / height;\r
        rects.push({ index, x: cx, y, w: width, h: height });\r
        cx += width;\r
      }\r
      y += height;\r
      h -= height;\r
    }\r
  };\r
  for (let index = 0; index < areas.length; index += 1) {\r
    const side = Math.min(w, h);\r
    if (row.length === 0 || worst([...row, index], side) <= worst(row, side)) {\r
      row.push(index);\r
    } else {\r
      place(row);\r
      row = [index];\r
    }\r
  }\r
  if (row.length > 0) place(row);\r
  return rects;\r
}\r
\r
/**\r
 * Nested-free treemap: one rectangle per item, its area proportional to the value, the\r
 * biggest first. Names and values are written inside rectangles large enough to hold\r
 * them; pointing at any rectangle reads it out, and a table lists every item.\r
 */\r
export function Treemap({\r
  title,\r
  data,\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  tableLabel = "표로 보기",\r
}: TreemapProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const sorted = [...data].sort((a, b) => b.value - a.value);\r
  const total = sorted.reduce((sum, datum) => sum + datum.value, 0) || 1;\r
  const rects = squarify(sorted.map((datum) => datum.value));\r
  const current = active === null ? null : sorted[active];\r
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
        {rects.map((rect) => {\r
          const datum = sorted[rect.index];\r
          if (!datum) return null;\r
          const roomy = rect.w > 56 && rect.h > 30;\r
          return (\r
            <g key={datum.label} onPointerEnter={() => setActive(rect.index)}>\r
              <rect\r
                x={rect.x + 1}\r
                y={rect.y + 1}\r
                width={Math.max(rect.w - 2, 0)}\r
                height={Math.max(rect.h - 2, 0)}\r
                rx={3}\r
                className={\`\${SHADES[Math.min(rect.index, SHADES.length - 1)]} \${active === rect.index ? "opacity-85" : ""}\`}\r
              />\r
              {roomy ? (\r
                <text\r
                  x={rect.x + 7}\r
                  y={rect.y + 16}\r
                  className="fill-white text-[11px] font-semibold"\r
                >\r
                  {datum.label}\r
                  <tspan x={rect.x + 7} dy={14} className="font-normal">\r
                    {format(datum.value)}\r
                  </tspan>\r
                </text>\r
              ) : null}\r
            </g>\r
          );\r
        })}\r
      </svg>\r
      <p aria-hidden="true" className="mt-1 h-4 text-xs text-slate-700 tabular-nums">\r
        {current\r
          ? \`\${current.label} · \${format(current.value)} (\${Math.round((current.value / total) * 100)}%)\`\r
          : ""}\r
      </p>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
          <tbody>\r
            {sorted.map((datum) => (\r
              <tr key={datum.label}>\r
                <th scope="row" className="font-normal text-slate-600">\r
                  {datum.label}\r
                </th>\r
                <td>{format(datum.value)}</td>\r
                <td>{Math.round((datum.value / total) * 100)}%</td>\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      </details>\r
    </figure>\r
  );\r
}\r
`;export{e as default};