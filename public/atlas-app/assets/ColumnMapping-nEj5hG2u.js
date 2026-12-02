var e=`import { useId, useState } from "react";\r
\r
export interface SourceColumn {\r
  /** Header as it appears in the uploaded file. */\r
  readonly name: string;\r
  /** Value from the first data row, shown in the preview. */\r
  readonly sample: string;\r
}\r
\r
export interface TargetField {\r
  readonly id: string;\r
  readonly label: string;\r
}\r
\r
/** Target field id → source column name. Unmapped fields are left out. */\r
export type ColumnMappingValue = Readonly<Record<string, string>>;\r
\r
export interface ColumnMappingProps {\r
  readonly columns: readonly SourceColumn[];\r
  readonly fields: readonly TargetField[];\r
  readonly initialMapping?: ColumnMappingValue;\r
  readonly onChange?: (mapping: ColumnMappingValue) => void;\r
  /** First option of every column picker, e.g. "열 선택". */\r
  readonly placeholder: string;\r
  /** Heading of the first-row preview, e.g. "첫 행 미리보기". */\r
  readonly previewLabel: string;\r
  /** Preview text for a field that has no column yet, e.g. "연결 안 됨". */\r
  readonly unmappedLabel: string;\r
  /** Progress line announced after every change, e.g. "2개 중 1개 연결". */\r
  readonly progressLabel: (mapped: number, total: number) => string;\r
}\r
\r
/**\r
 * Connects the columns of an uploaded file to the fields a service expects. Each field gets\r
 * a native column picker; a column already used by another field is disabled, and the\r
 * preview shows what the first row will become so people can check the match with real data.\r
 */\r
export function ColumnMapping({\r
  columns,\r
  fields,\r
  initialMapping = {},\r
  onChange,\r
  placeholder,\r
  previewLabel,\r
  unmappedLabel,\r
  progressLabel,\r
}: ColumnMappingProps) {\r
  const id = useId();\r
  const [mapping, setMapping] = useState<ColumnMappingValue>(initialMapping);\r
  const mappedCount = fields.filter((field) => mapping[field.id]).length;\r
\r
  function connect(fieldId: string, column: string) {\r
    const next: Record<string, string> = { ...mapping };\r
    if (column) next[fieldId] = column;\r
    else delete next[fieldId];\r
    setMapping(next);\r
    onChange?.(next);\r
  }\r
\r
  function sampleFor(fieldId: string) {\r
    return columns.find((column) => column.name === mapping[fieldId])?.sample;\r
  }\r
\r
  return (\r
    <div className="space-y-2.5 text-sm">\r
      <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">\r
        {fields.map((field) => {\r
          const usedElsewhere = new Set(\r
            Object.entries(mapping)\r
              .filter(([fieldId]) => fieldId !== field.id)\r
              .map(([, column]) => column),\r
          );\r
          return (\r
            <li key={field.id} className="flex items-center gap-2 px-3 py-2">\r
              <label htmlFor={\`\${id}-\${field.id}\`} className="flex-1 font-medium text-slate-800">\r
                {field.label}\r
              </label>\r
              <span aria-hidden="true" className="text-slate-400">\r
                ←\r
              </span>\r
              <select\r
                id={\`\${id}-\${field.id}\`}\r
                value={mapping[field.id] ?? ""}\r
                onChange={(event) => connect(field.id, event.target.value)}\r
                className="w-32 rounded-md border border-slate-300 bg-white px-2 py-1.5 text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
              >\r
                <option value="">{placeholder}</option>\r
                {columns.map((column) => (\r
                  <option\r
                    key={column.name}\r
                    value={column.name}\r
                    disabled={usedElsewhere.has(column.name)}\r
                  >\r
                    {column.name}\r
                  </option>\r
                ))}\r
              </select>\r
            </li>\r
          );\r
        })}\r
      </ul>\r
\r
      <section aria-labelledby={\`\${id}-preview\`} className="rounded-lg bg-slate-50 px-3 py-2">\r
        <h4 id={\`\${id}-preview\`} className="text-xs font-medium text-slate-500">\r
          {previewLabel}\r
        </h4>\r
        <dl className="mt-1.5 space-y-1">\r
          {fields.map((field) => {\r
            const sample = sampleFor(field.id);\r
            return (\r
              <div key={field.id} className="flex items-center justify-between gap-3">\r
                <dt className="text-slate-500">{field.label}</dt>\r
                <dd\r
                  className={\r
                    sample ? "font-medium text-slate-900 tabular-nums" : "text-xs text-slate-400"\r
                  }\r
                >\r
                  {sample ?? unmappedLabel}\r
                </dd>\r
              </div>\r
            );\r
          })}\r
        </dl>\r
      </section>\r
\r
      <p role="status" className="text-xs text-slate-500">\r
        {progressLabel(mappedCount, fields.length)}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};