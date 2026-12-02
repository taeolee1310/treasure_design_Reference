var e=`import { useState } from "react";\r
\r
const STEPS = ["상품 보기", "장바구니", "주문서", "결제 완료"];\r
const SEGMENTS = {\r
  all: { label: "전체", counts: [10000, 3200, 1900, 1400] },\r
  mobile: { label: "모바일", counts: [6000, 2700, 900, 640] },\r
};\r
\r
export function FunnelAnalysisDemo() {\r
  const [segment, setSegment] = useState<keyof typeof SEGMENTS>("all");\r
  const counts = SEGMENTS[segment].counts;\r
  const first = counts[0] ?? 1;\r
  const drops = counts.slice(1).map((count, index) => 1 - count / (counts[index] ?? 1));\r
  const worst = drops.indexOf(Math.max(...drops));\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">사용자 묶음</legend>\r
        {(Object.keys(SEGMENTS) as (keyof typeof SEGMENTS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="funnel-segment"\r
              className="sr-only"\r
              checked={segment === id}\r
              onChange={() => setSegment(id)}\r
            />\r
            {SEGMENTS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <ol className="grid gap-1 text-sm">\r
        {STEPS.map((step, index) => {\r
          const count = counts[index] ?? 0;\r
          return (\r
            <li key={step} className="grid gap-1">\r
              {index > 0 ? (\r
                <span\r
                  className={\`text-xs \${index - 1 === worst ? "font-semibold text-rose-700" : "text-slate-500"}\`}\r
                >\r
                  ↓ 다음 단계로 {Math.round((1 - (drops[index - 1] ?? 0)) * 100)}%\r
                </span>\r
              ) : null}\r
              <span className="flex justify-between text-slate-800">\r
                {step}\r
                <b className="tabular-nums">{count.toLocaleString("ko-KR")}명</b>\r
              </span>\r
              <span aria-hidden="true" className="h-2 rounded-full bg-slate-100">\r
                <span\r
                  className="block h-full rounded-full bg-blue-600 transition-[width] duration-500 motion-reduce:transition-none"\r
                  style={{ width: \`\${(count / first) * 100}%\` }}\r
                />\r
              </span>\r
            </li>\r
          );\r
        })}\r
      </ol>\r
      <p role="status" className="text-xs text-slate-600">\r
        가장 많이 빠지는 곳: {STEPS[worst]} → {STEPS[worst + 1]} (\r
        {Math.round((drops[worst] ?? 0) * 100)}% 이탈)\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};