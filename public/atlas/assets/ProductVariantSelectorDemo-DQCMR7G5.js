var e=`import { useState } from "react";\r
\r
import { ProductVariantSelector } from "@/shared/ui/patterns/product-variant-selector/ProductVariantSelector";\r
\r
const COLORS = [\r
  { id: "white", label: "흰색", swatch: "bg-white" },\r
  { id: "black", label: "검정", swatch: "bg-slate-900" },\r
  { id: "gray", label: "회색", swatch: "bg-slate-400" },\r
];\r
const SIZES = ["250", "260", "270", "280"];\r
const SOLD_OUT = ["black-260", "gray-280"];\r
\r
export function ProductVariantSelectorDemo() {\r
  const [bought, setBought] = useState("");\r
\r
  return (\r
    <section className="w-full max-w-xs space-y-2 rounded-xl border border-slate-200 bg-white p-4">\r
      <div className="flex items-center gap-3">\r
        <span\r
          aria-hidden="true"\r
          className="size-11 rounded-lg bg-linear-to-br from-slate-100 to-slate-300"\r
        />\r
        <div>\r
          <h3 className="font-semibold text-slate-900">러닝화</h3>\r
          <p className="text-sm text-slate-600 tabular-nums">89,000원</p>\r
        </div>\r
      </div>\r
      <ProductVariantSelector\r
        colors={COLORS}\r
        sizes={SIZES}\r
        isAvailable={(color, size) => !SOLD_OUT.includes(\`\${color}-\${size}\`)}\r
        initialColorId="white"\r
        onBuy={({ colorId, size }) =>\r
          setBought(\`\${COLORS.find((color) => color.id === colorId)?.label} \${size}을 담았어요\`)\r
        }\r
        labels={{\r
          color: "색상",\r
          size: "사이즈",\r
          soldOut: "품절",\r
          buy: "구매하기",\r
          chooseSize: "사이즈를 고르세요",\r
          sizeCleared: (color, size) => \`\${color} \${size}은 품절이라 사이즈 선택을 풀었어요\`,\r
        }}\r
      />\r
      {bought && <p className="text-xs text-slate-600">{bought}</p>}\r
    </section>\r
  );\r
}\r
`;export{e as default};