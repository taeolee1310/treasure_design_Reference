var e=`import { useState } from "react";\r
\r
import { SelectableTable } from "@/shared/ui/patterns/selectable-table/SelectableTable";\r
\r
const ORDERS = [\r
  { id: "A-1021", customer: "김하늘", status: "결제 완료" },\r
  { id: "A-1022", customer: "이도윤", status: "배송 중" },\r
  { id: "A-1023", customer: "박서준", status: "결제 완료" },\r
  { id: "A-1024", customer: "최유나", status: "배송 완료" },\r
] as const;\r
\r
export function SelectableTableDemo() {\r
  const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());\r
  const [archived, setArchived] = useState<readonly string[]>([]);\r
  const rows = ORDERS.filter((order) => !archived.includes(order.id));\r
\r
  return (\r
    <div className="w-full max-w-sm">\r
      <SelectableTable\r
        caption="주문 목록"\r
        headers={["주문 번호", "고객", "상태"]}\r
        rows={rows}\r
        rowKey={(row) => row.id}\r
        renderCells={(row) => [row.id, row.customer, row.status]}\r
        selected={selected}\r
        onSelectedChange={setSelected}\r
        selectAllLabel="주문 모두 선택"\r
        selectRowLabel={(row) => \`\${row.id} 선택\`}\r
        actions={\r
          <>\r
            <span className="font-medium text-blue-900">{selected.size}개 선택</span>\r
            <button\r
              type="button"\r
              onClick={() => {\r
                setArchived((current) => [...current, ...selected]);\r
                setSelected(new Set());\r
              }}\r
              className="ml-auto rounded-md bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white"\r
            >\r
              보관하기\r
            </button>\r
          </>\r
        }\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};