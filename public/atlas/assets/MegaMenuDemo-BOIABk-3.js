var e=`import { useState } from "react";\r
\r
import { MegaMenu, type MegaMenuItem } from "@/shared/ui/patterns/mega-menu/MegaMenu";\r
\r
const ITEMS: readonly MegaMenuItem[] = [\r
  {\r
    label: "제품",\r
    columns: [\r
      {\r
        title: "만들기",\r
        links: [\r
          { href: "#docs", label: "문서", description: "함께 쓰는 문서" },\r
          { href: "#board", label: "화이트보드", description: "생각을 펼치는 판" },\r
        ],\r
      },\r
      {\r
        title: "관리",\r
        links: [\r
          { href: "#projects", label: "프로젝트", description: "일의 흐름 보기" },\r
          { href: "#calendar", label: "일정", description: "팀 일정 맞추기" },\r
        ],\r
      },\r
    ],\r
  },\r
  {\r
    label: "솔루션",\r
    columns: [\r
      {\r
        title: "팀별",\r
        links: [\r
          { href: "#design", label: "디자인 팀" },\r
          { href: "#dev", label: "개발 팀" },\r
        ],\r
      },\r
      {\r
        title: "규모별",\r
        links: [\r
          { href: "#startup", label: "스타트업" },\r
          { href: "#enterprise", label: "기업" },\r
        ],\r
      },\r
    ],\r
  },\r
];\r
\r
const LABELS = Object.fromEntries(\r
  ITEMS.flatMap((item) =>\r
    item.columns.flatMap((column) => column.links.map((link) => [link.href, link.label])),\r
  ),\r
);\r
\r
export function MegaMenuDemo() {\r
  const [moved, setMoved] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-md pb-44">\r
      <div className="overflow-visible rounded-xl border border-slate-200 bg-white">\r
        <MegaMenu\r
          label="주 메뉴"\r
          items={ITEMS}\r
          onNavigate={(href) => setMoved(LABELS[href] ?? "")}\r
        />\r
      </div>\r
      <p role="status" className="mt-3 text-center text-sm text-slate-600">\r
        {moved ? \`\${moved} 페이지로 이동해요\` : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};