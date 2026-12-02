var e=`import { useState } from "react";\r
\r
const STEPS = [\r
  { time: "0:05", text: "검색창에 운동화를 입력했어요", stuck: false },\r
  { time: "0:32", text: "사이즈를 고르지 않고 담기를 눌렀어요", stuck: false },\r
  { time: "0:48", text: "오류 문구를 보지 못하고 담기를 다시 눌렀어요", stuck: true },\r
  { time: "1:40", text: "화면을 올려 사이즈를 고르고 담았어요", stuck: false },\r
];\r
\r
export function UsabilityTestDemo() {\r
  const [shown, setShown] = useState(1);\r
  const done = shown === STEPS.length;\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <p className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-800">\r
        과제: 운동화 260 사이즈를 장바구니에 담아 주세요\r
      </p>\r
      <ol className="grid gap-2 text-sm">\r
        {STEPS.slice(0, shown).map((step) => (\r
          <li key={step.time} className="flex gap-2">\r
            <span className="w-9 shrink-0 text-xs text-slate-500 tabular-nums">{step.time}</span>\r
            <span className={step.stuck ? "font-medium text-amber-800" : "text-slate-800"}>\r
              {step.stuck ? <b className="mr-1 rounded bg-amber-100 px-1 text-xs">막힘</b> : null}\r
              {step.text}\r
            </span>\r
          </li>\r
        ))}\r
      </ol>\r
      <p role="status" className="h-4 text-xs text-slate-600">\r
        {done ? "찾은 문제: 사이즈 안내가 담기 버튼에서 멀어요" : ""}\r
      </p>\r
      <div className="flex gap-2">\r
        <button\r
          type="button"\r
          disabled={done}\r
          onClick={() => setShown((value) => value + 1)}\r
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-40"\r
        >\r
          다음 관찰\r
        </button>\r
        <button\r
          type="button"\r
          onClick={() => setShown(1)}\r
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"\r
        >\r
          처음부터\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};