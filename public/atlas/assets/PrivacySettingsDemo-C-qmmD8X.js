var e=`import { useState } from "react";\r
import { PrivacySettings } from "@/shared/ui/patterns/privacy-settings/PrivacySettings";\r
\r
export function PrivacySettingsDemo() {\r
  const [visibility, setVisibility] = useState("public");\r
  const [toggles, setToggles] = useState({ search: true, history: true });\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <PrivacySettings\r
        visibility={[\r
          { id: "public", label: "전체 공개", description: "누구나 프로필과 후기를 볼 수 있어요" },\r
          { id: "followers", label: "팔로워만", description: "나를 팔로우한 사람만 볼 수 있어요" },\r
          { id: "private", label: "나만 보기", description: "다른 사람에게 보이지 않아요" },\r
        ]}\r
        value={visibility}\r
        onVisibilityChange={setVisibility}\r
        toggles={[\r
          { id: "search", label: "검색에 내 프로필 보이기", checked: toggles.search },\r
          { id: "history", label: "본 상품 기록 저장", checked: toggles.history },\r
        ]}\r
        onToggle={(id, checked) => setToggles((current) => ({ ...current, [id]: checked }))}\r
        onRequestData={() => undefined}\r
        labels={{\r
          visibility: "프로필 공개 범위",\r
          data: "내 데이터",\r
          request: "내 데이터 내려받기 요청",\r
          requested: "요청을 받았어요. 준비되면 메일로 알려 드려요",\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};