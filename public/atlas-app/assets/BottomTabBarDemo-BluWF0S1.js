var e=`import { useState } from "react";\r
\r
import { BottomTabBar, type BottomTab } from "@/shared/ui/patterns/bottom-tab-bar/BottomTabBar";\r
\r
const icon = (path: string) => (\r
  <svg\r
    viewBox="0 0 24 24"\r
    fill="none"\r
    stroke="currentColor"\r
    strokeWidth="1.8"\r
    strokeLinecap="round"\r
    strokeLinejoin="round"\r
    className="size-6"\r
  >\r
    <path d={path} />\r
  </svg>\r
);\r
\r
const TABS: readonly BottomTab[] = [\r
  { href: "#home", label: "홈", icon: icon("M4 11 12 4l8 7v9h-5v-6H9v6H4Z") },\r
  { href: "#search", label: "검색", icon: icon("M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14Zm5-2 4 4") },\r
  {\r
    href: "#alerts",\r
    label: "알림",\r
    icon: icon("M6 16V11a6 6 0 0 1 12 0v5l2 2H4Zm4 3a2 2 0 0 0 4 0"),\r
    badge: 3,\r
  },\r
  {\r
    href: "#me",\r
    label: "내 정보",\r
    icon: icon("M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0"),\r
  },\r
];\r
\r
export function BottomTabBarDemo() {\r
  const [current, setCurrent] = useState("#home");\r
  const tab = TABS.find((item) => item.href === current);\r
\r
  return (\r
    <div className="flex h-72 w-60 flex-col overflow-hidden rounded-3xl border-4 border-slate-900 bg-slate-50">\r
      <p className="flex-1 p-5 text-base font-semibold text-slate-900">{tab?.label}</p>\r
      <BottomTabBar\r
        label="주요 화면"\r
        tabs={TABS}\r
        current={current}\r
        onNavigate={setCurrent}\r
        badgeLabel={(count) => \`새 알림 \${count}개\`}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};