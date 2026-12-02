var e=`import { useState } from "react";\r
\r
import { NavigationRail } from "@/shared/ui/patterns/navigation-rail/NavigationRail";\r
\r
const ITEMS = [\r
  { id: "home", label: "홈" },\r
  { id: "inbox", label: "받은함", badge: 2 },\r
  { id: "files", label: "문서" },\r
] as const;\r
\r
const COPY: Readonly<Record<string, string>> = {\r
  home: "최근 활동과 요약 대시보드예요.",\r
  inbox: "읽지 않은 메시지 2건이 있어요.",\r
  files: "공유된 문서를 모아 볼 수 있어요.",\r
};\r
\r
export function NavigationRailDemo() {\r
  const [activeId, setActiveId] = useState("home");\r
  const active = ITEMS.find((item) => item.id === activeId) ?? ITEMS[0];\r
\r
  return (\r
    <div className="flex h-52 w-full max-w-xs overflow-hidden rounded-xl border border-slate-200 bg-white">\r
      <NavigationRail items={ITEMS} activeId={activeId} onSelect={setActiveId} />\r
      <main className="flex-1 space-y-1.5 p-4">\r
        <h3 className="text-sm font-semibold text-slate-900">{active.label}</h3>\r
        <p className="text-xs leading-relaxed text-slate-600">{COPY[active.id]}</p>\r
      </main>\r
    </div>\r
  );\r
}\r
`;export{e as default};