var e=`import { useState } from "react";\r
import { NotificationSettings } from "@/shared/ui/patterns/notification-settings/NotificationSettings";\r
\r
const TOPICS = [\r
  { id: "order", label: "주문·배송", required: ["push"] },\r
  { id: "event", label: "이벤트·혜택" },\r
  { id: "comment", label: "댓글·답글" },\r
];\r
const CHANNELS = [\r
  { id: "push", label: "앱 푸시" },\r
  { id: "email", label: "이메일" },\r
  { id: "sms", label: "문자" },\r
];\r
\r
export function NotificationSettingsDemo() {\r
  const [enabled, setEnabled] = useState<ReadonlySet<string>>(\r
    new Set(["order:email", "comment:push"]),\r
  );\r
  const [quiet, setQuiet] = useState(true);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <NotificationSettings\r
        caption="받을 알림"\r
        topics={TOPICS}\r
        channels={CHANNELS}\r
        enabled={enabled}\r
        onChange={setEnabled}\r
        requiredNote="주문·배송 앱 푸시는 필수 알림이라 끌 수 없어요"\r
        checkboxLabel={(topic, channel) => \`\${topic} \${channel}\`}\r
      />\r
      <label className="flex items-center justify-between text-sm text-slate-800">\r
        밤 10시~아침 8시에는 알림 끄기\r
        <input\r
          type="checkbox"\r
          role="switch"\r
          checked={quiet}\r
          onChange={(event) => setQuiet(event.target.checked)}\r
          className="size-4 accent-slate-900"\r
        />\r
      </label>\r
      <p role="status" className="text-xs text-slate-600">\r
        켜 둔 알림 {enabled.size + 1}개\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};