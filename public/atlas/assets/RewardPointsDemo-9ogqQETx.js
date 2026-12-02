var e=`import { useState } from "react";\r
import { RewardPoints } from "@/shared/ui/patterns/reward-points/RewardPoints";\r
\r
const METHODS = [\r
  { id: "card", label: "카드 결제", rate: 0.01 },\r
  { id: "bank", label: "계좌이체", rate: 0.02 },\r
];\r
\r
export function RewardPointsDemo() {\r
  const [method, setMethod] = useState("card");\r
  const rate = METHODS.find((item) => item.id === method)?.rate ?? 0;\r
  return (\r
    <section className="grid w-72 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <p className="flex justify-between text-sm">\r
        <span className="text-slate-600">결제 금액</span>\r
        <b className="text-slate-900">39,000원</b>\r
      </p>\r
      <fieldset className="grid gap-1">\r
        <legend className="mb-1 text-xs text-slate-600">결제 수단</legend>\r
        {METHODS.map((item) => (\r
          <label key={item.id} className="flex items-center gap-2 text-sm">\r
            <input\r
              type="radio"\r
              name="reward-method"\r
              checked={method === item.id}\r
              onChange={() => setMethod(item.id)}\r
            />\r
            {item.label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <RewardPoints\r
        price={39000}\r
        rate={rate}\r
        condition="구매 확정 다음 날 지급, 할인 금액에는 쓸 수 없어요"\r
        earnLabel={(points, percent) => \`\${points} 적립 예정 (\${percent}%)\`}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};