var e=`import { useState } from "react";\r
\r
import { Switch } from "@/shared/ui/patterns/switch/Switch";\r
\r
export function SwitchDemo() {\r
  const [pushEnabled, setPushEnabled] = useState(true);\r
  const [marketingEnabled, setMarketingEnabled] = useState(false);\r
\r
  return (\r
    <div className="w-full max-w-sm divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white px-4">\r
      <div className="py-3.5">\r
        <Switch\r
          label="푸시 알림"\r
          description="주문과 배송 소식을 알려드려요."\r
          checked={pushEnabled}\r
          onCheckedChange={setPushEnabled}\r
        />\r
      </div>\r
      <div className="py-3.5">\r
        <Switch\r
          label="혜택 알림"\r
          description={pushEnabled ? "쿠폰과 이벤트 소식을 받아요." : "푸시 알림을 먼저 켜 주세요."}\r
          checked={pushEnabled && marketingEnabled}\r
          onCheckedChange={setMarketingEnabled}\r
          disabled={!pushEnabled}\r
        />\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};