var e=`import { useState } from "react";\r
import { Typewriter } from "@/shared/ui/patterns/typewriter/Typewriter";\r
\r
export function TypewriterDemo() {\r
  const [run, setRun] = useState(0);\r
  return (\r
    <section className="grid w-full max-w-sm gap-4">\r
      <div className="rounded-2xl bg-slate-900 p-5 text-white">\r
        <p className="text-xs text-white/70">추천 도우미</p>\r
        <p className="mt-2 min-h-16 text-2xl font-bold">\r
          <Typewriter key={run} text="오늘 저녁 메뉴를 골라 드릴게요" />\r
        </p>\r
      </div>\r
      <div>\r
        <button\r
          type="button"\r
          onClick={() => setRun((value) => value + 1)}\r
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50"\r
        >\r
          다시 보기\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};