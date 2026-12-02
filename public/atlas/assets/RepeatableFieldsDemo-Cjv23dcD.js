var e=`import { useState } from "react";\r
\r
import {\r
  RepeatableFields,\r
  type RowValues,\r
} from "@/shared/ui/patterns/repeatable-fields/RepeatableFields";\r
\r
const FIELDS = [\r
  { key: "name", label: "품명", placeholder: "예: 노트" },\r
  { key: "quantity", label: "수량", type: "number", widthClass: "w-16" },\r
] as const;\r
\r
const INITIAL_ROWS: readonly RowValues[] = [\r
  { name: "A4 복사용지", quantity: "2" },\r
  { name: "볼펜", quantity: "10" },\r
];\r
\r
export function RepeatableFieldsDemo() {\r
  const [rows, setRows] = useState<readonly RowValues[]>(INITIAL_ROWS);\r
  const totalQuantity = rows.reduce((sum, row) => sum + (Number(row.quantity) || 0), 0);\r
\r
  return (\r
    <section className="w-full max-w-sm space-y-3 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="text-base font-semibold text-slate-900">견적서</h3>\r
      <RepeatableFields\r
        fields={FIELDS}\r
        initialRows={INITIAL_ROWS}\r
        emptyRow={{ name: "", quantity: "1" }}\r
        maxRows={5}\r
        onChange={setRows}\r
        addLabel="품목 추가"\r
        removeText="삭제"\r
        rowLabel={(position) => \`품목 \${position}\`}\r
      />\r
      <p role="status" className="border-t border-slate-100 pt-2 text-sm text-slate-600">\r
        품목 {rows.length}개 · 총 수량 {totalQuantity}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};