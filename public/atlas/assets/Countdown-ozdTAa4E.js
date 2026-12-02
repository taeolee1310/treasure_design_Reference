var e=`import { useEffect, useState } from "react";\r
\r
export interface CountdownProps {\r
  /** The real end time; the countdown never restarts after it. */\r
  readonly endsAt: Date;\r
  /** Spoken and shown end time, e.g. "11월 30일 23:59". */\r
  readonly endLabel: string;\r
  readonly endedLabel?: string;\r
  readonly leftLabel?: string;\r
}\r
\r
function parts(ms: number) {\r
  const total = Math.max(0, Math.floor(ms / 1000));\r
  return {\r
    hours: Math.floor(total / 3600),\r
    minutes: Math.floor((total % 3600) / 60),\r
    seconds: total % 60,\r
  };\r
}\r
\r
const pad = (value: number) => String(value).padStart(2, "0");\r
\r
/**\r
 * Time left until a real end time, with the end time itself written next to it. It\r
 * stops at zero and says the offer ended instead of starting over, and the ticking\r
 * digits are hidden from screen readers, which get the end time once.\r
 */\r
export function Countdown({\r
  endsAt,\r
  endLabel,\r
  endedLabel = "할인이 끝났어요",\r
  leftLabel = "남은 시간",\r
}: CountdownProps) {\r
  const [now, setNow] = useState(() => Date.now());\r
  const left = endsAt.getTime() - now;\r
  const ended = left <= 0;\r
\r
  useEffect(() => {\r
    if (ended) return;\r
    const timer = window.setInterval(() => setNow(Date.now()), 1000);\r
    return () => window.clearInterval(timer);\r
  }, [ended]);\r
\r
  if (ended) {\r
    return (\r
      <p role="status" className="text-sm font-semibold text-slate-500">\r
        {endedLabel}\r
      </p>\r
    );\r
  }\r
  const { hours, minutes, seconds } = parts(left);\r
  return (\r
    <p className="flex flex-wrap items-baseline gap-2 text-sm text-slate-700">\r
      <span aria-hidden="true">{leftLabel}</span>\r
      <span aria-hidden="true" className="font-mono text-lg font-bold text-rose-600 tabular-nums">\r
        {pad(hours)}:{pad(minutes)}:{pad(seconds)}\r
      </span>\r
      <span className="text-xs text-slate-500">{endLabel} 종료</span>\r
    </p>\r
  );\r
}\r
`;export{e as default};