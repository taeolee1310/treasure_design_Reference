var e=`import { useState } from "react";\r
import { DiscountBadge } from "@/shared/ui/patterns/discount-badge/DiscountBadge";\r
\r
export function DiscountBadgeDemo() {\r
  const [coupon, setCoupon] = useState(false);\r
  const price = coupon ? 19500 : 29000;\r
  return (\r
    <section className="grid w-72 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">무선 이어폰</h3>\r
      <DiscountBadge\r
        referencePrice={39000}\r
        price={price}\r
        referenceLabel="최근 30일 판매가"\r
        labels={{\r
          basis: (reference) => \`\${reference} 기준\`,\r
          spoken: (reference, percent) => \`\${reference}보다 \${percent}% 낮은 가격\`,\r
        }}\r
      />\r
      <p aria-live="polite" className="text-2xl font-bold text-slate-900 tabular-nums">\r
        {price.toLocaleString("ko-KR")}원\r
      </p>\r
      <button\r
        type="button"\r
        aria-pressed={coupon}\r
        onClick={() => setCoupon((value) => !value)}\r
        className="justify-self-start rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white"\r
      >\r
        {coupon ? "쿠폰 적용 취소" : "쿠폰 적용"}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};