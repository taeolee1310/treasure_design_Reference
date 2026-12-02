var e=`import { useId } from "react";\r
\r
export interface PricingPlan {\r
  readonly id: string;\r
  readonly name: string;\r
  readonly price: string;\r
  readonly cadence: string;\r
  readonly benefits: readonly string[];\r
  readonly recommended?: boolean;\r
}\r
\r
interface PricingPlanComparisonProps {\r
  readonly plans: readonly PricingPlan[];\r
  readonly selectedId?: string;\r
  readonly onSelect: (id: string) => void;\r
  readonly label?: string;\r
  readonly recommendedLabel?: string;\r
}\r
\r
export function PricingPlanComparison({\r
  plans,\r
  selectedId,\r
  onSelect,\r
  label = "요금제 선택",\r
  recommendedLabel = "추천",\r
}: PricingPlanComparisonProps) {\r
  const group = useId();\r
  return (\r
    <fieldset className="min-w-0">\r
      <legend className="mb-3 text-sm font-semibold text-slate-900">{label}</legend>\r
      <div className="flex flex-wrap items-stretch gap-2">\r
        {plans.map((plan) => (\r
          <label\r
            key={plan.id}\r
            className={\r
              plan.recommended\r
                ? "grid min-w-20 flex-1 cursor-pointer content-start gap-2 rounded-lg border border-blue-700 bg-white p-2 text-slate-900 has-checked:ring-2 has-checked:ring-blue-700 sm:p-3"\r
                : "grid min-w-20 flex-1 cursor-pointer content-start gap-2 rounded-lg border border-slate-300 bg-white p-2 text-slate-900 has-checked:ring-2 has-checked:ring-blue-700 sm:p-3"\r
            }\r
          >\r
            <span className="flex flex-wrap items-center gap-1.5 text-xs">\r
              <input\r
                type="radio"\r
                name={group}\r
                checked={selectedId === plan.id}\r
                onChange={() => onSelect(plan.id)}\r
                className="accent-blue-700"\r
              />\r
              <strong>{plan.name}</strong>\r
              {plan.recommended ? (\r
                <span className="rounded bg-blue-50 px-1 font-medium text-blue-800">\r
                  {recommendedLabel}\r
                </span>\r
              ) : null}\r
            </span>\r
            <span className="text-xs text-slate-700">\r
              <span className="block text-sm font-semibold text-slate-900">{plan.price}</span>\r
              {plan.cadence}\r
            </span>\r
            <span className="grid gap-1 text-xs text-slate-700">\r
              {plan.benefits.map((benefit) => (\r
                <span key={benefit}>{benefit}</span>\r
              ))}\r
            </span>\r
          </label>\r
        ))}\r
      </div>\r
    </fieldset>\r
  );\r
}\r
`;export{e as default};