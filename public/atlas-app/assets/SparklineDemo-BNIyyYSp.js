var e=`import { useState } from "react";\r
import { Sparkline } from "@/shared/ui/patterns/sparkline/Sparkline";\r
\r
const PERIODS = {\r
  week: {\r
    label: "7일",\r
    pages: [\r
      { name: "홈", values: [120, 135, 128, 150, 162, 158, 180] },\r
      { name: "검색", values: [80, 76, 90, 85, 70, 66, 60] },\r
      { name: "장바구니", values: [30, 32, 31, 35, 33, 36, 38] },\r
    ],\r
  },\r
  month: {\r
    label: "30일",\r
    pages: [\r
      { name: "홈", values: [90, 100, 96, 110, 120, 118, 130, 140, 150, 180] },\r
      { name: "검색", values: [60, 64, 70, 78, 82, 90, 88, 80, 70, 60] },\r
      { name: "장바구니", values: [40, 38, 36, 35, 34, 33, 35, 36, 37, 38] },\r
    ],\r
  },\r
};\r
\r
const change = (values: readonly number[]) => {\r
  const first = values[0] ?? 0;\r
  const last = values.at(-1) ?? 0;\r
  return Math.round(((last - first) / (first || 1)) * 100);\r
};\r
\r
export function SparklineDemo() {\r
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
              name="spark-period"\r
              className="sr-only"\r
              checked={period === id}\r
              onChange={() => setPeriod(id)}\r
            />\r
            {PERIODS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <table className="text-sm">\r
        <caption className="text-left text-sm font-semibold text-slate-900">페이지별 방문</caption>\r
        <tbody>\r
          {current.pages.map((page) => {\r
            const delta = change(page.values);\r
            return (\r
              <tr key={page.name} className="border-t border-slate-100">\r
                <th scope="row" className="py-2 text-left font-normal text-slate-700">\r
                  {page.name}\r
                </th>\r
                <td>\r
                  <Sparkline\r
                    values={page.values}\r
                    label={\`최근 \${current.label} \${page.name} 방문 추이, \${page.values[0]}에서 \${page.values.at(-1)}까지\`}\r
                  />\r
                </td>\r
                <td className="text-right font-semibold text-slate-900 tabular-nums">\r
                  {page.values.at(-1)}\r
                </td>\r
                <td className="w-12 text-right text-xs text-slate-500 tabular-nums">\r
                  {delta > 0 ? "+" : ""}\r
                  {delta}%\r
                </td>\r
              </tr>\r
            );\r
          })}\r
        </tbody>\r
      </table>\r
    </section>\r
  );\r
}\r
`;export{e as default};