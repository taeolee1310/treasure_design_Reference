var e=`import { useState } from "react";\r
\r
import { CardGrid } from "@/shared/ui/patterns/card-grid/CardGrid";\r
\r
const PRODUCTS = [\r
  { name: "머그컵", price: "12,000원" },\r
  { name: "두껍고 따뜻한 겨울용 니트 머플러", price: "29,000원" },\r
  { name: "노트", price: "6,000원" },\r
] as const;\r
\r
export function CardGridDemo() {\r
  const [aligned, setAligned] = useState(true);\r
\r
  return (\r
    <div className="w-full max-w-md space-y-2">\r
      <CardGrid label="추천 상품" columns={3}>\r
        {PRODUCTS.map((product) => (\r
          <li key={product.name} className="rounded-xl border border-slate-200 bg-white p-3">\r
            <div aria-hidden="true" className="h-14 rounded-lg bg-slate-100" />\r
            <p className="mt-2 text-sm font-medium text-slate-900">{product.name}</p>\r
            <p className="text-xs text-slate-500">{product.price}</p>\r
            <button\r
              type="button"\r
              className={\`\${aligned ? "mt-auto" : ""} rounded-md border border-slate-300 py-1 text-xs\`}\r
              style={{ marginTop: aligned ? undefined : 8 }}\r
            >\r
              담기\r
            </button>\r
          </li>\r
        ))}\r
      </CardGrid>\r
      <label className="flex items-center justify-end gap-2 text-xs text-slate-600">\r
        <input\r
          type="checkbox"\r
          checked={aligned}\r
          onChange={(event) => setAligned(event.target.checked)}\r
        />\r
        버튼 줄 맞추기\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};