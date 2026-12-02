var e=`import { ReceiptSummary } from "@/shared/ui/patterns/receipt-summary/ReceiptSummary";\r
\r
const ITEMS = [\r
  { name: "린넨 셔츠", quantity: 1, price: 39000 },\r
  { name: "양말", quantity: 2, price: 3000 },\r
  { name: "에코백", quantity: 1, price: 12000 },\r
];\r
\r
const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;\r
\r
const LABELS = {\r
  items: (count: number) => \`품목 \${count}개\`,\r
  subtotal: "상품 금액",\r
  discount: "할인",\r
  shipping: "배송비",\r
  free: "무료",\r
  total: "결제 금액",\r
};\r
\r
export function ReceiptSummaryDemo() {\r
  return (\r
    <div className="w-72">\r
      <ReceiptSummary\r
        items={ITEMS}\r
        discount={5000}\r
        shipping={0}\r
        paidWith="신용카드 일시불"\r
        currency={won}\r
        labels={LABELS}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};