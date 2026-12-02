var e=`import { useState } from "react";\r
\r
import { FeatureDot } from "@/shared/ui/patterns/feature-dot/FeatureDot";\r
\r
const MENU = ["대시보드", "보고서", "설정"] as const;\r
\r
export function FeatureDotDemo() {\r
  const [seen, setSeen] = useState(false);\r
  const [current, setCurrent] = useState<string>("대시보드");\r
\r
  return (\r
    <div className="flex w-full max-w-xs gap-3 rounded-xl border border-slate-200 bg-white p-2">\r
      <nav aria-label="메뉴" className="w-28">\r
        <ul className="space-y-0.5">\r
          {MENU.map((item) => (\r
            <li key={item}>\r
              <button\r
                type="button"\r
                aria-current={current === item ? "page" : undefined}\r
                onClick={() => {\r
                  setCurrent(item);\r
                  if (item === "보고서") setSeen(true);\r
                }}\r
                className="flex w-full items-center gap-1.5 rounded-md px-2 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-100 aria-[current=page]:bg-slate-900 aria-[current=page]:text-white"\r
              >\r
                {item}\r
                {item === "보고서" ? <FeatureDot show={!seen} label="새 기능" /> : null}\r
              </button>\r
            </li>\r
          ))}\r
        </ul>\r
      </nav>\r
      <div className="flex-1 p-2 text-sm">\r
        <p className="font-semibold text-slate-900">{current}</p>\r
        {seen ? (\r
          <button\r
            type="button"\r
            onClick={() => setSeen(false)}\r
            className="mt-2 text-xs text-slate-500 underline"\r
          >\r
            점 다시 보기\r
          </button>\r
        ) : null}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};