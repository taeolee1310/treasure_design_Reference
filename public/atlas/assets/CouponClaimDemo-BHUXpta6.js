var e=`import { useState } from "react";\r
import { CouponClaim } from "@/shared/ui/patterns/coupon-claim/CouponClaim";\r
\r
export function CouponClaimDemo() {\r
  const [claimed, setClaimed] = useState(false);\r
  return (\r
    <section className="grid w-80 gap-3">\r
      <CouponClaim\r
        title="5,000원 할인"\r
        conditions={["3만 원 이상 구매 시", "11월 30일까지", "주방용품에만 적용"]}\r
        claimed={claimed}\r
        onClaim={() => setClaimed(true)}\r
        claimLabel="쿠폰 받기"\r
        claimedLabel="받았어요"\r
      />\r
      <p role="status" className="h-4 text-xs text-slate-600">\r
        {claimed ? "주문서에서 바로 쓸 수 있어요" : ""}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};