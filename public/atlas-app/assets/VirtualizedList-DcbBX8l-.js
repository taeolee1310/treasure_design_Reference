var e=`import { useState, type ReactNode } from "react";\r
\r
export interface VirtualizedListProps {\r
  readonly label: string;\r
  readonly count: number;\r
  /** Every row must have this height in px. */\r
  readonly rowHeight: number;\r
  readonly height: number;\r
  readonly renderRow: (index: number) => ReactNode;\r
  /** Extra rows drawn above and below the visible area. */\r
  readonly overscan?: number;\r
}\r
\r
/**\r
 * Scroll area that only draws the rows in view, so thousands of rows stay fast. A tall\r
 * spacer keeps the scrollbar honest, and each row says its position in the whole list\r
 * (aria-setsize / aria-posinset) because most rows are not in the page.\r
 */\r
export function VirtualizedList({\r
  label,\r
  count,\r
  rowHeight,\r
  height,\r
  renderRow,\r
  overscan = 4,\r
}: VirtualizedListProps) {\r
  const [scrollTop, setScrollTop] = useState(0);\r
  const first = Math.max(0, Math.floor(scrollTop / rowHeight) - overscan);\r
  const last = Math.min(count - 1, Math.ceil((scrollTop + height) / rowHeight) + overscan);\r
  const indexes = Array.from(\r
    { length: Math.max(0, last - first + 1) },\r
    (_, offset) => first + offset,\r
  );\r
\r
  return (\r
    <div\r
      role="region"\r
      aria-label={label}\r
      tabIndex={0}\r
      onScroll={(event) => setScrollTop(event.currentTarget.scrollTop)}\r
      className="overflow-y-auto rounded-xl border border-slate-200 bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"\r
      style={{ height }}\r
    >\r
      <ul className="relative" style={{ height: count * rowHeight }}>\r
        {indexes.map((index) => (\r
          <li\r
            key={index}\r
            aria-setsize={count}\r
            aria-posinset={index + 1}\r
            className="absolute inset-x-0 flex items-center border-b border-slate-100 px-4 text-sm text-slate-800"\r
            style={{ top: index * rowHeight, height: rowHeight }}\r
          >\r
            {renderRow(index)}\r
          </li>\r
        ))}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};