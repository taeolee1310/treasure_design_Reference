var e=`import { useState } from "react";\r
import { CheckoutSummary } from "@/shared/ui/patterns/checkout-summary/CheckoutSummary";\r
\r
export function CheckoutSummaryDemo() {\r
  const [coupon, setCoupon] = useState(true);\r
  const [message, setMessage] = useState("");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <label className="flex items-center gap-2 text-sm text-slate-700">\r
        <input\r
          type="checkbox"\r
          checked={coupon}\r
          onChange={(event) => setCoupon(event.target.checked)}\r
        />\r
        5,000원 쿠폰 쓰기\r
      </label>\r
      <CheckoutSummary\r
        lines={[\r
          { label: "상품 금액", amount: 92000 },\r
          { label: "배송비", amount: 0 },\r
          ...(coupon ? [{ label: "쿠폰 할인", amount: -5000 }] : []),\r
        ]}\r
        onPay={(total) => setMessage(\`\${total.toLocaleString("ko-KR")}원 결제를 진행해요\`)}\r
        labels={{\r
          title: "결제 금액",\r
          total: "최종 결제 금액",\r
          consent: "주문 내용을 확인했고 결제에 동의해요(필수)",\r
          pay: (total) => \`\${total} 결제하기\`,\r
        }}\r
      />\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};