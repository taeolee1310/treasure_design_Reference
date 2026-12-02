var e=`import { useEffect, useRef, type ReactNode } from "react";\r
\r
export interface SelectableTableProps<Row> {\r
  readonly caption: string;\r
  readonly headers: readonly string[];\r
  readonly rows: readonly Row[];\r
  readonly rowKey: (row: Row) => string;\r
  /** Cells after the checkbox; the first one names the row. */\r
  readonly renderCells: (row: Row) => readonly ReactNode[];\r
  readonly selected: ReadonlySet<string>;\r
  readonly onSelectedChange: (selected: ReadonlySet<string>) => void;\r
  /** Bar shown while something is selected, e.g. the count and bulk buttons. */\r
  readonly actions: ReactNode;\r
  readonly selectAllLabel?: string;\r
  readonly selectRowLabel?: (row: Row) => string;\r
}\r
\r
/**\r
 * Table with a checkbox per row and a select-all checkbox in the header that turns\r
 * indeterminate when only some rows are picked. A bar with bulk actions appears above\r
 * the table while anything is selected, and each checkbox is named after its row.\r
 */\r
export function SelectableTable<Row>({\r
  caption,\r
  headers,\r
  rows,\r
  rowKey,\r
  renderCells,\r
  selected,\r
  onSelectedChange,\r
  actions,\r
  selectAllLabel = "모두 선택",\r
  selectRowLabel = () => "선택",\r
}: SelectableTableProps<Row>) {\r
  const allRef = useRef<HTMLInputElement>(null);\r
  const all = rows.length > 0 && rows.every((row) => selected.has(rowKey(row)));\r
  const some = !all && rows.some((row) => selected.has(rowKey(row)));\r
\r
  useEffect(() => {\r
    if (allRef.current) allRef.current.indeterminate = some;\r
  }, [some]);\r
\r
  function toggle(key: string) {\r
    const next = new Set(selected);\r
    if (next.has(key)) next.delete(key);\r
    else next.add(key);\r
    onSelectedChange(next);\r
  }\r
\r
  return (\r
    <div className="rounded-xl border border-slate-200 bg-white">\r
      <div\r
        aria-live="polite"\r
        className={\`flex min-h-11 items-center gap-2 border-b border-slate-100 px-3 text-sm \${selected.size > 0 ? "bg-blue-50" : ""}\`}\r
      >\r
        {selected.size > 0 ? actions : null}\r
      </div>\r
      <table className="w-full border-collapse text-sm">\r
        <caption className="sr-only">{caption}</caption>\r
        <thead>\r
          <tr className="border-b border-slate-200 bg-slate-50 text-left text-slate-600">\r
            <th scope="col" className="w-10 px-3 py-2">\r
              <input\r
                ref={allRef}\r
                type="checkbox"\r
                aria-label={selectAllLabel}\r
                checked={all}\r
                onChange={() => onSelectedChange(all ? new Set() : new Set(rows.map(rowKey)))}\r
                className="size-4 accent-blue-600"\r
              />\r
            </th>\r
            {headers.map((header) => (\r
              <th key={header} scope="col" className="px-3 py-2 font-medium">\r
                {header}\r
              </th>\r
            ))}\r
          </tr>\r
        </thead>\r
        <tbody>\r
          {rows.map((row) => {\r
            const key = rowKey(row);\r
            const isSelected = selected.has(key);\r
            const cells = renderCells(row);\r
            return (\r
              <tr\r
                key={key}\r
                aria-selected={isSelected}\r
                className="border-b border-slate-100 last:border-b-0 aria-selected:bg-blue-50/60"\r
              >\r
                <td className="px-3 py-2">\r
                  <input\r
                    type="checkbox"\r
                    aria-label={selectRowLabel(row)}\r
                    checked={isSelected}\r
                    onChange={() => toggle(key)}\r
                    className="size-4 accent-blue-600"\r
                  />\r
                </td>\r
                {cells.map((cell, index) =>\r
                  index === 0 ? (\r
                    <th\r
                      key={index}\r
                      scope="row"\r
                      className="px-3 py-2 text-left font-medium text-slate-900"\r
                    >\r
                      {cell}\r
                    </th>\r
                  ) : (\r
                    <td key={index} className="px-3 py-2 text-slate-700">\r
                      {cell}\r
                    </td>\r
                  ),\r
                )}\r
              </tr>\r
            );\r
          })}\r
        </tbody>\r
      </table>\r
    </div>\r
  );\r
}\r
`;export{e as default};