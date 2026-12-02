var e=`import { useState } from "react";\r
import { OrderTracking } from "@/shared/ui/patterns/order-tracking/OrderTracking";\r
\r
const STEPS = [\r
  { label: "결제 완료", time: "11월 24일 09:12" },\r
  { label: "상품 준비", time: "11월 24일 14:30" },\r
  { label: "배송 시작", time: "11월 25일 08:40" },\r
  { label: "배송 완료", time: "11월 26일 13:05" },\r
];\r
\r
export function OrderTrackingDemo() {\r
  const [current, setCurrent] = useState(1);\r
  const [copied, setCopied] = useState(false);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <OrderTracking\r
        steps={STEPS}\r
        current={current}\r
        eta={current === 3 ? "11월 26일(수) 배송 완료" : "11월 26일(수) 도착 예정"}\r
        carrier="동네택배"\r
        trackingNumber="5821 3307 4410"\r
        copyLabel="운송장 번호 복사"\r
        currentLabel="지금 단계"\r
        onCopy={(number) => {\r
          void navigator.clipboard?.writeText(number).catch(() => undefined);\r
          setCopied(true);\r
        }}\r
      />\r
      <button\r
        type="button"\r
        disabled={current === STEPS.length - 1}\r
        onClick={() => setCurrent((value) => value + 1)}\r
        className="justify-self-start rounded-lg border border-slate-200 px-3 py-1.5 text-xs disabled:opacity-40"\r
      >\r
        다음 단계 보기\r
      </button>\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {copied ? "운송장 번호를 복사했어요" : ""}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};