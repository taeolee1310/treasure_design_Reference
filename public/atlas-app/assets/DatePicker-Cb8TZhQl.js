var e=`import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";\r
\r
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;\r
const longDate = new Intl.DateTimeFormat("ko-KR", {\r
  year: "numeric",\r
  month: "long",\r
  day: "numeric",\r
  weekday: "short",\r
});\r
const monthTitle = new Intl.DateTimeFormat("ko-KR", { year: "numeric", month: "long" });\r
const defaultFormatDay = (date: Date) => longDate.format(date);\r
const defaultFormatMonth = (date: Date) => monthTitle.format(date);\r
\r
const sameDay = (a: Date, b: Date) =>\r
  a.getFullYear() === b.getFullYear() &&\r
  a.getMonth() === b.getMonth() &&\r
  a.getDate() === b.getDate();\r
const addDays = (date: Date, days: number) =>\r
  new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);\r
const addMonths = (date: Date, months: number) => {\r
  const target = new Date(date.getFullYear(), date.getMonth() + months, 1);\r
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();\r
  return new Date(target.getFullYear(), target.getMonth(), Math.min(date.getDate(), lastDay));\r
};\r
\r
/** Weeks of the month; days of other months are null so the grid keeps its shape. */\r
function monthWeeks(view: Date) {\r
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
  return Array.from({ length: cells.length / 7 }, (_, week) => cells.slice(week * 7, week * 7 + 7));\r
}\r
\r
export interface DatePickerProps {\r
  readonly label: string;\r
  readonly value: Date | null;\r
  readonly onChange: (date: Date) => void;\r
  /** Days before this cannot be picked. */\r
  readonly min?: Date;\r
  /** Marks today in the grid; pass a fixed date in tests and demos. */\r
  readonly today?: Date;\r
  readonly placeholder?: string;\r
  /** Column headers, Sunday first. */\r
  readonly weekdays?: readonly string[];\r
  readonly formatDay?: (date: Date) => string;\r
  readonly formatMonth?: (date: Date) => string;\r
}\r
\r
/**\r
 * Button that opens a month grid for picking one day (WAI-ARIA date picker dialog).\r
 *\r
 * Arrow keys move by day and week, Page Up/Down by month, Home/End to the week's\r
 * ends; Enter picks; Escape closes and returns focus to the button.\r
 */\r
export function DatePicker({\r
  label,\r
  value,\r
  onChange,\r
  min,\r
  today = new Date(),\r
  placeholder = "날짜를 고르세요",\r
  weekdays = WEEKDAYS,\r
  formatDay = defaultFormatDay,\r
  formatMonth = defaultFormatMonth,\r
}: DatePickerProps) {\r
  const id = useId();\r
  const buttonRef = useRef<HTMLButtonElement>(null);\r
  const gridRef = useRef<HTMLTableElement>(null);\r
  const [open, setOpen] = useState(false);\r
  const [focused, setFocused] = useState(value ?? today);\r
  // Only opening and keyboard moves pull focus into the grid; the month buttons keep it.\r
  const focusGridRef = useRef(false);\r
  const isDisabled = (date: Date) =>\r
    min ? date < new Date(min.getFullYear(), min.getMonth(), min.getDate()) : false;\r
\r
  useEffect(() => {\r
    if (!open || !focusGridRef.current) return;\r
    focusGridRef.current = false;\r
    gridRef.current?.querySelector<HTMLButtonElement>('button[tabindex="0"]')?.focus();\r
  }, [open, focused]);\r
\r
  function close() {\r
    setOpen(false);\r
    buttonRef.current?.focus();\r
  }\r
\r
  function pick(date: Date) {\r
    if (isDisabled(date)) return;\r
    onChange(date);\r
    close();\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLTableElement>) {\r
    const moves: Record<string, Date> = {\r
      ArrowLeft: addDays(focused, -1),\r
      ArrowRight: addDays(focused, 1),\r
      ArrowUp: addDays(focused, -7),\r
      ArrowDown: addDays(focused, 7),\r
      PageUp: addMonths(focused, -1),\r
      PageDown: addMonths(focused, 1),\r
      Home: addDays(focused, -focused.getDay()),\r
      End: addDays(focused, 6 - focused.getDay()),\r
    };\r
    const next = moves[event.key];\r
    if (next) {\r
      event.preventDefault();\r
      focusGridRef.current = true;\r
      setFocused(next);\r
    }\r
  }\r
\r
  return (\r
    <div className="relative">\r
      <span id={\`\${id}-label\`} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </span>\r
      <button\r
        ref={buttonRef}\r
        type="button"\r
        aria-haspopup="dialog"\r
        aria-expanded={open}\r
        aria-labelledby={\`\${id}-label \${id}-value\`}\r
        onClick={() => {\r
          focusGridRef.current = true;\r
          setFocused(value ?? today);\r
          setOpen((current) => !current);\r
        }}\r
        className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-left text-sm hover:bg-slate-50"\r
      >\r
        <span id={\`\${id}-value\`} className={value ? "text-slate-900" : "text-slate-400"}>\r
          {value ? formatDay(value) : placeholder}\r
        </span>\r
        <svg\r
          viewBox="0 0 20 20"\r
          fill="none"\r
          stroke="currentColor"\r
          strokeWidth="1.6"\r
          aria-hidden="true"\r
          className="size-4 text-slate-500"\r
        >\r
          <rect x="3" y="4.5" width="14" height="12.5" rx="2" />\r
          <path d="M3 8.5h14M7 2.5v4M13 2.5v4" strokeLinecap="round" />\r
        </svg>\r
      </button>\r
      {open ? (\r
        <div\r
          role="dialog"\r
          aria-label={\`\${label} 달력\`}\r
          onKeyDown={(event) => {\r
            if (event.key === "Escape") close();\r
          }}\r
          className="absolute top-full left-0 z-20 mt-1 w-72 rounded-xl border border-slate-200 bg-white p-3 shadow-lg"\r
        >\r
          <div className="flex items-center justify-between">\r
            <button\r
              type="button"\r
              aria-label="이전 달"\r
              onClick={() => setFocused(addMonths(focused, -1))}\r
              className="grid size-8 place-items-center rounded-md hover:bg-slate-100"\r
            >\r
              <span aria-hidden="true">‹</span>\r
            </button>\r
            <h2 aria-live="polite" className="text-sm font-semibold text-slate-900">\r
              {formatMonth(focused)}\r
            </h2>\r
            <button\r
              type="button"\r
              aria-label="다음 달"\r
              onClick={() => setFocused(addMonths(focused, 1))}\r
              className="grid size-8 place-items-center rounded-md hover:bg-slate-100"\r
            >\r
              <span aria-hidden="true">›</span>\r
            </button>\r
          </div>\r
          <table\r
            ref={gridRef}\r
            role="grid"\r
            aria-label={formatMonth(focused)}\r
            onKeyDown={handleKeyDown}\r
            className="mt-2 w-full table-fixed text-center text-sm"\r
          >\r
            <thead>\r
              <tr>\r
                {weekdays.map((day) => (\r
                  <th key={day} scope="col" className="pb-1 text-xs font-normal text-slate-500">\r
                    {day}\r
                  </th>\r
                ))}\r
              </tr>\r
            </thead>\r
            <tbody>\r
              {monthWeeks(focused).map((week, index) => (\r
                <tr key={index}>\r
                  {week.map((date, day) =>\r
                    date ? (\r
                      <td key={day} className="p-0.5">\r
                        <button\r
                          type="button"\r
                          tabIndex={sameDay(date, focused) ? 0 : -1}\r
                          aria-selected={value ? sameDay(date, value) : false}\r
                          aria-current={sameDay(date, today) ? "date" : undefined}\r
                          aria-disabled={isDisabled(date) || undefined}\r
                          aria-label={formatDay(date)}\r
                          onClick={() => pick(date)}\r
                          className="grid size-8 w-full place-items-center rounded-md text-slate-800 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none aria-[current=date]:font-bold aria-disabled:text-slate-300 aria-disabled:hover:bg-transparent aria-selected:bg-blue-600 aria-selected:text-white"\r
                        >\r
                          {date.getDate()}\r
                        </button>\r
                      </td>\r
                    ) : (\r
                      <td key={day} />\r
                    ),\r
                  )}\r
                </tr>\r
              ))}\r
            </tbody>\r
          </table>\r
        </div>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};