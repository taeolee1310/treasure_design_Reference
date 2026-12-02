var e=`import { useState } from "react";\r
\r
import { KanbanBoard, type KanbanCard } from "@/shared/ui/patterns/kanban-board/KanbanBoard";\r
\r
const COLUMNS = [\r
  { id: "todo", title: "할 일" },\r
  { id: "doing", title: "진행 중" },\r
  { id: "done", title: "완료" },\r
] as const;\r
\r
const INITIAL: readonly KanbanCard[] = [\r
  { id: "c1", title: "회의록 정리", column: "todo" },\r
  { id: "c2", title: "시안 검토", column: "todo" },\r
  { id: "c3", title: "로그인 오류 수정", column: "doing" },\r
  { id: "c4", title: "배포 공지", column: "done" },\r
];\r
\r
export function KanbanBoardDemo() {\r
  const [cards, setCards] = useState(INITIAL);\r
\r
  return (\r
    <div className="w-full max-w-md">\r
      <KanbanBoard\r
        columns={COLUMNS}\r
        cards={cards}\r
        onMove={(id, column) =>\r
          setCards((current) =>\r
            current.map((card) => (card.id === id ? { ...card, column } : card)),\r
          )\r
        }\r
        moveLabel={(card, column) => \`\${card} 카드를 \${column} 열로 옮기기\`}\r
        movedText={(card, column) => \`\${card} 카드를 \${column} 열로 옮겼어요\`}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};