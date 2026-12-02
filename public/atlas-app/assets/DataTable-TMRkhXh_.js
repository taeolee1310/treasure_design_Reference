var e=`import { useState } from "react";\r
\r
export interface Column<Row> {\r
  readonly key: keyof Row & string;\r
  readonly label: string;\r
  readonly numeric?: boolean;\r
  readonly format?: (value: Row[keyof Row]) => string;\r
}\r
\r
export interface DataTableProps<Row> {\r
  readonly caption: string;\r
  readonly columns: readonly Column<Row>[];\r
  readonly rows: readonly Row[];\r
  readonly rowKey: (row: Row) => string;\r
  readonly sortLabel?: (label: string) => string;\r
}\r
\r
type Sort<Row> = {\r
  readonly key: keyof Row & string;\r
  readonly direction: "ascending" | "descending";\r
} | null;\r
\r
/**\r
 * Real <table> for comparing rows by column. Column headers are buttons that sort; the\r
 * active column has aria-sort, and numbers are right-aligned with tabular figures so they\r
 * line up. The header stays visible while the body scrolls.\r
 */\r
export function DataTable<Row>({\r
  caption,\r
  columns,\r
  rows,\r
  rowKey,\r
  sortLabel = (label) => \`\${label} 기준 정렬\`,\r
}: DataTableProps<Row>) {\r
  const [sort, setSort] = useState<Sort<Row>>(null);\r
\r
  const sorted = sort\r
    ? [...rows].sort((a, b) => {\r
        const left = a[sort.key];\r
        const right = b[sort.key];\r
        const order = left < right ? -1 : left > right ? 1 : 0;\r
        return sort.direction === "ascending" ? order : -order;\r
      })\r
    : rows;\r
\r
  function toggle(key: keyof Row & string) {\r
    setSort((current) =>\r
      current?.key === key && current.direction === "descending"\r
        ? { key, direction: "ascending" }\r
        : { key, direction: "descending" },\r
    );\r
  }\r
\r
  return (\r
    <div className="max-h-72 overflow-auto rounded-xl border border-slate-200 bg-white">\r
      <table className="w-full border-collapse text-sm">\r
        <caption className="sr-only">{caption}</caption>\r
        <thead className="sticky top-0 bg-slate-50">\r
          <tr>\r
            {columns.map((column) => {\r
              const active = sort?.key === column.key;\r
              return (\r
                <th\r
                  key={column.key}\r
                  scope="col"\r
                  aria-sort={active ? sort.direction : undefined}\r
                  className={\`border-b border-slate-200 px-3 py-2 font-medium text-slate-600 \${column.numeric ? "text-right" : "text-left"}\`}\r
                >\r
                  <button\r
                    type="button"\r
                    aria-label={sortLabel(column.label)}\r
                    onClick={() => toggle(column.key)}\r
                    className={\`inline-flex items-center gap-1 rounded hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none \${column.numeric ? "flex-row-reverse" : ""}\`}\r
                  >\r
                    {column.label}\r
                    <span\r
                      aria-hidden="true"\r
                      className={active ? "text-slate-900" : "text-slate-300"}\r
                    >\r
                      {active && sort.direction === "ascending" ? "▲" : "▼"}\r
                    </span>\r
                  </button>\r
                </th>\r
              );\r
            })}\r
          </tr>\r
        </thead>\r
        <tbody>\r
          {sorted.map((row) => (\r
            <tr\r
              key={rowKey(row)}\r
              className="border-b border-slate-100 last:border-b-0 hover:bg-slate-50"\r
            >\r
              {columns.map((column, index) => {\r
                const value = row[column.key];\r
                const text = column.format ? column.format(value) : String(value);\r
                const Cell = index === 0 ? "th" : "td";\r
                return (\r
                  <Cell\r
                    key={column.key}\r
                    scope={index === 0 ? "row" : undefined}\r
                    className={\`px-3 py-2 text-slate-800 \${index === 0 ? "font-medium" : ""} \${column.numeric ? "text-right tabular-nums" : "text-left"}\`}\r
                  >\r
                    {text}\r
                  </Cell>\r
                );\r
              })}\r
            </tr>\r
          ))}\r
        </tbody>\r
      </table>\r
    </div>\r
  );\r
}\r
`;export{e as default};