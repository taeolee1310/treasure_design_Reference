var e=`import { useState } from "react";\r
import { Trash } from "@/shared/ui/patterns/trash/Trash";\r
\r
const ITEMS = [\r
  { id: "notes", name: "회의록", daysLeft: 29 },\r
  { id: "places", name: "성수동 맛집 목록", daysLeft: 12 },\r
  { id: "checklist", name: "이사 체크리스트", daysLeft: 2 },\r
];\r
\r
export function TrashDemo() {\r
  const [items, setItems] = useState(ITEMS);\r
  const [restored, setRestored] = useState<string | null>(null);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <Trash\r
        items={items}\r
        onRestore={(id) => {\r
          setRestored(items.find((item) => item.id === id)?.name ?? null);\r
          setItems((current) => current.filter((item) => item.id !== id));\r
        }}\r
        labels={{\r
          title: "휴지통",\r
          note: "휴지통의 항목은 30일 뒤 영구 삭제돼요",\r
          empty: "휴지통이 비어 있어요",\r
          daysLeft: (days) => \`\${days}일 뒤 영구 삭제\`,\r
          restore: "복원",\r
          restoreName: (name) => \`\${name} 복원\`,\r
        }}\r
      />\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {restored ? \`\${restored}을 원래 폴더로 되돌렸어요\` : ""}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};