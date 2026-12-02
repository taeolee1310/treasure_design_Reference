var e=`import { useEffect, useRef, useState } from "react";\r
\r
import { DelayedSpinner } from "@/shared/ui/patterns/delayed-spinner/DelayedSpinner";\r
\r
const SPEEDS = [\r
  { label: "빠른 응답", seconds: "0.2초", ms: 200 },\r
  { label: "느린 응답", seconds: "2초", ms: 2000 },\r
] as const;\r
\r
export function DelayedSpinnerDemo() {\r
  const [loading, setLoading] = useState(false);\r
  const [result, setResult] = useState("");\r
  const timerRef = useRef(0);\r
\r
  useEffect(() => () => window.clearTimeout(timerRef.current), []);\r
\r
  function load(ms: number, seconds: string) {\r
    window.clearTimeout(timerRef.current);\r
    setLoading(true);\r
    timerRef.current = window.setTimeout(() => {\r
      setLoading(false);\r
      setResult(\`주문 내역을 불러왔어요 (\${seconds})\`);\r
    }, ms);\r
  }\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <div className="grid grid-cols-2 gap-2">\r
        {SPEEDS.map((speed) => (\r
          <button\r
            key={speed.label}\r
            type="button"\r
            onClick={() => load(speed.ms, speed.seconds)}\r
            className="rounded-lg border border-slate-300 bg-white py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"\r
          >\r
            {speed.label} <span className="text-slate-400">{speed.seconds}</span>\r
          </button>\r
        ))}\r
      </div>\r
      <div className="grid h-20 place-items-center rounded-xl border border-slate-200 bg-white text-sm text-slate-800">\r
        <DelayedSpinner loading={loading} label="불러오는 중" delayMs={400} minDurationMs={600}>\r
          {result || <span className="text-slate-400">버튼을 눌러 보세요</span>}\r
        </DelayedSpinner>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};