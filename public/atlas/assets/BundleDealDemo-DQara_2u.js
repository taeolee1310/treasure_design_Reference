var e=`import { useState } from "react";\r
import { BundleDeal } from "@/shared/ui/patterns/bundle-deal/BundleDeal";\r
\r
export function BundleDealDemo() {\r
  const [quantity, setQuantity] = useState(1);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">주방 행주</h3>\r
      <p className="text-sm text-slate-600">1개 12,000원 · 2개부터 10% 할인</p>\r
      <BundleDeal\r
        unitPrice={12000}\r
        threshold={2}\r
        rate={0.1}\r
        quantity={quantity}\r
        onQuantityChange={setQuantity}\r
        labels={{\r
          applied: (percent) => \`묶음 \${percent}% 할인 적용\`,\r
          left: (count, percent) => \`\${count}개 더 담으면 \${percent}% 할인\`,\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};