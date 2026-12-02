var e=`import { useState, type DragEvent, type ReactNode } from "react";\r
\r
export interface DropZoneProps {\r
  readonly label: string;\r
  readonly onDropItem: (id: string) => void;\r
  readonly children?: ReactNode;\r
}\r
\r
/** Area that accepts dragged items; it highlights while something is held over it. */\r
export function DropZone({ label, onDropItem, children }: DropZoneProps) {\r
  const [over, setOver] = useState(false);\r
  return (\r
    <section\r
      aria-label={label}\r
      onDragOver={(event) => {\r
        event.preventDefault();\r
        setOver(true);\r
      }}\r
      onDragLeave={() => setOver(false)}\r
      onDrop={(event: DragEvent<HTMLElement>) => {\r
        event.preventDefault();\r
        setOver(false);\r
        const id = event.dataTransfer.getData("text/plain");\r
        if (id) onDropItem(id);\r
      }}\r
      className={\`rounded-xl border-2 border-dashed p-3 transition-colors \${over ? "border-blue-600 bg-blue-50" : "border-slate-300 bg-white"}\`}\r
    >\r
      {children}\r
    </section>\r
  );\r
}\r
\r
export interface DraggableItemProps {\r
  readonly id: string;\r
  readonly children: ReactNode;\r
  /** Button that does the same as dropping, for keyboard and switch users. */\r
  readonly moveLabel: string;\r
  readonly onMove: () => void;\r
}\r
\r
/**\r
 * Item that can be dragged onto a DropZone. Dragging is never the only way: every item\r
 * also has a move button with the same effect.\r
 */\r
export function DraggableItem({ id, children, moveLabel, onMove }: DraggableItemProps) {\r
  return (\r
    <div\r
      draggable\r
      onDragStart={(event) => {\r
        event.dataTransfer.setData("text/plain", id);\r
        event.dataTransfer.effectAllowed = "move";\r
      }}\r
      className="flex cursor-grab items-center gap-2 rounded-lg border border-slate-200 bg-white p-2 active:cursor-grabbing"\r
    >\r
      <span className="min-w-0 flex-1">{children}</span>\r
      <button\r
        type="button"\r
        aria-label={moveLabel}\r
        onClick={onMove}\r
        className="grid size-7 place-items-center rounded-md text-slate-500 hover:bg-slate-100"\r
      >\r
        <span aria-hidden="true">→</span>\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};