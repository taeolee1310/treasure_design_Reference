var e=`import { useState } from "react";\r
\r
import { AllCaughtUp } from "@/shared/ui/patterns/all-caught-up/AllCaughtUp";\r
\r
const INITIAL = ["배송이 시작됐어요", "쿠폰이 곧 만료돼요"] as const;\r
\r
export function AllCaughtUpDemo() {\r
  const [items, setItems] = useState<readonly string[]>(INITIAL);\r
\r
  if (items.length === 0) {\r
    return (\r
      <div className="w-full max-w-xs">\r
        <AllCaughtUp\r
          title="모두 확인했어요"\r
          description="새 알림이 오면 여기에 보여 드릴게요."\r
          action={\r
            <button\r
              type="button"\r
              onClick={() => setItems(INITIAL)}\r
              className="font-medium text-emerald-800 underline underline-offset-2"\r
            >\r
              지난 알림 보기\r
            </button>\r
          }\r
        />\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <ul className="w-full max-w-xs divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-sm">\r
      {items.map((item) => (\r
        <li key={item} className="flex items-center justify-between px-4 py-2.5">\r
          {item}\r
          <button\r
            type="button"\r
            aria-label={\`\${item} 확인\`}\r
            onClick={() => setItems((current) => current.filter((value) => value !== item))}\r
            className="rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"\r
          >\r
            확인\r
          </button>\r
        </li>\r
      ))}\r
    </ul>\r
  );\r
}\r
`;export{e as default};