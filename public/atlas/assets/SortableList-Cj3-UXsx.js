var e=`import { useRef, useState, type DragEvent, type KeyboardEvent } from "react";\r
\r
export interface SortableItem {\r
  readonly id: string;\r
  readonly label: string;\r
}\r
\r
export interface SortableListProps {\r
  readonly label: string;\r
  readonly items: readonly SortableItem[];\r
  readonly onChange: (items: readonly SortableItem[]) => void;\r
  readonly handleLabel?: (item: string) => string;\r
  readonly movedText?: (item: string, position: number, total: number) => string;\r
}\r
\r
function moveItem<T>(list: readonly T[], from: number, to: number) {\r
  const next = [...list];\r
  const [item] = next.splice(from, 1);\r
  if (item !== undefined) next.splice(to, 0, item);\r
  return next;\r
}\r
\r
/**\r
 * List whose order can be changed by dragging the handle, or with the keyboard: focus a\r
 * handle and press ↑/↓. The new position is announced ("3개 중 1번째") and focus stays on\r
 * the moved item's handle.\r
 */\r
export function SortableList({\r
  label,\r
  items,\r
  onChange,\r
  handleLabel = (item) => \`\${item} 순서 바꾸기. 위아래 화살표로 옮겨요\`,\r
  movedText = (item, position, total) => \`\${item}, \${total}개 중 \${position}번째\`,\r
}: SortableListProps) {\r
  const [dragging, setDragging] = useState<number | null>(null);\r
  const [message, setMessage] = useState("");\r
  const handleRefs = useRef(new Map<string, HTMLButtonElement>());\r
\r
  function moveTo(from: number, to: number) {\r
    if (to < 0 || to >= items.length || from === to) return;\r
    const item = items[from]!;\r
    onChange(moveItem(items, from, to));\r
    setMessage(movedText(item.label, to + 1, items.length));\r
    requestAnimationFrame(() => handleRefs.current.get(item.id)?.focus());\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {\r
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {\r
      event.preventDefault();\r
      moveTo(index, index + (event.key === "ArrowUp" ? -1 : 1));\r
    }\r
  }\r
\r
  function handleDrop(event: DragEvent<HTMLLIElement>, index: number) {\r
    event.preventDefault();\r
    if (dragging !== null) moveTo(dragging, index);\r
    setDragging(null);\r
  }\r
\r
  return (\r
    <div>\r
      <ol aria-label={label} className="space-y-1.5">\r
        {items.map((item, index) => (\r
          <li\r
            key={item.id}\r
            draggable\r
            onDragStart={() => setDragging(index)}\r
            onDragOver={(event) => event.preventDefault()}\r
            onDrop={(event) => handleDrop(event, index)}\r
            onDragEnd={() => setDragging(null)}\r
            className={\`flex items-center gap-2 rounded-lg border bg-white px-2 py-2 text-sm text-slate-800 \${dragging === index ? "border-blue-400 opacity-60" : "border-slate-200"}\`}\r
          >\r
            <button\r
              ref={(element) => {\r
                if (element) handleRefs.current.set(item.id, element);\r
                else handleRefs.current.delete(item.id);\r
              }}\r
              type="button"\r
              aria-label={handleLabel(item.label)}\r
              onKeyDown={(event) => handleKeyDown(event, index)}\r
              className="grid size-7 cursor-grab place-items-center rounded text-slate-400 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
            >\r
              <svg viewBox="0 0 10 16" fill="currentColor" aria-hidden="true" className="h-4 w-2.5">\r
                <circle cx="2.5" cy="3" r="1.3" />\r
                <circle cx="7.5" cy="3" r="1.3" />\r
                <circle cx="2.5" cy="8" r="1.3" />\r
                <circle cx="7.5" cy="8" r="1.3" />\r
                <circle cx="2.5" cy="13" r="1.3" />\r
                <circle cx="7.5" cy="13" r="1.3" />\r
              </svg>\r
            </button>\r
            <span className="w-5 text-xs text-slate-400 tabular-nums">{index + 1}</span>\r
            {item.label}\r
          </li>\r
        ))}\r
      </ol>\r
      <p role="status" className="sr-only">\r
        {message}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};