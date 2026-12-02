var e=`import { useState } from "react";\r
import { Confetti } from "@/shared/ui/patterns/confetti/Confetti";\r
\r
const GOAL = 30;\r
\r
export function ConfettiDemo() {\r
  const [days, setDays] = useState(29);\r
  const [burst, setBurst] = useState(0);\r
  const done = days >= GOAL;\r
\r
  return (\r
    <section className="relative w-72 overflow-hidden rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">30일 걷기</h3>\r
      <p className="mt-1 text-sm text-slate-600 tabular-nums">\r
        {days}/{GOAL}일\r
      </p>\r
      <progress\r
        value={days}\r
        max={GOAL}\r
        aria-label="걷기 목표"\r
        className="mt-2 h-2 w-full overflow-hidden rounded-full [&::-moz-progress-bar]:bg-emerald-500 [&::-webkit-progress-bar]:bg-slate-100 [&::-webkit-progress-value]:bg-emerald-500"\r
      />\r
      <p role="status" className="mt-3 h-5 text-sm font-semibold text-emerald-700">\r
        {done ? "목표를 달성했어요" : ""}\r
      </p>\r
      <button\r
        type="button"\r
        onClick={() => {\r
          if (done) {\r
            setDays(29);\r
          } else {\r
            setDays(GOAL);\r
            setBurst((value) => value + 1);\r
          }\r
        }}\r
        className="mt-3 w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
      >\r
        {done ? "처음부터" : "오늘 걷기 기록"}\r
      </button>\r
      <Confetti trigger={burst} />\r
    </section>\r
  );\r
}\r
`;export{e as default};