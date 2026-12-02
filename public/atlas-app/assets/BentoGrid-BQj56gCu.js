var e=`import type { ReactNode } from "react";\r
\r
export interface BentoItem {\r
  readonly id: string;\r
  readonly content: ReactNode;\r
  /** Columns and rows the tile spans on the 4-column grid. */\r
  readonly cols?: 1 | 2 | 3 | 4;\r
  readonly rows?: 1 | 2;\r
}\r
\r
const colSpan = { 1: "col-span-1", 2: "col-span-2", 3: "col-span-3", 4: "col-span-4" } as const;\r
const rowSpan = { 1: "row-span-1", 2: "row-span-2" } as const;\r
\r
/**\r
 * Tiles of different sizes packed into one tidy rectangle, like a bento box. The biggest\r
 * tile carries the main message; smaller ones support it. Spans are set per tile on a\r
 * 4-column grid with fixed row height, and the DOM order is the reading order.\r
 */\r
export function BentoGrid({\r
  items,\r
  rowHeight = 72,\r
}: {\r
  readonly items: readonly BentoItem[];\r
  readonly rowHeight?: number;\r
}) {\r
  return (\r
    <div className="grid grid-cols-4 gap-2" style={{ gridAutoRows: rowHeight }}>\r
      {items.map((item) => (\r
        <div\r
          key={item.id}\r
          className={\`overflow-hidden rounded-xl \${colSpan[item.cols ?? 1]} \${rowSpan[item.rows ?? 1]}\`}\r
        >\r
          {item.content}\r
        </div>\r
      ))}\r
    </div>\r
  );\r
}\r
`;export{e as default};