var e=`import { useState } from "react";\r
import { StackedBarChart } from "@/shared/ui/patterns/stacked-bar-chart/StackedBarChart";\r
\r
const SERIES = [\r
  { key: "done", label: "해결" },\r
  { key: "doing", label: "진행 중" },\r
  { key: "waiting", label: "대기" },\r
];\r
const ROWS = [\r
  { label: "9월", values: { done: 32, doing: 10, waiting: 8 } },\r
  { label: "10월", values: { done: 41, doing: 12, waiting: 5 } },\r
  { label: "11월", values: { done: 26, doing: 14, waiting: 12 } },\r
];\r
const MODES = { count: "개수", percent: "비율" } as const;\r
\r
export function StackedBarChartDemo() {\r
  const [mode, setMode] = useState<keyof typeof MODES>("count");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">보기</legend>\r
        {(Object.keys(MODES) as (keyof typeof MODES)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="stack-mode"\r
              className="sr-only"\r
              checked={mode === id}\r
              onChange={() => setMode(id)}\r
            />\r
            {MODES[id]}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <StackedBarChart\r
        title="월별 문의 처리"\r
        series={SERIES}\r
        rows={ROWS}\r
        mode={mode}\r
        format={(value) => \`\${value}건\`}\r
        tableLabel="표로 보기"\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};