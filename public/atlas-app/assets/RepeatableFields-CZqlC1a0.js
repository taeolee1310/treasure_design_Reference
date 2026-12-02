var e=`import { useEffect, useRef, useState } from "react";\r
\r
export interface RepeatableField {\r
  readonly key: string;\r
  readonly label: string;\r
  readonly type?: "text" | "number";\r
  readonly placeholder?: string;\r
  /** Tailwind width of the input, e.g. "w-16". Text fields fill the rest of the row by default. */\r
  readonly widthClass?: string;\r
}\r
\r
export type RowValues = Readonly<Record<string, string>>;\r
\r
export interface RepeatableFieldsProps {\r
  readonly fields: readonly RepeatableField[];\r
  readonly initialRows: readonly RowValues[];\r
  /** Values of a freshly added row. */\r
  readonly emptyRow: RowValues;\r
  readonly minRows?: number;\r
  readonly maxRows?: number;\r
  readonly onChange?: (rows: readonly RowValues[]) => void;\r
  /** Text of the add button, e.g. "품목 추가". */\r
  readonly addLabel: string;\r
  /** Visible text of each row's remove button, e.g. "삭제". */\r
  readonly removeText: string;\r
  /** Name of a row for screen readers, e.g. (position) => \`품목 \${position}\`. */\r
  readonly rowLabel: (position: number) => string;\r
}\r
\r
interface Row {\r
  readonly id: number;\r
  readonly values: RowValues;\r
}\r
\r
/**\r
 * A set of fields entered together (one row), repeated as many times as needed. Adding a\r
 * row focuses its first field; removing one moves focus to the row that takes its place, or\r
 * to the add button when none is left, so keyboard users never lose their position. Each\r
 * row is a fieldset named by its position, and every input keeps its own label.\r
 */\r
export function RepeatableFields({\r
  fields,\r
  initialRows,\r
  emptyRow,\r
  minRows = 1,\r
  maxRows = Number.POSITIVE_INFINITY,\r
  onChange,\r
  addLabel,\r
  removeText,\r
  rowLabel,\r
}: RepeatableFieldsProps) {\r
  const nextId = useRef(initialRows.length);\r
  const addRef = useRef<HTMLButtonElement>(null);\r
  const firstInputs = useRef(new Map<number, HTMLInputElement>());\r
  const [rows, setRows] = useState<readonly Row[]>(() =>\r
    initialRows.map((values, index) => ({ id: index, values })),\r
  );\r
  // Row whose first field takes focus once the rows render (null: the add button).\r
  const focusTarget = useRef<number | null | undefined>(undefined);\r
\r
  useEffect(() => {\r
    const target = focusTarget.current;\r
    if (target === undefined) return;\r
    focusTarget.current = undefined;\r
    if (target === null) addRef.current?.focus();\r
    else firstInputs.current.get(target)?.focus();\r
  }, [rows]);\r
\r
  function commit(next: readonly Row[]) {\r
    setRows(next);\r
    onChange?.(next.map((row) => row.values));\r
  }\r
\r
  function add() {\r
    const id = nextId.current++;\r
    focusTarget.current = id;\r
    commit([...rows, { id, values: emptyRow }]);\r
  }\r
\r
  function remove(index: number) {\r
    const next = rows.filter((_, position) => position !== index);\r
    focusTarget.current = (next[index] ?? next[index - 1])?.id ?? null;\r
    commit(next);\r
  }\r
\r
  function update(index: number, key: string, value: string) {\r
    commit(\r
      rows.map((row, position) =>\r
        position === index ? { ...row, values: { ...row.values, [key]: value } } : row,\r
      ),\r
    );\r
  }\r
\r
  return (\r
    <div className="space-y-2 text-sm">\r
      {/* Column headings for sighted users; each input also carries its own label. */}\r
      <div aria-hidden="true" className="flex gap-2 px-1 text-xs font-medium text-slate-500">\r
        {fields.map((field) => (\r
          <span key={field.key} className={field.widthClass ?? "min-w-0 flex-1"}>\r
            {field.label}\r
          </span>\r
        ))}\r
        <span className="w-10" />\r
      </div>\r
\r
      {rows.map((row, index) => (\r
        <fieldset key={row.id} className="flex items-center gap-2">\r
          <legend className="sr-only">{rowLabel(index + 1)}</legend>\r
          {fields.map((field, fieldIndex) => (\r
            <input\r
              key={field.key}\r
              ref={(element) => {\r
                if (fieldIndex !== 0) return;\r
                if (element) firstInputs.current.set(row.id, element);\r
                else firstInputs.current.delete(row.id);\r
              }}\r
              aria-label={field.label}\r
              type={field.type ?? "text"}\r
              min={field.type === "number" ? 1 : undefined}\r
              inputMode={field.type === "number" ? "numeric" : undefined}\r
              placeholder={field.placeholder}\r
              value={row.values[field.key] ?? ""}\r
              onChange={(event) => update(index, field.key, event.target.value)}\r
              className={\`\${field.widthClass ?? "min-w-0 flex-1"} rounded-md border border-slate-300 bg-white px-2 py-1.5 text-slate-900 tabular-nums placeholder:text-slate-400 focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/30 focus-visible:outline-none\`}\r
            />\r
          ))}\r
          <button\r
            type="button"\r
            aria-label={\`\${rowLabel(index + 1)} \${removeText}\`}\r
            disabled={rows.length <= minRows}\r
            onClick={() => remove(index)}\r
            className="w-10 shrink-0 rounded-md py-1.5 text-xs text-slate-500 hover:bg-rose-50 hover:text-rose-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:text-slate-300 disabled:hover:bg-transparent"\r
          >\r
            {removeText}\r
          </button>\r
        </fieldset>\r
      ))}\r
\r
      <button\r
        ref={addRef}\r
        type="button"\r
        disabled={rows.length >= maxRows}\r
        onClick={add}\r
        className="w-full rounded-lg border border-dashed border-slate-300 py-1.5 text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:cursor-not-allowed disabled:text-slate-400"\r
      >\r
        <span aria-hidden="true">+ </span>\r
        {addLabel}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};