var e=`import { useState } from "react";\r
import { FreeShippingProgress } from "@/shared/ui/patterns/free-shipping-progress/FreeShippingProgress";\r
\r
const ITEMS = [\r
  { name: "수세미", price: 5000 },\r
  { name: "행주", price: 12000 },\r
];\r
const LABELS = {\r
  left: (amount: string) => \`무료배송까지 \${amount} 남았어요\`,\r
  done: "무료배송이 적용됐어요",\r
  bar: "무료배송까지",\r
};\r
\r
export function FreeShippingProgressDemo() {\r
  const [total, setTotal] = useState(22000);\r
  return (\r
    <section className="grid w-full max-w-xs gap-3 rounded-2xl border border-slate-200 bg-white p-4">\r
      <div className="rounded-xl bg-emerald-50 p-3">\r
        <FreeShippingProgress total={total} threshold={30000} labels={LABELS} />\r
      </div>\r
      <p className="flex justify-between text-sm">\r
        <span className="text-slate-600">장바구니</span>\r
        <b className="text-slate-900 tabular-nums">{total.toLocaleString("ko-KR")}원</b>\r
      </p>\r
      <ul className="grid gap-1 text-sm">\r
        {ITEMS.map((item) => (\r
          <li key={item.name} className="flex items-center justify-between">\r
            {item.name} {item.price.toLocaleString("ko-KR")}원\r
            <button\r
              type="button"\r
              onClick={() => setTotal((value) => value + item.price)}\r
              className="rounded-md border border-slate-200 px-2 py-1 text-xs"\r
            >\r
              담기\r
            </button>\r
          </li>\r
        ))}\r
      </ul>\r
      <button\r
        type="button"\r
        onClick={() => setTotal(22000)}\r
        className="justify-self-start text-xs text-slate-500 underline"\r
      >\r
        처음부터\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};