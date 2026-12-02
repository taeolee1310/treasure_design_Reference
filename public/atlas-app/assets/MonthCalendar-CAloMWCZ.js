var e=`import { useState } from "react";\r
\r
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;\r
const monthTitle = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" });\r
const dayFormat = new Intl.DateTimeFormat("ko-KR", {\r
  month: "long",\r
  day: "numeric",\r
  weekday: "long",\r
});\r
\r
export interface CalendarEvent {\r
  readonly id: string;\r
  /** "YYYY-MM-DD" */\r
  readonly date: string;\r
  readonly title: string;\r
  readonly time?: string;\r
}\r
\r
export interface MonthCalendarProps {\r
  readonly month: Date;\r
  readonly events: readonly CalendarEvent[];\r
  readonly today?: Date;\r
  readonly emptyText?: string;\r
  readonly countLabel?: (count: number) => string;\r
  readonly weekdays?: readonly string[];\r
  readonly formatDay?: (date: Date) => string;\r
  readonly formatMonth?: (date: Date) => string;\r
}\r
\r
const key = (date: Date) =>\r
  \`\${date.getFullYear()}-\${String(date.getMonth() + 1).padStart(2, "0")}-\${String(date.getDate()).padStart(2, "0")}\`;\r
\r
/**\r
 * Month view for looking at a schedule. Days with events show dots; choosing a day\r
 * lists its events underneath. Each day button's name includes the number of events,\r
 * so the dots are not the only signal.\r
 */\r
export function MonthCalendar({\r
  month,\r
  events,\r
  today = new Date(),\r
  emptyText = "일정이 없어요",\r
  countLabel = (count) => \`일정 \${count}개\`,\r
  weekdays = WEEKDAYS,\r
  formatDay = (date) => dayFormat.format(date),\r
  formatMonth = (date) => monthTitle.format(date),\r
}: MonthCalendarProps) {\r
  const [view, setView] = useState(new Date(month.getFullYear(), month.getMonth(), 1));\r
  const [selected, setSelected] = useState(key(today));\r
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
  const dayEvents = events.filter((event) => event.date === selected);\r
\r
  return (\r
    <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-3">\r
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
          <span key={day}>{day}</span>\r
        ))}\r
      </div>\r
      <div className="mt-1 grid grid-cols-7 gap-0.5 text-sm">\r
        {cells.map((date, index) => {\r
          if (!date) return <span key={index} />;\r
          const count = events.filter((event) => event.date === key(date)).length;\r
          const isSelected = key(date) === selected;\r
          return (\r
            <button\r
              key={index}\r
              type="button"\r
              aria-pressed={isSelected}\r
              aria-current={key(date) === key(today) ? "date" : undefined}\r
              aria-label={\`\${formatDay(date)}\${count > 0 ? \`, \${countLabel(count)}\` : ""}\`}\r
              onClick={() => setSelected(key(date))}\r
              className="flex h-10 flex-col items-center justify-start rounded-md pt-1 text-slate-800 hover:bg-slate-100 aria-[current=date]:font-bold aria-pressed:bg-slate-900 aria-pressed:text-white"\r
            >\r
              {date.getDate()}\r
              <span aria-hidden="true" className="mt-1 flex gap-0.5">\r
                {Array.from({ length: Math.min(count, 3) }, (_, dot) => (\r
                  <span key={dot} className="size-1 rounded-full bg-blue-500" />\r
                ))}\r
              </span>\r
            </button>\r
          );\r
        })}\r
      </div>\r
      <ul aria-live="polite" className="mt-3 space-y-1 border-t border-slate-100 pt-2 text-sm">\r
        {dayEvents.map((event) => (\r
          <li key={event.id} className="flex gap-2">\r
            <span className="w-11 shrink-0 text-slate-500 tabular-nums">{event.time}</span>\r
            {event.title}\r
          </li>\r
        ))}\r
        {dayEvents.length === 0 ? <li className="text-slate-500">{emptyText}</li> : null}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};