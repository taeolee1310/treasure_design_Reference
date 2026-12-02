var e=`import { useEffect, useRef } from "react";\r
\r
export interface StreakDay {\r
  readonly label: string;\r
  readonly done: boolean;\r
}\r
\r
export interface StreakProps {\r
  readonly count: number;\r
  readonly days: readonly StreakDay[];\r
  /** e.g. (count) => \`\${count}일 연속\`. */\r
  readonly countLabel: (count: number) => string;\r
  readonly doneLabel?: string;\r
  readonly missedLabel?: string;\r
}\r
\r
/**\r
 * Days-in-a-row counter with this week's days marked. The number pops once when it\r
 * grows (not for reduced motion), and each day has a text state, so the week reads\r
 * without the colors.\r
 */\r
export function Streak({\r
  count,\r
  days,\r
  countLabel,\r
  doneLabel = "기록함",\r
  missedLabel = "기록 없음",\r
}: StreakProps) {\r
  const numberRef = useRef<HTMLSpanElement>(null);\r
  const previous = useRef(count);\r
\r
  useEffect(() => {\r
    if (\r
      count > previous.current &&\r
      !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches\r
    ) {\r
      numberRef.current?.animate?.(\r
        [{ transform: "scale(1)" }, { transform: "scale(1.25)" }, { transform: "scale(1)" }],\r
        { duration: 400, easing: "ease-out" },\r
      );\r
    }\r
    previous.current = count;\r
  }, [count]);\r
\r
  return (\r
    <section className="rounded-2xl bg-white p-4">\r
      <p aria-live="polite" className="text-2xl font-bold text-slate-900">\r
        <span ref={numberRef} className="inline-block">\r
          {countLabel(count)}\r
        </span>\r
      </p>\r
      <ol className="mt-3 grid grid-cols-7 gap-1 text-center text-xs text-slate-600">\r
        {days.map((day) => (\r
          <li key={day.label} className="grid justify-items-center gap-1">\r
            <span\r
              aria-hidden="true"\r
              className={\`size-7 rounded-full \${day.done ? "bg-orange-500" : "border-2 border-dashed border-slate-300"}\`}\r
            />\r
            {day.label}\r
            <span className="sr-only">{day.done ? doneLabel : missedLabel}</span>\r
          </li>\r
        ))}\r
      </ol>\r
    </section>\r
  );\r
}\r
`;export{e as default};