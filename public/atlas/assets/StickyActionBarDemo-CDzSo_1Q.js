var e=`import { useState } from "react";\r
\r
import { StickyActionBar } from "@/shared/ui/patterns/sticky-action-bar/StickyActionBar";\r
\r
export function StickyActionBarDemo() {\r
  const [added, setAdded] = useState(false);\r
\r
  return (\r
    <div className="h-72 w-56 overflow-y-auto rounded-3xl border-4 border-slate-900 bg-white">\r
      <div aria-hidden="true" className="h-32 bg-gradient-to-br from-amber-200 to-rose-300" />\r
      <div className="space-y-2 p-4 text-sm leading-6 text-slate-700">\r
        <h3 className="text-base font-semibold text-slate-900">린넨 셔츠</h3>\r
        <p>가볍고 시원한 린넨 셔츠예요. 봄부터 초가을까지 입기 좋아요.</p>\r
        <p>세탁기에 넣어도 되지만 찬물에 단독 세탁을 권해요.</p>\r
        <p>모델은 키 175cm, M 사이즈를 입었어요.</p>\r
      </div>\r
      <StickyActionBar\r
        summary={\r
          <>\r
            <span className="block text-xs text-slate-500">판매가</span>\r
            <span className="font-semibold text-slate-900">39,000원</span>\r
          </>\r
        }\r
        action={\r
          <button\r
            type="button"\r
            onClick={() => setAdded(true)}\r
            className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white"\r
          >\r
            {added ? "담았어요" : "장바구니 담기"}\r
          </button>\r
        }\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};