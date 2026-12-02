var e=`import { useState } from "react";\r
import { CountUp } from "@/shared/ui/patterns/count-up/CountUp";\r
\r
const won = (unit: string) => (value: number) =>\r
  \`\${Math.round(value).toLocaleString("ko-KR")}\${unit}\`;\r
const STATS = [\r
  { label: "누적 가입자", to: 128400, format: won("명") },\r
  { label: "이번 달 주문", to: 3250, format: won("건") },\r
  { label: "재구매율", to: 42, format: won("%") },\r
];\r
\r
export function CountUpDemo() {\r
  const [run, setRun] = useState(0);\r
  return (\r
    <section className="w-full max-w-sm">\r
      <h2 className="mb-3 text-sm font-semibold text-slate-900">이번 달 성과</h2>\r
      <dl key={run} className="grid grid-cols-3 gap-2">\r
        {STATS.map((stat) => (\r
          <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-3">\r
            <dt className="text-xs text-slate-600">{stat.label}</dt>\r
            <dd className="mt-1 text-lg font-bold text-slate-900">\r
              <CountUp to={stat.to} format={stat.format} />\r
            </dd>\r
          </div>\r
        ))}\r
      </dl>\r
      <div className="mt-3">\r
        <button\r
          type="button"\r
          onClick={() => setRun((value) => value + 1)}\r
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"\r
        >\r
          다시 보기\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};