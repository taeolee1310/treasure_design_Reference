var e=`import { useState } from "react";\r
\r
import { ContextPillBar, type ContextItem } from "@/shared/ui/patterns/context-pills/ContextPills";\r
\r
const INITIAL_ITEMS: readonly ContextItem[] = [\r
  { id: "spec", label: "기획서.md", kind: "file" },\r
  { id: "rules", label: "디자인 규칙", kind: "file" },\r
  { id: "memory", label: "이전 대화 기억", kind: "memory" },\r
];\r
\r
export function ContextPillsDemo() {\r
  const [items, setItems] = useState<readonly ContextItem[]>(INITIAL_ITEMS);\r
  const [status, setStatus] = useState("참조 중인 항목을 확인하고 뺄 수 있어요.");\r
\r
  const handleRemove = (id: string) => {\r
    const target = items.find((item) => item.id === id);\r
    setItems((current) => current.filter((item) => item.id !== id));\r
    if (target) setStatus(\`\${target.label} 항목을 제외했어요.\`);\r
  };\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-200 bg-white p-4">\r
      <ContextPillBar\r
        items={items}\r
        hasRemoved={items.length < INITIAL_ITEMS.length}\r
        onRemove={handleRemove}\r
        onRestore={() => {\r
          setItems(INITIAL_ITEMS);\r
          setStatus("참조 중 3개 항목을 되살렸어요.");\r
        }}\r
      />\r
      <p className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs text-slate-700">\r
        이 기준으로 화면 검토해 줘\r
      </p>\r
      <p role="status" className="text-xs text-slate-500">\r
        {status}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};