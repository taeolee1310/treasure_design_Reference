var e=`import { useState } from "react";\r
\r
import { SortableList, type SortableItem } from "@/shared/ui/patterns/sortable-list/SortableList";\r
\r
const INITIAL: readonly SortableItem[] = [\r
  { id: "coffee", label: "커피 원두 사기" },\r
  { id: "mail", label: "메일 답장하기" },\r
  { id: "report", label: "보고서 마무리" },\r
  { id: "gym", label: "운동하기" },\r
];\r
\r
export function SortableListDemo() {\r
  const [items, setItems] = useState(INITIAL);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <p className="text-sm font-semibold text-slate-900">오늘 할 일 순서</p>\r
      <SortableList\r
        label="오늘 할 일"\r
        items={items}\r
        onChange={setItems}\r
        handleLabel={(item) => \`\${item} 순서 바꾸기. 위아래 화살표로 옮겨요\`}\r
        movedText={(item, position, total) => \`\${item}, \${total}개 중 \${position}번째\`}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};