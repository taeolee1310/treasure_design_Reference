var e=`import { useState } from "react";\r
\r
import { ZPattern } from "@/shared/ui/patterns/z-pattern/ZPattern";\r
\r
export function ZPatternDemo() {\r
  const [showPath, setShowPath] = useState(false);\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-2">\r
      <div className="relative h-56 rounded-xl border border-slate-200 bg-white">\r
        <ZPattern\r
          brand={<span className="text-sm font-bold text-slate-900">모아</span>}\r
          topAction={\r
            <button type="button" className="text-xs text-slate-600 underline">\r
              로그인\r
            </button>\r
          }\r
          message={\r
            <p className="text-center text-lg font-bold text-slate-900">팀 일정, 한 화면에서</p>\r
          }\r
          visual={\r
            <div\r
              aria-hidden="true"\r
              className="h-12 w-20 rounded-lg bg-gradient-to-br from-sky-200 to-indigo-300"\r
            />\r
          }\r
          mainAction={\r
            <button\r
              type="button"\r
              className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"\r
            >\r
              시작하기\r
            </button>\r
          }\r
        />\r
        {showPath ? (\r
          <svg\r
            aria-hidden="true"\r
            viewBox="0 0 100 100"\r
            preserveAspectRatio="none"\r
            className="pointer-events-none absolute inset-0 size-full"\r
          >\r
            <path\r
              d="M12 12 L88 12 L12 88 L88 88"\r
              fill="none"\r
              stroke="#f43f5e"\r
              strokeWidth="1"\r
              strokeDasharray="3 2"\r
              vectorEffect="non-scaling-stroke"\r
            />\r
          </svg>\r
        ) : null}\r
      </div>\r
      <label className="flex items-center justify-end gap-2 text-xs text-slate-600">\r
        <input\r
          type="checkbox"\r
          checked={showPath}\r
          onChange={(event) => setShowPath(event.target.checked)}\r
        />\r
        시선 흐름 보기\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};