var e=`import { useState } from "react";\r
import {\r
  PricingPlanComparison,\r
  type PricingPlan,\r
} from "@/shared/ui/patterns/pricing-plan-comparison/PricingPlanComparison";\r
\r
export const SUBSCRIPTIONS: readonly PricingPlan[] = [\r
  { id: "digital", name: "디지털", price: "8,900원", cadence: "매월", benefits: ["온라인 기사"] },\r
  { id: "print", name: "종이", price: "12,900원", cadence: "매월", benefits: ["종이 잡지"] },\r
  {\r
    id: "combined",\r
    name: "종이와 디지털",\r
    price: "12,900원",\r
    cadence: "매월",\r
    benefits: ["온라인 기사", "종이 잡지"],\r
  },\r
];\r
\r
export function DecoyEffectDemo() {\r
  const [includePrint, setIncludePrint] = useState(false);\r
  const [selectedId, setSelectedId] = useState<string>();\r
  return (\r
    <div className="w-full max-w-md">\r
      <div className="mb-2 flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
        <span className="font-semibold text-slate-800">이코노미스트</span>\r
        <span>공식 동작을 바탕으로 재구성한 예시</span>\r
      </div>\r
      <label className="mb-3 flex items-center gap-2 text-sm text-slate-800">\r
        <input\r
          type="checkbox"\r
          checked={includePrint}\r
          onChange={(event) => {\r
            setIncludePrint(event.currentTarget.checked);\r
            if (!event.currentTarget.checked && selectedId === "print") setSelectedId(undefined);\r
          }}\r
        />\r
        종이 전용 옵션 추가\r
      </label>\r
      <PricingPlanComparison\r
        plans={SUBSCRIPTIONS.filter((plan) => includePrint || plan.id !== "print")}\r
        selectedId={selectedId}\r
        onSelect={setSelectedId}\r
      />\r
      <p role="status" className="mt-3 text-xs text-slate-700">\r
        {includePrint ? "같은 가격에 포함 혜택이 달라요" : "가격과 포함 혜택을 비교해 보세요"}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};