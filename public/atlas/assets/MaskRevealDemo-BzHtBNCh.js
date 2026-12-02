var e=`import { useState } from "react";\r
import { MaskReveal } from "@/shared/ui/patterns/mask-reveal/MaskReveal";\r
\r
export function MaskRevealDemo() {\r
  const [run, setRun] = useState(0);\r
  return (\r
    <section className="grid w-full max-w-sm gap-4">\r
      <div className="rounded-2xl bg-stone-900 p-6 text-stone-50">\r
        <MaskReveal\r
          key={run}\r
          lines={["가을 컬렉션", "10월 1일 공개"]}\r
          gap={140}\r
          className="text-3xl leading-tight font-bold"\r
        />\r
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