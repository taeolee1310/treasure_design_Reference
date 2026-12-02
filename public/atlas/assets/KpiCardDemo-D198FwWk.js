var e=`import { useState } from "react";\r
import { KpiCard } from "@/shared/ui/patterns/kpi-card/KpiCard";\r
\r
const PERIODS = {\r
  week: {\r
    label: "이번 주",\r
    comparison: "지난주 대비",\r
    sales: { value: "1,240만 원", change: 0.12 },\r
    returns: { value: "2.1%", change: -0.08 },\r
  },\r
  month: {\r
    label: "이번 달",\r
    comparison: "지난달 대비",\r
    sales: { value: "4,870만 원", change: -0.03 },\r
    returns: { value: "2.4%", change: 0.05 },\r
  },\r
};\r
\r
const LABELS = {\r
  up: (percent: string) => \`\${percent} 증가\`,\r
  down: (percent: string) => \`\${percent} 감소\`,\r
  same: "변동 없음",\r
};\r
\r
export function KpiCardDemo() {\r
  const [period, setPeriod] = useState<keyof typeof PERIODS>("week");\r
  const current = PERIODS[period];\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">기간</legend>\r
        {(Object.keys(PERIODS) as (keyof typeof PERIODS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="kpi-period"\r
              className="sr-only"\r
              checked={period === id}\r
              onChange={() => setPeriod(id)}\r
            />\r
            {PERIODS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid grid-cols-2 gap-2">\r
        <KpiCard\r
          label="매출"\r
          {...current.sales}\r
          comparison={current.comparison}\r
          changeLabels={LABELS}\r
        />\r
        <KpiCard\r
          label="반품률"\r
          {...current.returns}\r
          comparison={current.comparison}\r
          goodWhen="down"\r
          changeLabels={LABELS}\r
        />\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};