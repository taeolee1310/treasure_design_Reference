var e=`import { useState } from "react";\r
import { FadeUp } from "@/shared/ui/patterns/fade-up/FadeUp";\r
\r
export function FadeUpDemo() {\r
  const [run, setRun] = useState(0);\r
  return (\r
    <section className="grid w-full max-w-sm gap-4">\r
      <div key={run} className="grid gap-2 rounded-2xl border border-slate-200 bg-white p-5">\r
        <FadeUp>\r
          <h3 className="text-xl font-bold text-slate-900">이제 사진으로 검색하세요</h3>\r
        </FadeUp>\r
        <FadeUp delay={120}>\r
          <p className="text-sm text-slate-600">찍거나 고른 사진과 비슷한 상품을 찾아 드려요.</p>\r
        </FadeUp>\r
        <FadeUp delay={240}>\r
          <button\r
            type="button"\r
            className="mt-1 rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white"\r
          >\r
            써 보기\r
          </button>\r
        </FadeUp>\r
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