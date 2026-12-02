var e=`import { useState } from "react";\r
\r
import { List } from "@/shared/ui/patterns/list/List";\r
\r
const file = (\r
  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" className="size-5">\r
    <path d="M6 2.5h6l3.5 3.5v11H6a1 1 0 0 1-1-1v-12.5a1 1 0 0 1 1-1Zm6 0V6h3.5" />\r
  </svg>\r
);\r
\r
const FILES = [\r
  { id: "minutes", title: "회의록.pdf", meta: "2.1MB · 김하늘", trailing: "어제", leading: file },\r
  {\r
    id: "plan",\r
    title: "출시 계획.docx",\r
    meta: "540KB · 이도윤",\r
    trailing: "월요일",\r
    leading: file,\r
  },\r
  {\r
    id: "budget",\r
    title: "예산표.xlsx",\r
    meta: "88KB · 박서준",\r
    trailing: "11월 20일",\r
    leading: file,\r
  },\r
] as const;\r
\r
export function ListDemo() {\r
  const [opened, setOpened] = useState("");\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <List\r
        label="최근 파일"\r
        items={FILES}\r
        onSelect={(id) => setOpened(FILES.find((item) => item.id === id)?.title ?? "")}\r
      />\r
      <p role="status" className="min-h-4 text-center text-xs text-slate-600">\r
        {opened ? \`\${opened}을(를) 열었어요\` : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};