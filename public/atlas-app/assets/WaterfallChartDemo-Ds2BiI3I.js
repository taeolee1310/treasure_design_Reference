var e=`import { useState } from "react";\r
import { WaterfallChart } from "@/shared/ui/patterns/waterfall-chart/WaterfallChart";\r
\r
const MONTHS = {\r
  october: { label: "10월", sales: 1000, steps: [-420, -300, -220, 20] },\r
  november: { label: "11월", sales: 1200, steps: [-480, -300, -150, 60] },\r
};\r
const STEPS = ["원가", "인건비", "광고", "기타 수익"];\r
\r
export function WaterfallChartDemo() {\r
  const [month, setMonth] = useState<keyof typeof MONTHS>("november");\r
  const current = MONTHS[month];\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">달</legend>\r
        {(Object.keys(MONTHS) as (keyof typeof MONTHS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="waterfall-month"\r
              className="sr-only"\r
              checked={month === id}\r
              onChange={() => setMonth(id)}\r
            />\r
            {MONTHS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <WaterfallChart\r
        title={\`\${current.label} 손익(만 원)\`}\r
        start={{ label: "매출", value: current.sales }}\r
        steps={STEPS.map((label, index) => ({ label, value: current.steps[index] ?? 0 }))}\r
        endLabel="순이익"\r
        legend={{ up: "늘어남", down: "줄어듦", total: "합계" }}\r
        tableLabel="표로 보기"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};