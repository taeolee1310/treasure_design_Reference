var e=`import { OrderCancellation } from "@/shared/ui/patterns/order-cancellation/OrderCancellation";\r
\r
export function OrderCancellationDemo() {\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">주문 취소</h3>\r
      <p className="text-xs text-slate-500">\r
        5만 원 이상 주문에 쓴 쿠폰이라, 남은 금액이 5만 원보다 적으면 할인이 회수돼요\r
      </p>\r
      <OrderCancellation\r
        items={[\r
          { id: "shirt", name: "린넨 셔츠", price: 39000 },\r
          { id: "bag", name: "캔버스 백", price: 29000 },\r
          { id: "towel", name: "주방 행주 2개", price: 24000 },\r
        ]}\r
        reasons={["단순 변심", "다른 상품을 잘못 주문했어요", "배송이 너무 늦어요"]}\r
        couponBack={(kept) => (kept < 50000 ? 5000 : 0)}\r
        refundMethod="결제한 카드로 3영업일 안에"\r
        onCancel={() => undefined}\r
        labels={{\r
          items: "취소할 상품",\r
          reason: "취소 사유",\r
          noReason: "사유를 골라 주세요",\r
          refund: "상품 금액",\r
          couponBack: "쿠폰 할인 회수",\r
          refundTotal: "환불 예정 금액",\r
          method: "환불 방법",\r
          submit: (count) => \`\${count}개 상품 취소하기\`,\r
          done: (amount) => \`취소를 접수했어요. \${amount}을 환불해 드려요.\`,\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};