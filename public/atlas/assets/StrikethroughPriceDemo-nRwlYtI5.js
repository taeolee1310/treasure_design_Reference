var e=`import { useState } from "react";\r
import { StrikethroughPrice } from "@/shared/ui/patterns/strikethrough-price/StrikethroughPrice";\r
\r
export const PRICE_EXAMPLE = {\r
  product: "무선 이어폰",\r
  price: "39,000원",\r
  discountedPrice: "19,500원",\r
  condition: "첫 주문 쿠폰",\r
};\r
\r
export function StrikethroughPriceDemo() {\r
  const [applied, setApplied] = useState(false);\r
  const copy = {\r
    reference: "기준 가격",\r
    current: "적용 가격",\r
    regular: "판매가",\r
    condition: "조건",\r
    apply: "쿠폰 적용",\r
    undo: "쿠폰 적용 취소",\r
  };\r
  return (\r
    <div className="grid w-full max-w-xs gap-3 rounded-xl bg-white p-4">\r
      <h2 className="font-semibold text-slate-900">{PRICE_EXAMPLE.product}</h2>\r
      <div aria-live="polite">\r
        <StrikethroughPrice\r
          referencePrice={applied ? PRICE_EXAMPLE.price : undefined}\r
          price={applied ? PRICE_EXAMPLE.discountedPrice : PRICE_EXAMPLE.price}\r
          condition={applied ? PRICE_EXAMPLE.condition : undefined}\r
          labels={copy}\r
        />\r
      </div>\r
      <button\r
        type="button"\r
        className="justify-self-start rounded-md bg-blue-700 px-3 py-2 text-sm text-white"\r
        onClick={() => setApplied(!applied)}\r
      >\r
        {applied ? copy.undo : copy.apply}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};