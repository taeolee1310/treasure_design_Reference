var e=`import { useState } from "react";\r
import { BarChart } from "@/shared/ui/patterns/bar-chart/BarChart";\r
\r
const WEEKS = {\r
  this: { label: "이번 주", values: [42, 38, 51, 47, 64] },\r
  last: { label: "지난주", values: [35, 40, 44, 39, 52] },\r
};\r
const DAYS = ["월", "화", "수", "목", "금"];\r
\r
export function BarChartDemo() {\r
  const [week, setWeek] = useState<keyof typeof WEEKS>("this");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">기간</legend>\r
        {(Object.keys(WEEKS) as (keyof typeof WEEKS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="bar-week"\r
              className="sr-only"\r
              checked={week === id}\r
              onChange={() => setWeek(id)}\r
            />\r
            {WEEKS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <BarChart\r
        title="요일별 주문 수"\r
        data={DAYS.map((label, index) => ({ label, value: WEEKS[week].values[index] ?? 0 }))}\r
        format={(value) => \`\${value}건\`}\r
        max={70}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};