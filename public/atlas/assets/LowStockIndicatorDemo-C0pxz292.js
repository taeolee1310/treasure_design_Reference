var e=`import { useState } from "react";\r
import { LowStockIndicator } from "@/shared/ui/patterns/low-stock-indicator/LowStockIndicator";\r
\r
const SIZES = [\r
  { size: "S", stock: 12 },\r
  { size: "M", stock: 3 },\r
  { size: "L", stock: 0 },\r
];\r
const LABELS = {\r
  soldOut: "품절",\r
  inStock: "재고 있음",\r
  left: (count: number) => \`남은 수량 \${count}개\`,\r
};\r
\r
export function LowStockIndicatorDemo() {\r
  const [size, setSize] = useState("S");\r
  const stock = SIZES.find((item) => item.size === size)?.stock ?? 0;\r
  return (\r
    <section className="grid w-72 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">린넨 셔츠</h3>\r
      <fieldset className="flex gap-1">\r
        <legend className="mb-1 text-xs text-slate-600">사이즈</legend>\r
        {SIZES.map((item) => (\r
          <label\r
            key={item.size}\r
            className="grid size-10 cursor-pointer place-items-center rounded-lg border border-slate-300 text-sm has-checked:border-slate-900 has-checked:font-semibold"\r
          >\r
            <input\r
              type="radio"\r
              name="stock-size"\r
              className="sr-only"\r
              checked={size === item.size}\r
              onChange={() => setSize(item.size)}\r
            />\r
            {item.size}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <LowStockIndicator stock={stock} lowAt={5} labels={LABELS} />\r
      <button\r
        type="button"\r
        className="rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
      >\r
        {stock > 0 ? "장바구니 담기" : "재입고 알림 받기"}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};