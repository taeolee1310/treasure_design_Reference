var e=`import { DataTable } from "@/shared/ui/patterns/data-table/DataTable";\r
\r
interface Branch {\r
  readonly name: string;\r
  readonly orders: number;\r
  readonly sales: number;\r
}\r
\r
const ROWS: readonly Branch[] = [\r
  { name: "강남점", orders: 412, sales: 18_240_000 },\r
  { name: "홍대점", orders: 365, sales: 15_100_000 },\r
  { name: "부산점", orders: 298, sales: 12_870_000 },\r
  { name: "대전점", orders: 184, sales: 7_920_000 },\r
];\r
\r
export function DataTableDemo() {\r
  return (\r
    <div className="w-full max-w-sm">\r
      <DataTable\r
        caption="지점별 11월 매출"\r
        rowKey={(row) => row.name}\r
        rows={ROWS}\r
        sortLabel={(label) => \`\${label} 기준 정렬\`}\r
        columns={[\r
          { key: "name", label: "지점" },\r
          {\r
            key: "orders",\r
            label: "주문 수",\r
            numeric: true,\r
            format: (value) => \`\${Number(value).toLocaleString("ko-KR")}건\`,\r
          },\r
          {\r
            key: "sales",\r
            label: "매출",\r
            numeric: true,\r
            format: (value) => \`\${(Number(value) / 10_000).toLocaleString("ko-KR")}만원\`,\r
          },\r
        ]}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};