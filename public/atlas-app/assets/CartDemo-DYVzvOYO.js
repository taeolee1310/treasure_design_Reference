var e=`import { useState } from "react";\r
import { Cart, type CartItem } from "@/shared/ui/patterns/cart/Cart";\r
\r
const ITEMS: readonly CartItem[] = [\r
  { id: "shirt", name: "린넨 셔츠", price: 39000, quantity: 1, selected: true },\r
  { id: "bag", name: "캔버스 백", price: 29000, quantity: 1, selected: true },\r
  { id: "towel", name: "주방 행주", price: 12000, quantity: 2, selected: true },\r
];\r
\r
export function CartDemo() {\r
  const [items, setItems] = useState(ITEMS);\r
  const [message, setMessage] = useState("");\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">장바구니</h3>\r
      <Cart\r
        items={items}\r
        onChange={setItems}\r
        format={(value) => \`\${value.toLocaleString("ko-KR")}원\`}\r
        onOrder={(selected) => setMessage(\`\${selected.length}개 상품을 주문서로 옮겨요\`)}\r
        labels={{\r
          selectAll: "전체 선택",\r
          decrease: (name) => \`\${name} 수량 줄이기\`,\r
          increase: (name) => \`\${name} 수량 늘리기\`,\r
          remove: (name) => \`\${name} 빼기\`,\r
          total: "주문 금액",\r
          order: (count) => \`\${count}개 상품 주문하기\`,\r
          empty: "장바구니가 비어 있어요",\r
        }}\r
      />\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};