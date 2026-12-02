var e=`import { useState } from "react";\r
import { SettingsList } from "@/shared/ui/patterns/settings-list/SettingsList";\r
\r
const MESSAGES: Record<string, string> = {\r
  theme: "화면 모드를 고르는 화면을 열어요",\r
  text: "글자 크기를 고르는 화면을 열어요",\r
  logout: "로그아웃할지 묻는 창을 띄워요",\r
  delete: "회원 탈퇴 화면으로 이동해요",\r
};\r
\r
export function SettingsListDemo() {\r
  const [push, setPush] = useState(true);\r
  const [marketing, setMarketing] = useState(false);\r
  const [message, setMessage] = useState("");\r
  return (\r
    <section className="w-80 rounded-3xl border border-slate-200 bg-slate-50 p-4">\r
      <SettingsList\r
        sections={[\r
          {\r
            title: "알림",\r
            rows: [\r
              { id: "push", label: "앱 푸시", kind: "switch", checked: push },\r
              {\r
                id: "marketing",\r
                label: "혜택 소식 받기",\r
                kind: "switch",\r
                checked: marketing,\r
                description: "쿠폰과 할인 소식을 보내 드려요",\r
              },\r
            ],\r
          },\r
          {\r
            title: "화면",\r
            rows: [\r
              { id: "theme", label: "화면 모드", kind: "value", value: "시스템 설정" },\r
              { id: "text", label: "글자 크기", kind: "value", value: "보통" },\r
            ],\r
          },\r
          {\r
            title: "계정",\r
            rows: [\r
              { id: "logout", label: "로그아웃", kind: "action" },\r
              { id: "delete", label: "회원 탈퇴", kind: "action", tone: "danger" },\r
            ],\r
          },\r
        ]}\r
        onToggle={(id, checked) => (id === "push" ? setPush(checked) : setMarketing(checked))}\r
        onOpen={(id) => setMessage(MESSAGES[id] ?? "")}\r
      />\r
      <p role="status" className="mt-2 min-h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};