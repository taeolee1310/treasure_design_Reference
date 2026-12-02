var e=`import { useState } from "react";\r
import { BulletChart } from "@/shared/ui/patterns/bullet-chart/BulletChart";\r
\r
const METRICS = [\r
  { label: "매출 달성률", target: 90 },\r
  { label: "신규 가입", target: 90 },\r
  { label: "재구매율", target: 75 },\r
];\r
const MONTHS = {\r
  this: { label: "이번 달", values: [82, 95, 64] },\r
  last: { label: "지난달", values: [74, 88, 70] },\r
};\r
\r
export function BulletChartDemo() {\r
  const [month, setMonth] = useState<keyof typeof MONTHS>("this");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">기간</legend>\r
        {(Object.keys(MONTHS) as (keyof typeof MONTHS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="bullet-month"\r
              className="sr-only"\r
              checked={month === id}\r
              onChange={() => setMonth(id)}\r
            />\r
            {MONTHS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <div className="grid gap-3">\r
        {METRICS.map((metric, index) => (\r
          <BulletChart\r
            key={metric.label}\r
            label={metric.label}\r
            value={MONTHS[month].values[index] ?? 0}\r
            target={metric.target}\r
            max={100}\r
            bands={[60, 80]}\r
            format={(value) => \`\${value}%\`}\r
            targetLabel={(target) => \`목표 \${target}\`}\r
          />\r
        ))}\r
      </div>\r
      <p className="text-xs text-slate-500">회색 띠: 60% 미만 · 60~80% · 80% 이상</p>\r
    </section>\r
  );\r
}\r
`;export{e as default};