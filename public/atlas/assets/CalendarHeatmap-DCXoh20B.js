var e=`import { useId, useState, type KeyboardEvent } from "react";\r
\r
export interface CalendarHeatmapProps {\r
  readonly title: string;\r
  /** Values for day 1, 2, 3… of the month. */\r
  readonly values: readonly number[];\r
  /** Day of the week the 1st falls on, 0 = Monday … 6 = Sunday. */\r
  readonly firstWeekday: number;\r
  readonly weekdays?: readonly string[];\r
  readonly describe: (day: number, value: number) => string;\r
  readonly lowLabel?: string;\r
  readonly highLabel?: string;\r
}\r
\r
const STEPS = [\r
  "bg-slate-100",\r
  "bg-emerald-200",\r
  "bg-emerald-400",\r
  "bg-emerald-600",\r
  "bg-emerald-800",\r
];\r
\r
/**\r
 * A month laid out as a calendar (weeks as columns, weekdays as rows) with each day\r
 * shaded by its value, so habits and weekly rhythms show. Days with no value stay grey.\r
 * Pointer or arrow keys move between days and read the value.\r
 */\r
export function CalendarHeatmap({\r
  title,\r
  values,\r
  firstWeekday,\r
  weekdays = ["월", "화", "수", "목", "금", "토", "일"],\r
  describe,\r
  lowLabel = "적음",\r
  highLabel = "많음",\r
}: CalendarHeatmapProps) {\r
  const id = useId();\r
  const [active, setActive] = useState<number | null>(null);\r
  const max = Math.max(...values, 1);\r
  const weeks = Math.ceil((firstWeekday + values.length) / 7);\r
  const step = (value: number) =>\r
    value <= 0 ? STEPS[0] : STEPS[Math.min(4, 1 + Math.floor((value / max) * 3.999))];\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    const moves: Record<string, number> = {\r
      ArrowUp: -1,\r
      ArrowDown: 1,\r
      ArrowLeft: -7,\r
      ArrowRight: 7,\r
    };\r
    const move = moves[event.key];\r
    if (move === undefined) return;\r
    event.preventDefault();\r
    setActive((current) =>\r
      current === null ? 0 : Math.min(values.length - 1, Math.max(0, current + move)),\r
    );\r
  }\r
\r
  return (\r
    <figure aria-labelledby={id}>\r
      <figcaption id={id} className="text-sm font-semibold text-slate-900">\r
        {title}\r
      </figcaption>\r
      <div className="mt-3 flex gap-2 text-[10px] text-slate-500">\r
        <div aria-hidden="true" className="grid grid-rows-7 gap-[3px]">\r
          {weekdays.map((day) => (\r
            <span key={day} className="flex h-4 items-center">\r
              {day}\r
            </span>\r
          ))}\r
        </div>\r
        <div\r
          tabIndex={0}\r
          role="group"\r
          aria-label={\`\${title}, 화살표로 날짜 이동\`}\r
          onKeyDown={handleKeyDown}\r
          onBlur={() => setActive(null)}\r
          onPointerLeave={() => setActive(null)}\r
          className="grid grid-flow-col grid-rows-7 gap-[3px] rounded focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          style={{ gridTemplateColumns: \`repeat(\${weeks}, 1rem)\` }}\r
        >\r
          {Array.from({ length: weeks * 7 }, (_, cell) => {\r
            const day = cell - firstWeekday;\r
            const value = values[day];\r
            if (day < 0 || value === undefined) return <span key={cell} aria-hidden="true" />;\r
            return (\r
              <span\r
                key={cell}\r
                aria-hidden="true"\r
                onPointerEnter={() => setActive(day)}\r
                className={\`size-4 rounded-[3px] \${step(value)} \${active === day ? "ring-2 ring-slate-900 ring-offset-1" : ""}\`}\r
              />\r
            );\r
          })}\r
        </div>\r
      </div>\r
      <div className="mt-2 flex items-center justify-between gap-3 text-xs text-slate-600">\r
        <p aria-live="polite" className="h-4 text-slate-800">\r
          {active !== null ? describe(active + 1, values[active] ?? 0) : ""}\r
        </p>\r
        <span aria-hidden="true" className="flex shrink-0 items-center gap-1">\r
          {lowLabel}\r
          {STEPS.map((tone) => (\r
            <span key={tone} className={\`size-2.5 rounded-sm \${tone}\`} />\r
          ))}\r
          {highLabel}\r
        </span>\r
      </div>\r
    </figure>\r
  );\r
}\r
`;export{e as default};