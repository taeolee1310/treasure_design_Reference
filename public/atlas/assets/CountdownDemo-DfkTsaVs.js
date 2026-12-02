var e=`import { useState } from "react";\r
import { Countdown } from "@/shared/ui/patterns/countdown/Countdown";\r
\r
function endIn(ms: number) {\r
  const date = new Date(Date.now() + ms);\r
  return {\r
    date,\r
    label: \`\${date.getDate() === new Date().getDate() ? "오늘" : "내일"} \${String(date.getHours()).padStart(2, "0")}:\${String(date.getMinutes()).padStart(2, "0")}\`,\r
  };\r
}\r
\r
export function CountdownDemo() {\r
  const [end, setEnd] = useState(() => endIn((2 * 60 * 60 + 13 * 60 + 5) * 1000));\r
  return (\r
    <section className="grid w-72 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">무선 이어폰 타임 특가</h3>\r
      <p className="text-2xl font-bold text-slate-900">29,000원</p>\r
      <Countdown\r
        key={end.date.getTime()}\r
        endsAt={end.date}\r
        endLabel={end.label}\r
        endedLabel="할인이 끝났어요"\r
        leftLabel="남은 시간"\r
      />\r
      <button\r
        type="button"\r
        onClick={() => setEnd(endIn(3000))}\r
        className="justify-self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
      >\r
        3초 뒤 종료로 바꾸기\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};