var e=`import { useState } from "react";\r
import { WaffleChart } from "@/shared/ui/patterns/waffle-chart/WaffleChart";\r
\r
const QUESTIONS = {\r
  rebuy: {\r
    label: "재구매",\r
    title: "다시 구매하겠다는 응답",\r
    parts: [{ label: "그렇다", percent: 68 }],\r
  },\r
  delivery: {\r
    label: "배송 만족",\r
    title: "배송 만족도",\r
    parts: [\r
      { label: "만족", percent: 52 },\r
      { label: "보통", percent: 30 },\r
      { label: "불만", percent: 18 },\r
    ],\r
  },\r
};\r
\r
export function WaffleChartDemo() {\r
  const [question, setQuestion] = useState<keyof typeof QUESTIONS>("rebuy");\r
  const current = QUESTIONS[question];\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">문항</legend>\r
        {(Object.keys(QUESTIONS) as (keyof typeof QUESTIONS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="waffle-question"\r
              className="sr-only"\r
              checked={question === id}\r
              onChange={() => setQuestion(id)}\r
            />\r
            {QUESTIONS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <WaffleChart title={current.title} parts={current.parts} restLabel="나머지" />\r
      <p className="text-xs text-slate-500">한 칸이 응답자 1%예요</p>\r
    </section>\r
  );\r
}\r
`;export{e as default};