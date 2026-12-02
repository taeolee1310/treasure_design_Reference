var e=`import { useId, useState, type KeyboardEvent } from "react";\r
\r
export interface HeatmapProps {\r
  readonly title: string;\r
  readonly rows: readonly string[];\r
  readonly columns: readonly string[];\r
  /** values[row][column] */\r
  readonly values: readonly (readonly number[])[];\r
  /** Readout for one cell, e.g. "화 18시 · 42건". */\r
  readonly describe: (row: string, column: string, value: number) => string;\r
  readonly lowLabel?: string;\r
  readonly highLabel?: string;\r
  readonly tableLabel?: string;\r
}\r
\r
const STEPS = ["bg-blue-50", "bg-blue-200", "bg-blue-400", "bg-blue-600", "bg-blue-800"];\r
\r
/**\r
 * Grid whose cells are shaded by value, one hue from light (low) to dark (high), with\r
 * the scale shown under it. Pointer or arrow keys move a highlighted cell and its\r
 * readout; a table under the chart lists every number.\r
 */\r
export function Heatmap({\r
  title,\r
  rows,\r
  columns,\r
  values,\r
  describe,\r
  lowLabel = "적음",\r
  highLabel = "많음",\r
  tableLabel = "표로 보기",\r
}: HeatmapProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<readonly [number, number] | null>(null);\r
  const all = values.flat();\r
  const min = Math.min(...all);\r
  const max = Math.max(...all);\r
  const step = (value: number) =>\r
    STEPS[\r
      Math.min(STEPS.length - 1, Math.floor(((value - min) / (max - min || 1)) * STEPS.length))\r
    ];\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    const moves: Record<string, readonly [number, number]> = {\r
      ArrowUp: [-1, 0],\r
      ArrowDown: [1, 0],\r
      ArrowLeft: [0, -1],\r
      ArrowRight: [0, 1],\r
    };\r
    const move = moves[event.key];\r
    if (!move) return;\r
    event.preventDefault();\r
    setActive((current) =>\r
      current\r
        ? [\r
            Math.min(rows.length - 1, Math.max(0, current[0] + move[0])),\r
            Math.min(columns.length - 1, Math.max(0, current[1] + move[1])),\r
          ]\r
        : [0, 0],\r
    );\r
  }\r
\r
  const readout =\r
    active && values[active[0]]?.[active[1]] !== undefined\r
      ? describe(rows[active[0]] ?? "", columns[active[1]] ?? "", values[active[0]]![active[1]]!)\r
      : "";\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <div\r
        tabIndex={0}\r
        role="group"\r
        aria-label={\`\${title}, 화살표로 칸 이동\`}\r
        onKeyDown={handleKeyDown}\r
        onBlur={() => setActive(null)}\r
        onPointerLeave={() => setActive(null)}\r
        className="mt-3 grid gap-[2px] rounded text-[10px] text-slate-500 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        style={{ gridTemplateColumns: \`1.5rem repeat(\${columns.length}, minmax(0, 1fr))\` }}\r
      >\r
        <span />\r
        {columns.map((column) => (\r
          <span key={column} aria-hidden="true" className="text-center">\r
            {column}\r
          </span>\r
        ))}\r
        {rows.map((row, r) => (\r
          <div key={row} aria-hidden="true" className="contents">\r
            <span className="self-center">{row}</span>\r
            {columns.map((column, c) => {\r
              const on = active?.[0] === r && active[1] === c;\r
              return (\r
                <span\r
                  key={column}\r
                  onPointerEnter={() => setActive([r, c])}\r
                  className={\`h-6 rounded-[3px] \${step(values[r]?.[c] ?? min)} \${on ? "ring-2 ring-slate-900 ring-offset-1" : ""}\`}\r
                />\r
              );\r
            })}\r
          </div>\r
        ))}\r
      </div>\r
      <div className="mt-2 flex items-center justify-between gap-3 text-xs text-slate-600">\r
        <p aria-live="polite" className="h-4 text-slate-800">\r
          {readout}\r
        </p>\r
        <span aria-hidden="true" className="flex shrink-0 items-center gap-1">\r
          {lowLabel}\r
          {STEPS.map((tone) => (\r
            <span key={tone} className={\`size-2.5 rounded-sm \${tone}\`} />\r
          ))}\r
          {highLabel}\r
        </span>\r
      </div>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
          <thead>\r
            <tr className="text-slate-500">\r
              <th scope="col" className="font-normal" />\r
              {columns.map((column) => (\r
                <th key={column} scope="col" className="font-normal">\r
                  {column}\r
                </th>\r
              ))}\r
            </tr>\r
          </thead>\r
          <tbody>\r
            {rows.map((row, r) => (\r
              <tr key={row}>\r
                <th scope="row" className="font-normal text-slate-600">\r
                  {row}\r
                </th>\r
                {columns.map((column, c) => (\r
                  <td key={column}>{values[r]?.[c]}</td>\r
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