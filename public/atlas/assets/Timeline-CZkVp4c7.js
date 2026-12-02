var e=`export interface TimelineEvent {\r
  readonly id: string;\r
  readonly title: string;\r
  /** When it happened, e.g. "11월 23일 14:10"; leave empty for steps still to come. */\r
  readonly time?: string;\r
  readonly description?: string;\r
}\r
\r
export interface TimelineProps {\r
  readonly label: string;\r
  readonly events: readonly TimelineEvent[];\r
  /** Index of the latest event that has happened. */\r
  readonly current: number;\r
  readonly upcomingLabel?: string;\r
}\r
\r
/**\r
 * Events in time order on a vertical line (delivery tracking, history). Past events are\r
 * filled, the latest one is marked aria-current="step", and steps still to come are\r
 * dimmed and say so in text.\r
 */\r
export function Timeline({ label, events, current, upcomingLabel = "예정" }: TimelineProps) {\r
  return (\r
    <ol aria-label={label} className="relative space-y-4 pl-6">\r
      <span\r
        aria-hidden="true"\r
        className="absolute top-1.5 bottom-1.5 left-[7px] w-0.5 bg-slate-200"\r
      />\r
      {events.map((event, index) => {\r
        const done = index <= current;\r
        return (\r
          <li\r
            key={event.id}\r
            aria-current={index === current ? "step" : undefined}\r
            className="relative"\r
          >\r
            <span\r
              aria-hidden="true"\r
              className={\`absolute top-1 -left-6 size-4 rounded-full border-2 \${\r
                index === current\r
                  ? "border-blue-600 bg-blue-600 ring-4 ring-blue-100"\r
                  : done\r
                    ? "border-blue-600 bg-white"\r
                    : "border-slate-300 bg-white"\r
              }\`}\r
            />\r
            <p\r
              className={\`text-sm \${index === current ? "font-semibold text-slate-900" : done ? "text-slate-800" : "text-slate-400"}\`}\r
            >\r
              {event.title}\r
            </p>\r
            <p className="text-xs text-slate-500">{done ? event.time : upcomingLabel}</p>\r
            {done && event.description ? (\r
              <p className="mt-0.5 text-xs text-slate-600">{event.description}</p>\r
            ) : null}\r
          </li>\r
        );\r
      })}\r
    </ol>\r
  );\r
}\r
`;export{e as default};