var e=`import { useState } from "react";\r
import { PaymentMethod } from "@/shared/ui/patterns/payment-method/PaymentMethod";\r
\r
const OPTIONS = [\r
  { id: "card", label: "신용·체크카드" },\r
  { id: "easy", label: "간편결제", note: "등록한 계좌나 카드로 한 번에" },\r
  { id: "bank", label: "계좌이체", note: "입금을 확인하면 주문이 접수돼요" },\r
  { id: "phone", label: "휴대폰 결제" },\r
];\r
\r
export function PaymentMethodDemo() {\r
  const [method, setMethod] = useState("easy");\r
  const [installment, setInstallment] = useState("일시불");\r
  const label = OPTIONS.find((option) => option.id === method)?.label ?? "";\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <PaymentMethod\r
        legend="결제 수단"\r
        installmentLabel="할부"\r
        options={OPTIONS}\r
        value={method}\r
        onChange={setMethod}\r
        installments={["일시불", "2개월", "3개월", "6개월"]}\r
        installment={installment}\r
        onInstallmentChange={setInstallment}\r
      />\r
      <p role="status" className="text-xs text-slate-600">\r
        {method === "card" ? \`\${label} · \${installment}로 결제해요\` : \`\${label}로 결제해요\`}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};