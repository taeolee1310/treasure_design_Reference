var e=`import { useState, type DragEvent } from "react";\r
\r
export interface KanbanColumn {\r
  readonly id: string;\r
  readonly title: string;\r
}\r
\r
export interface KanbanCard {\r
  readonly id: string;\r
  readonly title: string;\r
  readonly column: string;\r
}\r
\r
export interface KanbanBoardProps {\r
  readonly columns: readonly KanbanColumn[];\r
  readonly cards: readonly KanbanCard[];\r
  readonly onMove: (cardId: string, columnId: string) => void;\r
  readonly moveLabel?: (card: string, column: string) => string;\r
  readonly movedText?: (card: string, column: string) => string;\r
}\r
\r
/**\r
 * Cards in columns by status. Drag a card to another column, or use the small arrow\r
 * buttons on each card, which do the same without a pointer. Each move is announced.\r
 */\r
export function KanbanBoard({\r
  columns,\r
  cards,\r
  onMove,\r
  moveLabel = (card, column) => \`\${card} 카드를 \${column} 열로 옮기기\`,\r
  movedText = (card, column) => \`\${card} 카드를 \${column} 열로 옮겼어요\`,\r
}: KanbanBoardProps) {\r
  const [over, setOver] = useState<string | null>(null);\r
  const [message, setMessage] = useState("");\r
\r
  function move(card: KanbanCard, column: KanbanColumn) {\r
    onMove(card.id, column.id);\r
    setMessage(movedText(card.title, column.title));\r
  }\r
\r
  function handleDrop(event: DragEvent<HTMLElement>, column: KanbanColumn) {\r
    event.preventDefault();\r
    setOver(null);\r
    const card = cards.find((item) => item.id === event.dataTransfer.getData("text/plain"));\r
    if (card && card.column !== column.id) move(card, column);\r
  }\r
\r
  return (\r
    <div>\r
      <div\r
        className="grid gap-2"\r
        style={{ gridTemplateColumns: \`repeat(\${columns.length}, minmax(0, 1fr))\` }}\r
      >\r
        {columns.map((column, columnIndex) => {\r
          const list = cards.filter((card) => card.column === column.id);\r
          return (\r
            <section\r
              key={column.id}\r
              aria-label={\`\${column.title} \${list.length}개\`}\r
              onDragOver={(event) => {\r
                event.preventDefault();\r
                setOver(column.id);\r
              }}\r
              onDragLeave={() => setOver((current) => (current === column.id ? null : current))}\r
              onDrop={(event) => handleDrop(event, column)}\r
              className={\`min-h-40 rounded-xl p-2 \${over === column.id ? "bg-blue-50 ring-2 ring-blue-300" : "bg-slate-100"}\`}\r
            >\r
              <h3 className="flex items-center justify-between px-1 pb-2 text-xs font-semibold text-slate-600">\r
                {column.title}\r
                <span className="font-normal text-slate-400">{list.length}</span>\r
              </h3>\r
              <ul className="space-y-1.5">\r
                {list.map((card) => {\r
                  const previous = columns[columnIndex - 1];\r
                  const next = columns[columnIndex + 1];\r
                  return (\r
                    <li\r
                      key={card.id}\r
                      draggable\r
                      onDragStart={(event) => event.dataTransfer.setData("text/plain", card.id)}\r
                      className="cursor-grab rounded-lg bg-white p-2 text-xs text-slate-800 shadow-sm active:cursor-grabbing"\r
                    >\r
                      {card.title}\r
                      <span className="mt-1.5 flex justify-end gap-1">\r
                        {previous ? (\r
                          <button\r
                            type="button"\r
                            aria-label={moveLabel(card.title, previous.title)}\r
                            onClick={() => move(card, previous)}\r
                            className="grid size-5 place-items-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700"\r
                          >\r
                            <span aria-hidden="true">‹</span>\r
                          </button>\r
                        ) : null}\r
                        {next ? (\r
                          <button\r
                            type="button"\r
                            aria-label={moveLabel(card.title, next.title)}\r
                            onClick={() => move(card, next)}\r
                            className="grid size-5 place-items-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-700"\r
                          >\r
                            <span aria-hidden="true">›</span>\r
                          </button>\r
                        ) : null}\r
                      </span>\r
                    </li>\r
                  );\r
                })}\r
              </ul>\r
            </section>\r
          );\r
        })}\r
      </div>\r
      <p role="status" className="mt-2 min-h-4 text-xs text-slate-500">\r
        {message}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};