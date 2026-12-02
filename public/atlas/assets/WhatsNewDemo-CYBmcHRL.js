var e=`import { useState } from "react";\r
import { WhatsNew } from "@/shared/ui/patterns/whats-new/WhatsNew";\r
\r
const ITEMS = [\r
  { title: "사진으로 검색", body: "찍은 사진과 비슷한 상품을 찾아요" },\r
  { title: "더 빠른 결제", body: "저장한 카드로 한 번에 결제해요" },\r
  { title: "주문 알림 묶기", body: "같은 날 주문은 알림 하나로 보내요" },\r
];\r
\r
export function WhatsNewDemo() {\r
  const [open, setOpen] = useState(true);\r
  return (\r
    <div className="relative h-72 w-64 overflow-hidden rounded-3xl border border-slate-200 bg-slate-50">\r
      <header className="flex items-center justify-between bg-white px-4 py-3">\r
        <h3 className="text-sm font-bold text-slate-900">동네가게</h3>\r
        <button\r
          type="button"\r
          onClick={() => setOpen(true)}\r
          className="rounded-md px-2 py-1 text-xs text-slate-700 hover:bg-slate-100"\r
        >\r
          새 소식\r
        </button>\r
      </header>\r
      {open ? (\r
        <div className="absolute inset-0 flex items-end bg-slate-900/40 p-3">\r
          <div className="w-full">\r
            <WhatsNew\r
              version="버전 3.2"\r
              title="새로워진 점"\r
              items={ITEMS}\r
              closeLabel="확인"\r
              onClose={() => setOpen(false)}\r
            />\r
          </div>\r
        </div>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};