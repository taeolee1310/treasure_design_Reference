var e=`import { useRef, useState } from "react";\r
\r
import { FixedHeader, useFixedHeaderScroll } from "@/shared/ui/patterns/fixed-header/FixedHeader";\r
\r
const ORDERS = Array.from({ length: 14 }, (_, index) => ({\r
  number: 2026 - index,\r
  status: index % 3 === 0 ? "배송 중" : "배송 완료",\r
}));\r
\r
export function FixedHeaderDemo() {\r
  const scrollRef = useRef<HTMLDivElement>(null);\r
  const [filter, setFilter] = useState("");\r
  const scrolled = useFixedHeaderScroll(scrollRef);\r
\r
  return (\r
    <div className="grid w-full max-w-xs gap-2">\r
      <div\r
        ref={scrollRef}\r
        tabIndex={0}\r
        role="region"\r
        aria-label="고정 헤더 주문 목록"\r
        className="h-52 overflow-y-auto overscroll-contain rounded-xl border border-slate-200 bg-white"\r
      >\r
        <FixedHeader\r
          contained\r
          title="주문 내역"\r
          scrolled={scrolled}\r
          action={\r
            <select\r
              aria-label="배송 상태 필터"\r
              value={filter}\r
              onChange={(event) => setFilter(event.target.value)}\r
              className="rounded border border-slate-200 px-1 py-1 text-xs text-slate-700"\r
            >\r
              <option value="">필터</option>\r
              <option>배송 중</option>\r
              <option>배송 완료</option>\r
            </select>\r
          }\r
        />\r
        <div className="border-b border-slate-100 bg-slate-50 px-4 py-2.5 text-xs text-slate-600">\r
          이번 달 주문 14건\r
        </div>\r
        <ul className="divide-y divide-slate-100 text-sm">\r
          {ORDERS.filter((order) => !filter || order.status === filter).map((order) => (\r
            <li key={order.number} className="px-4 py-3 text-slate-700">\r
              주문 {order.number}번 · {order.status}\r
            </li>\r
          ))}\r
        </ul>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {scrolled\r
          ? "스크롤해도 처음부터 맨 위에 계속 고정돼요"\r
          : "처음부터 맨 위에 고정돼 본문 위를 따라와요"}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};