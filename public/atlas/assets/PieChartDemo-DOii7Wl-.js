var e=`import { useState } from "react";\r
import { PieChart } from "@/shared/ui/patterns/pie-chart/PieChart";\r
\r
const METRICS = {\r
  visits: { label: "방문", unit: "명", values: [4500, 3000, 1500, 1000] },\r
  orders: { label: "구매", unit: "건", values: [550, 150, 200, 100] },\r
};\r
const SOURCES = ["검색", "SNS", "광고", "기타"];\r
\r
export function PieChartDemo() {\r
  const [metric, setMetric] = useState<keyof typeof METRICS>("visits");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">기준</legend>\r
        {(Object.keys(METRICS) as (keyof typeof METRICS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="pie-metric"\r
              className="sr-only"\r
              checked={metric === id}\r
              onChange={() => setMetric(id)}\r
            />\r
            {METRICS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <PieChart\r
        title="유입 경로"\r
        data={SOURCES.map((label, index) => ({ label, value: METRICS[metric].values[index] ?? 0 }))}\r
        format={(value) => \`\${value.toLocaleString("ko-KR")}\${METRICS[metric].unit}\`}\r
        otherLabel="기타"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};