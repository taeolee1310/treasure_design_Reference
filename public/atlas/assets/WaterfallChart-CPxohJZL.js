var e=`import { useId, useState } from "react";\r
\r
export interface WaterfallStep {\r
  readonly label: string;\r
  /** Positive adds, negative subtracts. */\r
  readonly value: number;\r
}\r
\r
export interface WaterfallChartProps {\r
  readonly title: string;\r
  readonly start: WaterfallStep;\r
  readonly steps: readonly WaterfallStep[];\r
  /** Name of the final total bar, e.g. "순이익". */\r
  readonly endLabel: string;\r
  readonly format?: (value: number) => string;\r
  readonly legend?: { readonly up: string; readonly down: string; readonly total: string };\r
  readonly tableLabel?: string;\r
}\r
\r
const H = 150;\r
\r
/**\r
 * Waterfall: a starting total, then each increase or decrease as a floating bar from\r
 * the running total, ending in the result. Increases and decreases differ in colour and\r
 * sign; pointing at a bar reads its change and the running total.\r
 */\r
export function WaterfallChart({\r
  title,\r
  start,\r
  steps,\r
  endLabel,\r
  format = (value) => value.toLocaleString("ko-KR"),\r
  legend = { up: "늘어남", down: "줄어듦", total: "합계" },\r
  tableLabel = "표로 보기",\r
}: WaterfallChartProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const after = steps.map(\r
    (_, index) =>\r
      start.value + steps.slice(0, index + 1).reduce((sum, step) => sum + step.value, 0),\r
  );\r
  const end = after.at(-1) ?? start.value;\r
  const bars = [\r
    { label: start.label, from: 0, to: start.value, kind: "total" as const, change: start.value },\r
    ...steps.map((step, index) => ({\r
      label: step.label,\r
      from: index === 0 ? start.value : (after[index - 1] ?? 0),\r
      to: after[index] ?? 0,\r
      kind: step.value >= 0 ? ("up" as const) : ("down" as const),\r
      change: step.value,\r
    })),\r
    { label: endLabel, from: 0, to: end, kind: "total" as const, change: end },\r
  ];\r
  const top = Math.max(...bars.map((bar) => Math.max(bar.from, bar.to)), 1);\r
  const y = (value: number) => H - (value / top) * (H - 16);\r
  const tone = { up: "bg-blue-600", down: "bg-orange-500", total: "bg-slate-600" };\r
  const current = active === null ? null : bars[active];\r
  const signed = (value: number) =>\r
    \`\${value > 0 ? "+" : value < 0 ? "−" : ""}\${format(Math.abs(value))}\`;\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <ul className="mt-2 flex gap-3 text-xs text-slate-600">\r
        {(["up", "down", "total"] as const).map((kind) => (\r
          <li key={kind} className="flex items-center gap-1">\r
            <span aria-hidden="true" className={\`size-2.5 rounded-sm \${tone[kind]}\`} />\r
            {legend[kind]}\r
          </li>\r
        ))}\r
      </ul>\r
      <div\r
        aria-hidden="true"\r
        className="relative mt-2 flex gap-1 border-b border-slate-300"\r
        style={{ height: H }}\r
        onPointerLeave={() => setActive(null)}\r
      >\r
        {bars.map((bar, index) => {\r
          const high = Math.max(bar.from, bar.to);\r
          const low = Math.min(bar.from, bar.to);\r
          return (\r
            <span\r
              key={bar.label}\r
              className="relative flex-1"\r
              onPointerEnter={() => setActive(index)}\r
            >\r
              <span\r
                className={\`absolute inset-x-0.5 rounded-sm \${tone[bar.kind]} \${active === index ? "brightness-110" : ""}\`}\r
                style={{ top: y(high), height: Math.max(y(low) - y(high), 2) }}\r
              />\r
              <span\r
                className="absolute inset-x-0 text-center text-[10px] text-slate-700 tabular-nums"\r
                style={{ top: y(high) - 14 }}\r
              >\r
                {bar.kind === "total" ? format(bar.to) : signed(bar.change)}\r
              </span>\r
            </span>\r
          );\r
        })}\r
      </div>\r
      <div aria-hidden="true" className="flex gap-1 text-[10px] text-slate-500">\r
        {bars.map((bar) => (\r
          <span key={bar.label} className="flex-1 truncate text-center">\r
            {bar.label}\r
          </span>\r
        ))}\r
      </div>\r
      <p aria-hidden="true" className="mt-1 h-4 text-xs text-slate-700 tabular-nums">\r
        {current\r
          ? current.kind === "total"\r
            ? \`\${current.label} \${format(current.to)}\`\r
            : \`\${current.label} \${signed(current.change)} → \${format(current.to)}\`\r
          : ""}\r
      </p>\r
      <details className="mt-1 text-xs">\r
        <summary className="cursor-pointer text-slate-600">{tableLabel}</summary>\r
        <table className="mt-2 w-full text-left tabular-nums">\r
          <tbody>\r
            {bars.map((bar) => (\r
              <tr key={bar.label}>\r
                <th scope="row" className="font-normal text-slate-600">\r
                  {bar.label}\r
                </th>\r
                <td>{bar.kind === "total" ? format(bar.to) : signed(bar.change)}</td>\r
                <td>{format(bar.to)}</td>\r
              </tr>\r
            ))}\r
          </tbody>\r
        </table>\r
      </details>\r
    </figure>\r
  );\r
}\r
`;export{e as default};