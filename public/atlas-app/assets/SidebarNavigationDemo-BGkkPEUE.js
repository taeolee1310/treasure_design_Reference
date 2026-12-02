var e=`import { useState } from "react";\r
\r
import {\r
  SidebarNavigation,\r
  type SidebarEntry,\r
} from "@/shared/ui/patterns/sidebar-navigation/SidebarNavigation";\r
\r
const ENTRIES: readonly SidebarEntry[] = [\r
  { href: "#dashboard", label: "대시보드" },\r
  {\r
    label: "프로젝트",\r
    links: [\r
      { href: "#active", label: "진행 중" },\r
      { href: "#archive", label: "보관함" },\r
    ],\r
  },\r
  { href: "#team", label: "팀" },\r
  { href: "#settings", label: "설정" },\r
];\r
\r
const LABELS: Record<string, string> = {\r
  "#dashboard": "대시보드",\r
  "#active": "진행 중",\r
  "#archive": "보관함",\r
  "#team": "팀",\r
  "#settings": "설정",\r
};\r
\r
export function SidebarNavigationDemo() {\r
  const [current, setCurrent] = useState("#dashboard");\r
\r
  return (\r
    <div className="flex h-64 w-full max-w-md overflow-hidden rounded-xl border border-slate-200 bg-slate-50">\r
      <SidebarNavigation\r
        label="워크스페이스 메뉴"\r
        entries={ENTRIES}\r
        current={current}\r
        onNavigate={setCurrent}\r
      />\r
      <p className="flex-1 p-5 text-sm font-semibold text-slate-900">{LABELS[current]}</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};