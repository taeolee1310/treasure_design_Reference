var e=`import { useState } from "react";\r
import { TextScramble } from "@/shared/ui/patterns/text-scramble/TextScramble";\r
\r
export function TextScrambleDemo() {\r
  const [run, setRun] = useState(0);\r
  return (\r
    <section className="w-full max-w-sm rounded-2xl bg-slate-900 p-5 text-white">\r
      <p className="text-xs text-white/70">서버 연결</p>\r
      <p role="status" className="mt-2 h-8 text-2xl font-bold">\r
        {run > 0 ? (\r
          <TextScramble key={run} text="보안 연결 완료" />\r
        ) : (\r
          <span className="text-white/50">연결 대기 중</span>\r
        )}\r
      </p>\r
      <button\r
        type="button"\r
        onClick={() => setRun((value) => value + 1)}\r
        className="mt-4 rounded-lg bg-white px-3 py-1.5 text-sm font-semibold text-slate-900"\r
      >\r
        연결하기\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};