var e=`import { useState } from "react";\r
\r
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;\r
const monthTitle = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" });\r
const dayFormat = new Intl.DateTimeFormat("ko-KR", {\r
  month: "long",\r
  day: "numeric",\r
  weekday: "short",\r
});\r
\r
const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());\r
const sameDay = (a: Date, b: Date) => startOfDay(a).getTime() === startOfDay(b).getTime();\r
\r
function monthCells(view: Date) {\r
  const first = new Date(view.getFullYear(), view.getMonth(), 1);\r
  const days = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();\r
  const cells: (Date | null)[] = [\r
    ...Array.from({ length: first.getDay() }, () => null),\r
    ...Array.from(\r
      { length: days },\r
      (_, index) => new Date(view.getFullYear(), view.getMonth(), index + 1),\r
    ),\r
  ];\r
  while (cells.length % 7 !== 0) cells.push(null);\r
  return cells;\r
}\r
\r
export interface DateRange {\r
  readonly start: Date | null;\r
  readonly end: Date | null;\r
}\r
\r
export interface DateRangePickerProps {\r
  readonly value: DateRange;\r
  readonly onChange: (range: DateRange) => void;\r
  /** First month shown. */\r
  readonly month: Date;\r
  /** Days before this cannot be picked (e.g. today). */\r
  readonly min?: Date;\r
  readonly startLabel?: string;\r
  readonly endLabel?: string;\r
  readonly insideLabel?: string;\r
  readonly weekdays?: readonly string[];\r
  readonly formatDay?: (date: Date) => string;\r
  readonly formatMonth?: (date: Date) => string;\r
}\r
\r
/**\r
 * Month grid for picking a start and an end day (check-in and check-out).\r
 *\r
 * The first click sets the start, the second the end; a click before the start starts\r
 * over. While choosing the end, hovering previews the range. Each day's name says\r
 * whether it is the start, the end or inside the range.\r
 */\r
export function DateRangePicker({\r
  value,\r
  onChange,\r
  month,\r
  min,\r
  startLabel = "시작",\r
  endLabel = "종료",\r
  insideLabel = "선택 기간",\r
  weekdays = WEEKDAYS,\r
  formatDay = (date) => dayFormat.format(date),\r
  formatMonth = (date) => monthTitle.format(date),\r
}: DateRangePickerProps) {\r
  const [view, setView] = useState(new Date(month.getFullYear(), month.getMonth(), 1));\r
  const [hover, setHover] = useState<Date | null>(null);\r
  const { start, end } = value;\r
  const previewEnd = end ?? (start && hover && hover > start ? hover : null);\r
\r
  function pick(date: Date) {\r
    if (!start || end || date <= start) onChange({ start: date, end: null });\r
    else onChange({ start, end: date });\r
  }\r
\r
  return (\r
    <div className="w-72 rounded-xl border border-slate-200 bg-white p-3">\r
      <div className="flex items-center justify-between">\r
        <button\r
          type="button"\r
          aria-label="이전 달"\r
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}\r
          className="grid size-8 place-items-center rounded-md hover:bg-slate-100"\r
        >\r
          <span aria-hidden="true">‹</span>\r
        </button>\r
        <h3 aria-live="polite" className="text-sm font-semibold text-slate-900">\r
          {formatMonth(view)}\r
        </h3>\r
        <button\r
          type="button"\r
          aria-label="다음 달"\r
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1))}\r
          className="grid size-8 place-items-center rounded-md hover:bg-slate-100"\r
        >\r
          <span aria-hidden="true">›</span>\r
        </button>\r
      </div>\r
      <div className="mt-2 grid grid-cols-7 text-center text-xs text-slate-500" aria-hidden="true">\r
        {weekdays.map((day) => (\r
          <span key={day} className="pb-1">\r
            {day}\r
          </span>\r
        ))}\r
      </div>\r
      <div className="grid grid-cols-7 gap-y-0.5 text-sm" onMouseLeave={() => setHover(null)}>\r
        {monthCells(view).map((date, index) => {\r
          if (!date) return <span key={index} />;\r
          const disabled = min ? date < startOfDay(min) : false;\r
          const isStart = start ? sameDay(date, start) : false;\r
          const isEnd = previewEnd ? sameDay(date, previewEnd) : false;\r
          const inside = start && previewEnd ? date > start && date < previewEnd : false;\r
          const role = isStart\r
            ? \`, \${startLabel}\`\r
            : isEnd && end\r
              ? \`, \${endLabel}\`\r
              : inside && end\r
                ? \`, \${insideLabel}\`\r
                : "";\r
          return (\r
            <button\r
              key={index}\r
              type="button"\r
              disabled={disabled}\r
              aria-pressed={isStart || (isEnd && end !== null)}\r
              aria-label={\`\${formatDay(date)}\${role}\`}\r
              onClick={() => pick(date)}\r
              onMouseEnter={() => setHover(date)}\r
              onFocus={() => setHover(date)}\r
              className={\`h-8 text-slate-800 disabled:text-slate-300 \${\r
                isStart || isEnd\r
                  ? "rounded-md bg-blue-600 font-semibold text-white"\r
                  : inside\r
                    ? "bg-blue-50 text-blue-900"\r
                    : "rounded-md hover:bg-slate-100"\r
              }\`}\r
            >\r
              {date.getDate()}\r
            </button>\r
          );\r
        })}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};