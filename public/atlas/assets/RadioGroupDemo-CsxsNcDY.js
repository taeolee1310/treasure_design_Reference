var e=`import { useState } from "react";\r
\r
import { RadioGroup } from "@/shared/ui/patterns/radio-group/RadioGroup";\r
\r
const PRICE = 20_000;\r
const OPTIONS = [\r
  { value: "standard", label: "일반 배송", description: "무료 · 2~3일 뒤 도착", fee: 0 },\r
  { value: "express", label: "빠른 배송", description: "3,000원 · 내일 도착", fee: 3_000 },\r
  { value: "pickup", label: "매장 픽업", description: "무료 · 오늘 픽업", fee: 0 },\r
] as const;\r
\r
export function RadioGroupDemo() {\r
  const [method, setMethod] = useState<string>("standard");\r
  const fee = OPTIONS.find((option) => option.value === method)?.fee ?? 0;\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <RadioGroup legend="배송 방법" options={OPTIONS} value={method} onChange={setMethod} />\r
      <p className="text-right text-sm font-semibold text-slate-900">\r
        결제 금액 {(PRICE + fee).toLocaleString("ko-KR")}원\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};