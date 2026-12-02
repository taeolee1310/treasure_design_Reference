var e=`import { useState } from "react";\r
\r
const DAYS = {\r
  first: {\r
    label: "1일째",\r
    variants: [\r
      { name: "A 장바구니 담기", visitors: 180, rate: 3.8 },\r
      { name: "B 바로 구매", visitors: 180, rate: 2.9 },\r
    ],\r
    note: "표본이 작아 아직 판단할 수 없어요",\r
  },\r
  last: {\r
    label: "14일째",\r
    variants: [\r
      { name: "A 장바구니 담기", visitors: 5000, rate: 3.1 },\r
      { name: "B 바로 구매", visitors: 5000, rate: 3.6 },\r
    ],\r
    note: "정한 기간과 표본을 채운 뒤 비교해요. B가 0.5%p 높아요",\r
  },\r
};\r
\r
export function AbTestDemo() {\r
  const [day, setDay] = useState<keyof typeof DAYS>("first");\r
  const current = DAYS[day];\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">실험 기간</legend>\r
        {(Object.keys(DAYS) as (keyof typeof DAYS)[]).map((id) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
          >\r
            <input\r
              type="radio"\r
              name="ab-day"\r
              className="sr-only"\r
              checked={day === id}\r
              onChange={() => setDay(id)}\r
            />\r
            {DAYS[id].label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <p className="text-xs text-slate-600">방문자를 무작위로 반씩 나눔 · 지표: 결제 완료율</p>\r
      <ul className="grid gap-2 text-sm">\r
        {current.variants.map((variant) => (\r
          <li key={variant.name} className="grid gap-1">\r
            <span className="flex justify-between text-slate-800">\r
              {variant.name}\r
              <b className="tabular-nums">{variant.rate}%</b>\r
            </span>\r
            <span aria-hidden="true" className="h-2 rounded-full bg-slate-100">\r
              <span\r
                className="block h-full rounded-full bg-blue-600"\r
                style={{ width: \`\${variant.rate * 20}%\` }}\r
              />\r
            </span>\r
            <span className="text-xs text-slate-500 tabular-nums">\r
              방문자 {variant.visitors.toLocaleString("ko-KR")}명\r
            </span>\r
          </li>\r
        ))}\r
      </ul>\r
      <p role="status" className="text-xs text-slate-600">\r
        {current.note}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};