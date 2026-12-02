var e=`import { useState } from "react";\r
\r
export interface StayNight {\r
  /** ISO date of the night, e.g. "2026-12-12" for Saturday night. */\r
  readonly date: string;\r
  /** No room is left for this night. */\r
  readonly soldOut: boolean;\r
}\r
\r
export interface StayRange {\r
  readonly checkIn: number;\r
  readonly checkOut: number | null;\r
}\r
\r
export interface StayAvailabilityLabels {\r
  /** Weekday names starting on Monday. */\r
  readonly weekdays: readonly string[];\r
  readonly soldOut: string;\r
  readonly checkIn: string;\r
  readonly checkOut: string;\r
  readonly reset: string;\r
  /** Accessible name of a date, e.g. "12월 12일 토요일, 이 날 밤 매진". */\r
  readonly dayName: (night: StayNight, weekday: number) => string;\r
  /** Status line for the current step. */\r
  readonly status: (range: StayRange | null, lastCheckOut: number | null) => string;\r
}\r
\r
export interface StayAvailabilityProps {\r
  /** Consecutive dates starting on a Monday. */\r
  readonly nights: readonly StayNight[];\r
  readonly onChange?: (range: StayRange | null) => void;\r
  readonly labels: StayAvailabilityLabels;\r
}\r
\r
/**\r
 * Check-in/check-out picker that follows room inventory night by night. After a check-in\r
 * date is picked, only check-out dates reachable without crossing a sold-out night stay\r
 * enabled: a sold-out Saturday night still allows a Saturday check-out, but not Sunday.\r
 */\r
export function StayAvailability({ nights, onChange, labels }: StayAvailabilityProps) {\r
  const [range, setRange] = useState<StayRange | null>(null);\r
  const choosingCheckOut = range !== null && range.checkOut === null;\r
\r
  // Last date you can check out on when checking in on \`checkIn\`: the morning after the\r
  // first sold-out night, or the last date shown.\r
  function lastCheckOutFrom(checkIn: number) {\r
    let index = checkIn;\r
    while (index < nights.length - 1 && !nights[index]!.soldOut) index += 1;\r
    return index;\r
  }\r
  const lastCheckOut = choosingCheckOut ? lastCheckOutFrom(range.checkIn) : null;\r
\r
  function canCheckIn(index: number) {\r
    return !nights[index]!.soldOut && index < nights.length - 1;\r
  }\r
\r
  function isEnabled(index: number) {\r
    if (choosingCheckOut) return index > range.checkIn && index <= lastCheckOut!;\r
    return canCheckIn(index);\r
  }\r
\r
  function pick(index: number) {\r
    const next: StayRange = choosingCheckOut\r
      ? { checkIn: range.checkIn, checkOut: index }\r
      : { checkIn: index, checkOut: null };\r
    setRange(next);\r
    onChange?.(next);\r
  }\r
\r
  function reset() {\r
    setRange(null);\r
    onChange?.(null);\r
  }\r
\r
  return (\r
    <div className="space-y-2 text-sm">\r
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
        {nights.map((night, index) => {\r
          const isCheckIn = range?.checkIn === index;\r
          const isCheckOut = range?.checkOut === index;\r
          const isInside =\r
            range?.checkOut != null && index > range.checkIn && index < range.checkOut;\r
          const tone =\r
            isCheckIn || isCheckOut\r
              ? "border-slate-900 bg-slate-900 text-white"\r
              : isInside\r
                ? "border-slate-200 bg-slate-100"\r
                : "border-slate-200 hover:border-slate-400";\r
          return (\r
            <button\r
              key={night.date}\r
              type="button"\r
              disabled={!isEnabled(index) && !isCheckIn && !isCheckOut}\r
              aria-pressed={isCheckIn || isCheckOut}\r
              aria-label={labels.dayName(night, index % 7)}\r
              // Pressing a chosen end again starts over.\r
              onClick={() =>\r
                (isCheckIn && choosingCheckOut) || isCheckOut ? reset() : pick(index)\r
              }\r
              className={\`flex h-11 flex-col items-center justify-center rounded-md border text-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 focus-visible:outline-none disabled:border-slate-100 disabled:bg-white disabled:text-slate-300 \${tone}\`}\r
            >\r
              <span className="font-medium tabular-nums">{Number(night.date.slice(8))}</span>\r
              <span className="text-[10px] leading-3">\r
                {isCheckIn\r
                  ? labels.checkIn\r
                  : isCheckOut\r
                    ? labels.checkOut\r
                    : night.soldOut\r
                      ? labels.soldOut\r
                      : ""}\r
              </span>\r
            </button>\r
          );\r
        })}\r
      </div>\r
      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2">\r
        <p role="status" className="text-slate-700">\r
          {labels.status(range, lastCheckOut)}\r
        </p>\r
        <button\r
          type="button"\r
          disabled={range === null}\r
          onClick={reset}\r
          className="shrink-0 rounded-md px-2 py-1 text-xs text-slate-600 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:text-slate-300 disabled:hover:bg-transparent"\r
        >\r
          {labels.reset}\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};