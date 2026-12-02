var e=`import { useState } from "react";\r
import { DraggableItem, DropZone } from "@/shared/ui/patterns/drag-and-drop/DragAndDrop";\r
\r
type Column = "todo" | "done";\r
const COLUMNS: Record<Column, string> = { todo: "할 일", done: "완료" };\r
const INITIAL: Record<string, Column> = {\r
  "디자인 검토": "todo",\r
  "배포 준비": "todo",\r
  "회의 일정": "done",\r
};\r
\r
export function DragAndDropDemo() {\r
  const [cards, setCards] = useState(INITIAL);\r
  const [message, setMessage] = useState("");\r
\r
  function move(card: string, to: Column) {\r
    if (cards[card] === to) return;\r
    setCards((current) => ({ ...current, [card]: to }));\r
    setMessage(\`\${card} → \${COLUMNS[to]}\`);\r
  }\r
\r
  return (\r
    <section className="w-full max-w-md">\r
      <div className="grid grid-cols-2 gap-3">\r
        {(Object.keys(COLUMNS) as Column[]).map((column) => {\r
          const other: Column = column === "todo" ? "done" : "todo";\r
          return (\r
            <DropZone\r
              key={column}\r
              label={COLUMNS[column]}\r
              onDropItem={(card) => move(card, column)}\r
            >\r
              <h3 className="mb-2 text-xs font-semibold text-slate-600">{COLUMNS[column]}</h3>\r
              <div className="grid min-h-24 content-start gap-2 text-sm">\r
                {Object.entries(cards)\r
                  .filter(([, at]) => at === column)\r
                  .map(([card]) => (\r
                    <DraggableItem\r
                      key={card}\r
                      id={card}\r
                      moveLabel={\`\${card}, \${COLUMNS[other]}로 옮기기\`}\r
                      onMove={() => move(card, other)}\r
                    >\r
                      {card}\r
                    </DraggableItem>\r
                  ))}\r
              </div>\r
            </DropZone>\r
          );\r
        })}\r
      </div>\r
      <p role="status" className="mt-2 h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};