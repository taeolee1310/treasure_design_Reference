var e=`import { useState } from "react";\r
\r
import { Timeline } from "@/shared/ui/patterns/timeline/Timeline";\r
\r
const EVENTS = [\r
  { id: "ordered", title: "주문 접수", time: "11월 22일 09:12" },\r
  { id: "packed", title: "상품 준비", time: "11월 22일 15:40" },\r
  {\r
    id: "shipped",\r
    title: "배송 출발",\r
    time: "11월 23일 08:05",\r
    description: "마포 터미널에서 출발했어요",\r
  },\r
  { id: "delivered", title: "배송 완료", time: "11월 23일 14:20", description: "문 앞에 두었어요" },\r
] as const;\r
\r
export function TimelineDemo() {\r
  const [current, setCurrent] = useState(2);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3 rounded-xl border border-slate-200 bg-white p-4">\r
      <Timeline label="배송 현황" events={EVENTS} current={current} upcomingLabel="예정" />\r
      <button\r
        type="button"\r
        disabled={current === EVENTS.length - 1}\r
        onClick={() => setCurrent((value) => value + 1)}\r
        className="w-full rounded-lg border border-slate-300 py-1.5 text-xs font-medium text-slate-700 disabled:opacity-40"\r
      >\r
        새로 고침\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};