var e=`import { useId, useState } from "react";\r
\r
export interface RescheduleDay {\r
  readonly id: string;\r
  readonly label: string;\r
  /** Short chip text, e.g. "12 토". */\r
  readonly short: string;\r
  /** Extra charge for this day, e.g. weekend pricing. */\r
  readonly surcharge?: number;\r
  /** Times already taken on this day. */\r
  readonly taken: readonly string[];\r
}\r
\r
export interface Booking {\r
  readonly dayId: string;\r
  readonly time: string;\r
}\r
\r
export interface RescheduleLabels {\r
  readonly current: string;\r
  readonly day: string;\r
  readonly time: string;\r
  readonly currentSlot: string;\r
  readonly pick: string;\r
  /** From → to line, with the price change: (from, to, surcharge change) => string. */\r
  readonly change: (from: string, to: string, extra: number) => string;\r
  readonly confirm: (to: string) => string;\r
  readonly choose: string;\r
  readonly moved: (to: string) => string;\r
}\r
\r
export interface RescheduleProps {\r
  readonly days: readonly RescheduleDay[];\r
  readonly times: readonly string[];\r
  readonly booking: Booking;\r
  readonly labels: RescheduleLabels;\r
  readonly onConfirm?: (booking: Booking) => void;\r
}\r
\r
/**\r
 * Moves an existing booking to another slot. The current booking stays on screen and stays\r
 * booked until the new slot is confirmed; the change line shows from and to with any price\r
 * difference before the button, and the current slot is marked rather than offered.\r
 */\r
export function Reschedule({ days, times, booking: initial, labels, onConfirm }: RescheduleProps) {\r
  const id = useId();\r
  const [booking, setBooking] = useState(initial);\r
  const [dayId, setDayId] = useState(initial.dayId);\r
  const [time, setTime] = useState<string | null>(null);\r
  const [message, setMessage] = useState("");\r
  const dayOf = (target: string) => days.find((day) => day.id === target)!;\r
  const day = dayOf(dayId);\r
  const from = \`\${dayOf(booking.dayId).label} \${booking.time}\`;\r
  const to = time ? \`\${day.label} \${time}\` : "";\r
  const extra = (day.surcharge ?? 0) - (dayOf(booking.dayId).surcharge ?? 0);\r
\r
  return (\r
    <div className="space-y-2 text-sm">\r
      <p className="flex justify-between rounded-lg bg-slate-50 px-3 py-2">\r
        <span className="text-xs text-slate-500">{labels.current}</span>\r
        <span className="font-semibold text-slate-900 tabular-nums">{from}</span>\r
      </p>\r
\r
      <fieldset>\r
        <legend className="mb-1 text-xs text-slate-500">{labels.day}</legend>\r
        <div className="grid grid-cols-4 gap-1">\r
          {days.map((option) => (\r
            <label\r
              key={option.id}\r
              className="cursor-pointer rounded-md border border-slate-300 py-1 text-center text-xs has-checked:border-slate-900 has-checked:bg-slate-900 has-checked:text-white has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
            >\r
              <input\r
                type="radio"\r
                name={\`\${id}-day\`}\r
                checked={option.id === dayId}\r
                onChange={() => {\r
                  setDayId(option.id);\r
                  setTime(null);\r
                }}\r
                className="sr-only"\r
              />\r
              {option.short}\r
            </label>\r
          ))}\r
        </div>\r
      </fieldset>\r
\r
      <fieldset>\r
        <legend className="mb-1 text-xs text-slate-500">{labels.time}</legend>\r
        <div className="grid grid-cols-3 gap-1">\r
          {times.map((option) => {\r
            const isCurrent = dayId === booking.dayId && option === booking.time;\r
            const taken = day.taken.includes(option);\r
            return (\r
              <label\r
                key={option}\r
                className={\`relative rounded-md border py-1 text-center text-xs tabular-nums \${\r
                  isCurrent\r
                    ? "border-dashed border-slate-400 text-slate-500"\r
                    : taken\r
                      ? "border-slate-100 text-slate-300 line-through"\r
                      : "cursor-pointer border-slate-300 has-checked:border-blue-600 has-checked:bg-blue-50 has-checked:font-semibold has-checked:text-blue-700 has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
                }\`}\r
              >\r
                <input\r
                  type="radio"\r
                  name={\`\${id}-time\`}\r
                  disabled={isCurrent || taken}\r
                  checked={option === time}\r
                  onChange={() => {\r
                    setTime(option);\r
                    setMessage("");\r
                  }}\r
                  className="sr-only"\r
                />\r
                {option}\r
                {isCurrent ? <span className="text-[10px]"> · {labels.currentSlot}</span> : null}\r
              </label>\r
            );\r
          })}\r
        </div>\r
      </fieldset>\r
\r
      <p role="status" className="min-h-8 text-xs text-slate-700">\r
        {message || (time ? labels.change(from, to, extra) : labels.pick)}\r
      </p>\r
\r
      <button\r
        type="button"\r
        disabled={!time}\r
        onClick={() => {\r
          if (!time) return;\r
          const next = { dayId, time };\r
          setBooking(next);\r
          setTime(null);\r
          setMessage(labels.moved(to));\r
          onConfirm?.(next);\r
        }}\r
        className="w-full rounded-lg bg-slate-900 py-2 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"\r
      >\r
        {time ? labels.confirm(to) : labels.choose}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};