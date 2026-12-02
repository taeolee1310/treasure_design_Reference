var e=`import { useState } from "react";\r
\r
import { ExampleCompareTabs } from "@/entities/pattern/catalog/ConceptCompare";\r
import {\r
  PricingPlanComparison,\r
  type PricingPlan,\r
} from "@/shared/ui/patterns/pricing-plan-comparison/PricingPlanComparison";\r
\r
export const PLAN_OPTIONS: readonly PricingPlan[] = [\r
  { id: "basic", name: "베이직", price: "5,900원", cadence: "매월", benefits: ["광고 없음"] },\r
  {\r
    id: "standard",\r
    name: "스탠다드",\r
    price: "9,900원",\r
    cadence: "매월",\r
    benefits: ["광고 없음", "고화질"],\r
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
const CUPS = [\r
  { id: "tall", name: "Tall", volume: "355ml", price: "4,500원" },\r
  { id: "grande", name: "Grande", volume: "473ml", price: "5,000원" },\r
  { id: "venti", name: "Venti", volume: "591ml", price: "5,500원" },\r
] as const;\r
\r
function StarbucksExample() {\r
  const [showVenti, setShowVenti] = useState(true);\r
  const [picked, setPicked] = useState<string>("grande");\r
  const visible = CUPS.filter((cup) => showVenti || cup.id !== "venti");\r
\r
  return (\r
    <div className="grid w-full gap-2.5">\r
      <div className="min-h-48 rounded-2xl border border-slate-200 bg-white p-3.5">\r
        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500">\r
          <span className="font-semibold text-slate-800">스타벅스</span>\r
          <span>공식 동작을 바탕으로 재구성한 예시</span>\r
        </div>\r
        <div className="mt-2.5 flex h-36 flex-col justify-between rounded-xl border border-slate-200 bg-slate-50 p-3">\r
          <label className="flex items-center gap-2 text-xs text-slate-700">\r
            <input\r
              type="checkbox"\r
              checked={showVenti}\r
              onChange={(event) => {\r
                setShowVenti(event.currentTarget.checked);\r
                if (!event.currentTarget.checked && picked === "venti") setPicked("grande");\r
              }}\r
            />\r
            Venti(큰 크기) 포함\r
          </label>\r
          <div className={\`grid gap-1.5 \${showVenti ? "grid-cols-3" : "grid-cols-2"}\`}>\r
            {visible.map((cup) => {\r
              const active = picked === cup.id;\r
              return (\r
                <button\r
                  key={cup.id}\r
                  type="button"\r
                  aria-pressed={active}\r
                  onClick={() => setPicked(cup.id)}\r
                  className={\`cursor-pointer rounded-lg border p-2 text-left transition-colors \${\r
                    active\r
                      ? "border-emerald-700 bg-emerald-50 text-emerald-950"\r
                      : "border-slate-200 bg-white text-slate-800"\r
                  }\`}\r
                >\r
                  <span className="block text-xs font-bold">{cup.name}</span>\r
                  <span className="block text-[10px] text-slate-500">{cup.volume}</span>\r
                  <span className="mt-1 block text-[11px] font-semibold tabular-nums">\r
                    {cup.price}\r
                  </span>\r
                </button>\r
              );\r
            })}\r
          </div>\r
        </div>\r
      </div>\r
      <p role="status" className="text-xs text-slate-600">\r
        {showVenti\r
          ? "Venti가 더해지면 Grande가 양 끝 사이의 무난한 중간 크기로 느껴져요"\r
          : "두 크기만 있으면 Grande가 가장 큰 옵션으로 느껴져요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
function PlanCompare() {\r
  const [showPremium, setShowPremium] = useState(false);\r
  const [recommended, setRecommended] = useState(false);\r
  const [selectedId, setSelectedId] = useState<string>();\r
  const plans = PLAN_OPTIONS.filter((plan) => showPremium || plan.id !== "premium").map((plan) => ({\r
    ...plan,\r
    recommended: recommended && plan.id === "standard",\r
  }));\r
\r
  return (\r
    <div className="w-full max-w-md">\r
      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-800">\r
        <label className="flex items-center gap-2">\r
          <input\r
            type="checkbox"\r
            checked={showPremium}\r
            onChange={(event) => {\r
              setShowPremium(event.currentTarget.checked);\r
              if (!event.currentTarget.checked && selectedId === "premium")\r
                setSelectedId(undefined);\r
            }}\r
          />\r
          상위 옵션 추가\r
        </label>\r
        <label className="flex items-center gap-2">\r
          <input\r
            type="checkbox"\r
            checked={recommended}\r
            onChange={(event) => setRecommended(event.currentTarget.checked)}\r
          />\r
          추천 표시\r
        </label>\r
      </div>\r
      <PricingPlanComparison plans={plans} selectedId={selectedId} onSelect={setSelectedId} />\r
      <p role="status" className="mt-3 text-xs text-slate-700">\r
        {showPremium ? "스탠다드가 중간 옵션이 됐어요" : "스탠다드가 가장 높은 옵션이에요"}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function CompromiseEffectDemo() {\r
  return (\r
    <ExampleCompareTabs\r
      name="compromise-effect"\r
      serviceLabel="스타벅스 예시"\r
      serviceDemo={<StarbucksExample />}\r
      compareDemo={<PlanCompare />}\r
    />\r
  );\r
}\r
`;export{e as default};