var e=`import { useState } from "react";\r
import { CompletionStamp } from "@/shared/ui/patterns/completion-stamp/CompletionStamp";\r
\r
const GOAL = 8;\r
\r
export function CompletionStampDemo() {\r
  const [cups, setCups] = useState(7);\r
  const done = cups >= GOAL;\r
  return (\r
    <section className="relative w-72 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">물 8잔 마시기</h3>\r
      <p className="mt-1 text-sm text-slate-600 tabular-nums">\r
        {cups}/{GOAL}잔\r
      </p>\r
      <ul aria-hidden="true" className="mt-3 flex gap-1">\r
        {Array.from({ length: GOAL }, (_, index) => (\r
          <li\r
            key={index}\r
            className={\`h-8 w-5 rounded-b-md border-2 \${index < cups ? "border-sky-500 bg-sky-200" : "border-slate-200"}\`}\r
          />\r
        ))}\r
      </ul>\r
      <p role="status" className="mt-3 h-4 text-xs font-semibold text-rose-700">\r
        {done ? "미션을 끝냈어요" : ""}\r
      </p>\r
      <button\r
        type="button"\r
        onClick={() => setCups(done ? 7 : GOAL)}\r
        className="mt-3 w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
      >\r
        {done ? "처음부터" : "한 잔 더"}\r
      </button>\r
      <CompletionStamp show={done} text="완료" />\r
    </section>\r
  );\r
}\r
`;export{e as default};