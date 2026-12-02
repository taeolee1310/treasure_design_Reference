var e=`import { useState } from "react";\r
\r
import { ChartBrushing, type BrushRange } from "@/shared/ui/patterns/chart-brushing/ChartBrushing";\r
\r
interface Order {\r
  readonly id: number;\r
  readonly day: number;\r
  readonly amount: number;\r
}\r
\r
// One to three orders a day through November; the chart plots each day's total.\r
const ORDERS: readonly Order[] = Array.from({ length: 30 }, (_, index) => index + 1)\r
  .flatMap((day) =>\r
    Array.from({ length: 1 + ((day * 7) % 3) }, (_, nth) => ({\r
      day,\r
      amount: 30000 + ((day * 13 + nth * 29) % 8) * 12000,\r
    })),\r
  )\r
  .map((order, index) => ({ ...order, id: 1001 + index }));\r
\r
const DAYS = Array.from({ length: 30 }, (_, index) => \`\${index + 1}일\`);\r
const DAILY_SALES = DAYS.map((_, index) =>\r
  ORDERS.filter((order) => order.day === index + 1).reduce((sum, order) => sum + order.amount, 0),\r
);\r
\r
const won = (amount: number) => \`\${amount.toLocaleString("ko-KR")}원\`;\r
\r
export function ChartBrushingDemo() {\r
  const [range, setRange] = useState<BrushRange | null>(null);\r
  const orders = range\r
    ? ORDERS.filter((order) => order.day >= range[0] + 1 && order.day <= range[1] + 1)\r
    : ORDERS;\r
  const total = orders.reduce((sum, order) => sum + order.amount, 0);\r
  const period = range ? \`11월 \${range[0] + 1}일 – \${range[1] + 1}일\` : "11월 전체";\r
\r
  return (\r
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3">\r
      <ChartBrushing\r
        title="11월 매출"\r
        labels={DAYS}\r
        values={DAILY_SALES}\r
        range={range}\r
        onRangeChange={setRange}\r
        startLabel="시작일"\r
        endLabel="종료일"\r
        clearLabel="전체 보기"\r
      />\r
      <div className="space-y-1 border-t border-slate-100 pt-2">\r
        <p role="status" className="flex justify-between text-sm">\r
          <span className="font-medium text-slate-900">{period}</span>\r
          <span className="text-slate-600">\r
            거래 {orders.length}건 · {won(total)}\r
          </span>\r
        </p>\r
        <ul aria-label="거래 목록" className="max-h-16 divide-y divide-slate-100 overflow-y-auto">\r
          {orders.map((order) => (\r
            <li key={order.id} className="flex justify-between py-1.5 text-sm text-slate-700">\r
              <span>\r
                11월 {order.day}일 <span className="text-slate-400">· 주문 {order.id}</span>\r
              </span>\r
              <span className="tabular-nums">{won(order.amount)}</span>\r
            </li>\r
          ))}\r
        </ul>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};