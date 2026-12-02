var e=`import { useState } from "react";\r
\r
import {\r
  NotificationCenter,\r
  type NotificationItem,\r
} from "@/shared/ui/patterns/notification-center/NotificationCenter";\r
\r
const INITIAL: readonly NotificationItem[] = [\r
  { id: "shipping", title: "배송이 시작됐어요", time: "5분 전", read: false },\r
  { id: "comment", title: "김하늘 님이 댓글을 남겼어요", time: "1시간 전", read: false },\r
  { id: "coupon", title: "쿠폰이 곧 만료돼요", time: "어제", read: false },\r
];\r
\r
export function NotificationCenterDemo() {\r
  const [notifications, setNotifications] = useState(INITIAL);\r
\r
  return (\r
    <div className="w-full max-w-sm pb-56">\r
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-2">\r
        <span className="text-sm font-semibold text-slate-900">내 서비스</span>\r
        <NotificationCenter\r
          title="알림"\r
          readAllLabel="모두 읽음"\r
          notifications={notifications}\r
          onRead={(id) =>\r
            setNotifications((items) =>\r
              items.map((item) => (item.id === id ? { ...item, read: true } : item)),\r
            )\r
          }\r
          onReadAll={() =>\r
            setNotifications((items) => items.map((item) => ({ ...item, read: true })))\r
          }\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};