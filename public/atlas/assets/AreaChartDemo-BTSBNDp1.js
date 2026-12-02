var e=`import { useState } from "react";\r
import { AreaChart } from "@/shared/ui/patterns/area-chart/AreaChart";\r
\r
const PERIODS = {\r
  week: { label: "7일", values: [820, 900, 760, 1100, 1240, 980, 1320] },\r
  twoWeeks: {\r
    label: "14일",\r
    values: [640, 700, 680, 760, 720, 810, 790, 820, 900, 760, 1100, 1240, 980, 1320],\r
  },\r
};\r
\r
export function AreaChartDemo() {\r
  const [period, setPeriod] = useState<keyof typeof PERIODS>("week");\r
  const values = PERIODS[period].values;\r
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
              name="area-period"\r
              className="sr-only"\r
              checked={period === id}\r
              onChange={() => setPeriod(id)}\r
            />\r
            {PERIODS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <AreaChart\r
        key={period}\r
        title="일별 방문자"\r
        labels={values.map((_, index) => \`\${index + 1}일\`)}\r
        values={values}\r
        format={(value) => value.toLocaleString("ko-KR")}\r
        tableLabel="표로 보기"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};