var e=`import { useState } from "react";\r
import { BlurIn } from "@/shared/ui/patterns/blur-in/BlurIn";\r
\r
export function BlurInDemo() {\r
  const [run, setRun] = useState(0);\r
  return (\r
    <section className="grid w-full max-w-sm gap-4">\r
      <div className="rounded-2xl bg-gradient-to-br from-indigo-50 to-sky-50 p-6">\r
        <p className="text-xs text-slate-600">오늘의 문장</p>\r
        <BlurIn key={run}>\r
          <p className="mt-2 text-2xl font-semibold text-slate-900">\r
            작은 습관이 큰 변화를 만듭니다\r
          </p>\r
        </BlurIn>\r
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