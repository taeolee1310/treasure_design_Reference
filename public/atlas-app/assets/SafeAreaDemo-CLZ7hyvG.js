var e=`import { useState, type CSSProperties } from "react";\r
\r
import { SafeArea } from "@/shared/ui/patterns/safe-area/SafeArea";\r
\r
// The phone frame fakes the device insets; on a real phone env(safe-area-inset-*) provides them.\r
const DEVICE = { "--safe-top": "26px", "--safe-bottom": "16px" } as CSSProperties;\r
\r
export function SafeAreaDemo() {\r
  const [applied, setApplied] = useState(true);\r
\r
  return (\r
    <div className="flex items-center gap-4">\r
      <div\r
        className="relative h-72 w-40 overflow-hidden rounded-[2rem] border-4 border-slate-900 bg-slate-50"\r
        style={DEVICE}\r
      >\r
        <span\r
          aria-hidden="true"\r
          className="absolute top-1.5 left-1/2 z-20 h-4 w-16 -translate-x-1/2 rounded-full bg-slate-900"\r
        />\r
        <span\r
          aria-hidden="true"\r
          className="absolute bottom-1.5 left-1/2 z-20 h-1 w-14 -translate-x-1/2 rounded-full bg-slate-900"\r
        />\r
        <div className="flex h-full flex-col justify-between">\r
          <SafeArea\r
            edges={applied ? ["top"] : []}\r
            className="bg-white px-3 pb-2 text-sm font-semibold text-slate-900 shadow-sm"\r
          >\r
            메시지\r
          </SafeArea>\r
          <SafeArea\r
            edges={applied ? ["bottom"] : []}\r
            className="flex gap-2 bg-white px-2 pt-2 shadow-sm"\r
          >\r
            <span className="flex-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs text-slate-400">\r
              메시지 입력\r
            </span>\r
            <span className="rounded-full bg-blue-600 px-3 py-1.5 text-xs text-white">보내기</span>\r
          </SafeArea>\r
        </div>\r
      </div>\r
      <label className="flex items-center gap-2 text-xs text-slate-600">\r
        <input\r
          type="checkbox"\r
          checked={applied}\r
          onChange={(event) => setApplied(event.target.checked)}\r
        />\r
        안전 영역 적용\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};