var e=`import { useState } from "react";\r
\r
export interface FareDay {\r
  /** ISO date, e.g. "2026-12-12". */\r
  readonly date: string;\r
  /** Lowest fare that day, or null when sold out. */\r
  readonly price: number | null;\r
}\r
\r
export interface FareCalendarLabels {\r
  /** Weekday names starting on Monday, e.g. ["월", "화", …]. */\r
  readonly weekdays: readonly string[];\r
  readonly previous: string;\r
  readonly next: string;\r
  readonly lowest: string;\r
  readonly soldOut: string;\r
  /** Short price for a cell, e.g. 84000 → "8.4만". */\r
  readonly shortPrice: (price: number) => string;\r
  /** Accessible name of a day, e.g. "12월 12일 토요일, 84,000원". */\r
  readonly dayName: (day: FareDay, weekday: number, isLowest: boolean) => string;\r
}\r
\r
export interface FareCalendarProps {\r
  /** Consecutive days starting on a Monday, a whole number of weeks. */\r
  readonly days: readonly FareDay[];\r
  readonly weeksPerPage?: number;\r
  readonly selected: string | null;\r
  readonly onSelect: (day: FareDay) => void;\r
  readonly labels: FareCalendarLabels;\r
}\r
\r
/**\r
 * Date picker that shows each day's lowest fare before anything is pressed, so people can\r
 * compare days at a glance. The cheapest day on the page is marked in words as well as\r
 * colour, sold-out days stay visible but disabled, and the arrows move a week at a time.\r
 */\r
export function FareCalendar({\r
  days,\r
  weeksPerPage = 2,\r
  selected,\r
  onSelect,\r
  labels,\r
}: FareCalendarProps) {\r
  const [firstWeek, setFirstWeek] = useState(0);\r
  const totalWeeks = Math.ceil(days.length / 7);\r
  const page = days.slice(firstWeek * 7, (firstWeek + weeksPerPage) * 7);\r
  const prices = page.flatMap((day) => (day.price === null ? [] : [day.price]));\r
  const lowest = prices.length > 0 ? Math.min(...prices) : null;\r
  const arrow =\r
    "grid size-7 place-items-center rounded-md text-slate-600 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:text-slate-300 disabled:hover:bg-transparent";\r
\r
  return (\r
    <div className="space-y-1.5 text-sm">\r
      <div className="flex items-center justify-between">\r
        <button\r
          type="button"\r
          aria-label={labels.previous}\r
          disabled={firstWeek === 0}\r
          onClick={() => setFirstWeek((week) => week - 1)}\r
          className={arrow}\r
        >\r
          <span aria-hidden="true">‹</span>\r
        </button>\r
        <p className="text-xs text-slate-500 tabular-nums">\r
          {page[0]?.date.slice(5).replace("-", ".")} –{" "}\r
          {page.at(-1)?.date.slice(5).replace("-", ".")}\r
        </p>\r
        <button\r
          type="button"\r
          aria-label={labels.next}\r
          disabled={firstWeek + weeksPerPage >= totalWeeks}\r
          onClick={() => setFirstWeek((week) => week + 1)}\r
          className={arrow}\r
        >\r
          <span aria-hidden="true">›</span>\r
        </button>\r
      </div>\r
      <div className="grid grid-cols-7 gap-1 text-center">\r
        {labels.weekdays.map((weekday, index) => (\r
          <span\r
            key={weekday}\r
            aria-hidden="true"\r
            className={\`text-[11px] \${index === 5 ? "text-blue-600" : index === 6 ? "text-rose-600" : "text-slate-500"}\`}\r
          >\r
            {weekday}\r
          </span>\r
        ))}\r
        {page.map((day, index) => {\r
          const weekday = index % 7;\r
          const isLowest = day.price !== null && day.price === lowest;\r
          const isSelected = day.date === selected;\r
          return (\r
            <button\r
              key={day.date}\r
              type="button"\r
              disabled={day.price === null}\r
              aria-pressed={isSelected}\r
              aria-label={labels.dayName(day, weekday, isLowest)}\r
              onClick={() => onSelect(day)}\r
              className={\`relative flex h-11 flex-col items-center justify-center rounded-md border text-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 focus-visible:outline-none \${isSelected ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 hover:border-slate-400"} disabled:border-slate-100 disabled:text-slate-300\`}\r
            >\r
              <span className="font-medium tabular-nums">{Number(day.date.slice(8))}</span>\r
              <span\r
                className={\`text-[10px] tabular-nums \${isSelected ? "text-white" : isLowest ? "font-semibold text-emerald-700" : "text-slate-500"}\`}\r
              >\r
                {day.price === null ? labels.soldOut : labels.shortPrice(day.price)}\r
              </span>\r
              {isLowest && (\r
                <span\r
                  aria-hidden="true"\r
                  className="absolute -top-1.5 rounded-sm bg-emerald-600 px-1 text-[9px] leading-3 text-white"\r
                >\r
                  {labels.lowest}\r
                </span>\r
              )}\r
            </button>\r
          );\r
        })}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};