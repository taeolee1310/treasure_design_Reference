var e=`import { useState } from "react";\r
\r
import {\r
  ReturnExchange,\r
  type ReturnSummary,\r
} from "@/shared/ui/patterns/return-exchange/ReturnExchange";\r
\r
const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;\r
\r
function summaryText({ mode, count, reason, fee, refund }: ReturnSummary) {\r
  if (count === 0) return "교환하거나 반품할 상품을 고르세요";\r
  if (!reason) return "사유를 고르면 배송비를 알려 드려요";\r
  if (mode === "exchange") {\r
    return reason.payer === "customer"\r
      ? \`왕복 배송비 \${won(fee)} · 고객 부담\`\r
      : "배송비 무료 · 판매자 부담";\r
  }\r
  return reason.payer === "customer"\r
    ? \`반품 배송비 \${won(fee)} 고객 부담 · 환불 \${won(refund)}\`\r
    : \`배송비 판매자 부담 · 환불 \${won(refund)}\`;\r
}\r
\r
export function ReturnExchangeDemo() {\r
  const [done, setDone] = useState("");\r
  return (\r
    <section className="w-80 space-y-2 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="text-sm font-semibold text-slate-900">12월 1일 주문 · 교환·반품 신청</h3>\r
      <ReturnExchange\r
        items={[\r
          {\r
            id: "shoes",\r
            name: "러닝화",\r
            option: "270",\r
            price: 129000,\r
            options: ["260", "265", "270", "275", "280"],\r
          },\r
          { id: "socks", name: "러닝 양말 3팩", price: 15000 },\r
          { id: "cap", name: "러닝 캡", price: 29000 },\r
        ]}\r
        reasons={[\r
          { id: "size", label: "사이즈가 맞지 않아요", payer: "customer" },\r
          { id: "mind", label: "마음이 바뀌었어요", payer: "customer" },\r
          { id: "defect", label: "상품에 문제가 있어요", payer: "seller" },\r
          { id: "wrong", label: "주문과 다른 상품이 왔어요", payer: "seller" },\r
        ]}\r
        fees={{ exchange: 6000, return: 3000 }}\r
        onSubmit={({ mode, items }) =>\r
          setDone(\`\${mode === "exchange" ? "교환" : "반품"} 신청을 접수했어요 · \${items.length}개\`)\r
        }\r
        labels={{\r
          items: "주문 상품",\r
          mode: "처리 방법",\r
          exchange: "교환",\r
          return: "반품",\r
          reason: "사유 선택",\r
          choose: "사이즈",\r
          newOption: (item) => \`\${item} 교환할 사이즈\`,\r
          summary: summaryText,\r
          submit: ({ mode, count }) =>\r
            count === 0\r
              ? "상품을 고르세요"\r
              : \`\${mode === "exchange" ? "교환" : "반품"} 신청 · \${count}개\`,\r
        }}\r
      />\r
      {done ? <p className="text-xs text-emerald-700">{done}</p> : null}\r
    </section>\r
  );\r
}\r
`;export{e as default};