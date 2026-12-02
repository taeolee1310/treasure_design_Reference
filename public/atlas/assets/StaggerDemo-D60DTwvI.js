var e=`import { useState } from "react";\r
import { Stagger } from "@/shared/ui/patterns/stagger/Stagger";\r
\r
const ALERTS = [\r
  "택배가 도착했어요",\r
  "새 댓글이 달렸어요",\r
  "결제가 완료됐어요",\r
  "친구가 초대했어요",\r
];\r
const GAPS = [60, 150];\r
\r
export function StaggerDemo() {\r
  const [loads, setLoads] = useState(0);\r
  const [gap, setGap] = useState(GAPS[0]!);\r
\r
  return (\r
    <section className="w-full max-w-xs">\r
      <div className="flex items-center justify-between gap-2">\r
        <fieldset className="flex gap-1 text-xs">\r
          <legend className="sr-only">간격</legend>\r
          {GAPS.map((value) => (\r
            <label\r
              key={value}\r
              className="cursor-pointer rounded-md border border-slate-200 px-2 py-1 has-checked:border-slate-900 has-checked:font-semibold"\r
            >\r
              <input\r
                type="radio"\r
                name="stagger-gap"\r
                className="sr-only"\r
                checked={gap === value}\r
                onChange={() => setGap(value)}\r
              />\r
              {value}ms\r
            </label>\r
          ))}\r
        </fieldset>\r
        <button\r
          type="button"\r
          onClick={() => setLoads((value) => value + 1)}\r
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white"\r
        >\r
          알림 불러오기\r
        </button>\r
      </div>\r
      <div className="mt-3 min-h-48 rounded-2xl bg-slate-100 p-3">\r
        {loads > 0 ? (\r
          <Stagger key={loads} gap={gap} label="알림">\r
            {ALERTS.map((alert) => (\r
              <p\r
                key={alert}\r
                className="rounded-lg bg-white px-3 py-2 text-sm text-slate-800 shadow-sm"\r
              >\r
                {alert}\r
              </p>\r
            ))}\r
          </Stagger>\r
        ) : null}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};