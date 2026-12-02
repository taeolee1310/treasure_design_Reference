var e=`import { useState } from "react";\r
import { ColumnChart } from "@/shared/ui/patterns/column-chart/ColumnChart";\r
\r
const HALVES = {\r
  first: {\r
    label: "상반기",\r
    months: ["1월", "2월", "3월", "4월", "5월", "6월"],\r
    values: [120, 150, 180, 160, 210, 240],\r
  },\r
  second: {\r
    label: "하반기",\r
    months: ["7월", "8월", "9월", "10월", "11월", "12월"],\r
    values: [230, 260, 220, 280, 310, 350],\r
  },\r
};\r
\r
export function ColumnChartDemo() {\r
  const [half, setHalf] = useState<keyof typeof HALVES>("first");\r
  const current = HALVES[half];\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">기간</legend>\r
        {(Object.keys(HALVES) as (keyof typeof HALVES)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="column-half"\r
              className="sr-only"\r
              checked={half === id}\r
              onChange={() => setHalf(id)}\r
            />\r
            {HALVES[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <ColumnChart\r
        title="월별 신규 가입"\r
        data={current.months.map((label, index) => ({ label, value: current.values[index] ?? 0 }))}\r
        format={(value) => \`\${value}명\`}\r
        max={400}\r
        tableLabel="표로 보기"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};