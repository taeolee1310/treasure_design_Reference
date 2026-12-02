var e=`import { useId, useState } from "react";\r
\r
export interface ZoneCity {\r
  /** IANA time zone, e.g. "America/New_York". */\r
  readonly zone: string;\r
  readonly label: string;\r
}\r
\r
export interface LocalTime {\r
  readonly year: number;\r
  readonly month: number;\r
  readonly day: number;\r
  /** 0 = Sunday. */\r
  readonly weekday: number;\r
  readonly minutes: number;\r
}\r
\r
export interface TimeZoneConverterLabels {\r
  readonly date: string;\r
  /** Name of the time slider, e.g. (city) => \`\${city} 시간\`. */\r
  readonly time: (city: string) => string;\r
  readonly dateText: (time: LocalTime) => string;\r
  readonly previousDay: string;\r
  readonly nextDay: string;\r
  readonly outsideHours: string;\r
  /** Gap from the base city in hours, e.g. -14 => "14시간 늦음". */\r
  readonly gap: (hours: number) => string;\r
}\r
\r
export interface TimeZoneConverterProps {\r
  readonly base: ZoneCity;\r
  readonly cities: readonly ZoneCity[];\r
  /** "YYYY-MM-DD" in the base city. */\r
  readonly initialDate: string;\r
  /** Minutes after midnight in the base city. */\r
  readonly initialMinutes: number;\r
  /** Working hours as [start, end) in hours, e.g. [9, 18]. */\r
  readonly workHours?: readonly [number, number];\r
  readonly labels: TimeZoneConverterLabels;\r
}\r
\r
const STEP = 30;\r
\r
function localTime(instant: number, zone: string): LocalTime {\r
  const parts = Object.fromEntries(\r
    new Intl.DateTimeFormat("en-US", {\r
      timeZone: zone,\r
      year: "numeric",\r
      month: "numeric",\r
      day: "numeric",\r
      hour: "numeric",\r
      minute: "numeric",\r
      hourCycle: "h23",\r
    })\r
      .formatToParts(instant)\r
      .map((part) => [part.type, Number(part.value)]),\r
  ) as Record<string, number>;\r
  const { year = 0, month = 1, day = 1, hour = 0, minute = 0 } = parts;\r
  return {\r
    year,\r
    month,\r
    day,\r
    weekday: new Date(Date.UTC(year, month - 1, day)).getUTCDay(),\r
    minutes: hour * 60 + minute,\r
  };\r
}\r
\r
/** Wall-clock time as if it were UTC, for comparing days and gaps between zones. */\r
function asUtc(time: LocalTime) {\r
  return Date.UTC(time.year, time.month - 1, time.day) + time.minutes * 60_000;\r
}\r
\r
/** The instant when the clock in \`zone\` shows this date and time; follows daylight saving. */\r
export function instantAt(date: string, minutes: number, zone: string) {\r
  const [year = 0, month = 1, day = 1] = date.split("-").map(Number);\r
  const wall = Date.UTC(year, month - 1, day) + minutes * 60_000;\r
  let instant = wall;\r
  for (let pass = 0; pass < 2; pass += 1) {\r
    instant = wall - (asUtc(localTime(instant, zone)) - instant);\r
  }\r
  return instant;\r
}\r
\r
export function clock(minutes: number) {\r
  return \`\${String(Math.floor(minutes / 60)).padStart(2, "0")}:\${String(minutes % 60).padStart(2, "0")}\`;\r
}\r
\r
/**\r
 * Time picker for one city that shows the same moment in other cities as the slider moves.\r
 * Each city says when the date differs from the base city and when the time falls outside\r
 * working hours, and the gap follows daylight saving for the chosen date.\r
 */\r
export function TimeZoneConverter({\r
  base,\r
  cities,\r
  initialDate,\r
  initialMinutes,\r
  workHours = [9, 18],\r
  labels,\r
}: TimeZoneConverterProps) {\r
  const id = useId();\r
  const [date, setDate] = useState(initialDate);\r
  const [minutes, setMinutes] = useState(initialMinutes);\r
  const instant = instantAt(date, minutes, base.zone);\r
  const baseTime = localTime(instant, base.zone);\r
  const working = (time: LocalTime) =>\r
    time.minutes >= workHours[0] * 60 && time.minutes < workHours[1] * 60;\r
\r
  return (\r
    <div className="space-y-3 text-sm">\r
      <div className="flex items-end gap-3">\r
        <label className="grid gap-1 text-xs text-slate-500">\r
          {labels.date}\r
          <input\r
            type="date"\r
            value={date}\r
            onChange={(event) => event.target.value && setDate(event.target.value)}\r
            className="rounded-md border border-slate-300 px-2 py-1 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
          />\r
        </label>\r
        <output\r
          htmlFor={\`\${id}-time\`}\r
          className="pb-1 text-lg font-semibold text-slate-900 tabular-nums"\r
        >\r
          {base.label} {clock(minutes)}\r
        </output>\r
      </div>\r
      <input\r
        id={\`\${id}-time\`}\r
        type="range"\r
        min={0}\r
        max={24 * 60 - STEP}\r
        step={STEP}\r
        value={minutes}\r
        aria-label={labels.time(base.label)}\r
        aria-valuetext={\`\${base.label} \${clock(minutes)}\`}\r
        onChange={(event) => setMinutes(Number(event.target.value))}\r
        className="w-full accent-slate-900"\r
      />\r
      <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">\r
        {cities.map((city) => {\r
          const time = localTime(instant, city.zone);\r
          const days = Math.round(\r
            (Date.UTC(time.year, time.month - 1, time.day) -\r
              Date.UTC(baseTime.year, baseTime.month - 1, baseTime.day)) /\r
              86_400_000,\r
          );\r
          const gap = (asUtc(time) - asUtc(baseTime)) / 3_600_000;\r
          return (\r
            <li key={city.zone} className="flex items-center justify-between gap-2 px-3 py-2">\r
              <span>\r
                <span className="font-medium text-slate-900">{city.label}</span>{" "}\r
                <span className="text-xs text-slate-500">{labels.gap(gap)}</span>\r
              </span>\r
              <span className="text-right">\r
                <span className="block font-semibold text-slate-900 tabular-nums">\r
                  {clock(time.minutes)}\r
                </span>\r
                <span className="block text-xs text-slate-500">\r
                  {labels.dateText(time)}\r
                  {days < 0 ? \` · \${labels.previousDay}\` : days > 0 ? \` · \${labels.nextDay}\` : ""}\r
                  {working(time) ? (\r
                    ""\r
                  ) : (\r
                    <span className="text-amber-700"> · {labels.outsideHours}</span>\r
                  )}\r
                </span>\r
              </span>\r
            </li>\r
          );\r
        })}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};