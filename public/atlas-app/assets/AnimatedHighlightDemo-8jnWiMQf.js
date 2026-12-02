var e=`import { useState } from "react";\r
import { AnimatedHighlight } from "@/shared/ui/patterns/animated-highlight/AnimatedHighlight";\r
\r
export function AnimatedHighlightDemo() {\r
  const [run, setRun] = useState(0);\r
  return (\r
    <section className="grid w-full max-w-sm gap-4">\r
      <div className="rounded-2xl border border-slate-200 bg-white p-5">\r
        <h3 className="text-base font-bold text-slate-900">프리미엄 요금제</h3>\r
        <p key={run} className="mt-2 text-lg leading-relaxed text-slate-800">\r
          가입하면 <AnimatedHighlight>첫 달은 무료</AnimatedHighlight>예요. 언제든 해지할 수 있어요.\r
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