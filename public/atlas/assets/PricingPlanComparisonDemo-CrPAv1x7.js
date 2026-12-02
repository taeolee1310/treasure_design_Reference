var e=`import { useState } from "react";\r
import {\r
  PricingPlanComparison,\r
  type PricingPlan,\r
} from "@/shared/ui/patterns/pricing-plan-comparison/PricingPlanComparison";\r
\r
export const PLANS: readonly PricingPlan[] = [\r
  { id: "basic", name: "베이직", price: "5,900원", cadence: "매월", benefits: ["광고 없음"] },\r
  {\r
    id: "standard",\r
    name: "스탠다드",\r
    price: "9,900원",\r
    cadence: "매월",\r
    benefits: ["광고 없음", "고화질"],\r
    recommended: true,\r
  },\r
  {\r
    id: "premium",\r
    name: "프리미엄",\r
    price: "19,900원",\r
    cadence: "매월",\r
    benefits: ["광고 없음", "고화질", "동시 접속 4명"],\r
  },\r
];\r
\r
export function PricingPlanComparisonDemo() {\r
  const [selectedId, setSelectedId] = useState<string>();\r
  return (\r
    <div className="w-full max-w-md">\r
      <PricingPlanComparison\r
        plans={PLANS}\r
        selectedId={selectedId}\r
        onSelect={setSelectedId}\r
        label="요금제 선택"\r
        recommendedLabel="추천"\r
      />\r
      <p role="status" className="mt-3 min-h-5 text-sm text-slate-700">\r
        {selectedId\r
          ? PLANS.find((plan) => plan.id === selectedId)?.name + " 선택"\r
          : "아직 선택하지 않았어요"}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};