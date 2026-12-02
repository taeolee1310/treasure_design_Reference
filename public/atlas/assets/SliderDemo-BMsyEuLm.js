var e=`import { useState } from "react";\r
\r
import { Slider } from "@/shared/ui/patterns/slider/Slider";\r
\r
const PRICES = [\r
  12_000, 18_000, 25_000, 33_000, 41_000, 52_000, 58_000, 64_000, 77_000, 89_000,\r
] as const;\r
const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;\r
\r
export function SliderDemo() {\r
  const [maxPrice, setMaxPrice] = useState(30_000);\r
  const count = PRICES.filter((price) => price <= maxPrice).length;\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <Slider\r
        label="최대 가격"\r
        min={10_000}\r
        max={100_000}\r
        step={5_000}\r
        value={maxPrice}\r
        onChange={setMaxPrice}\r
        format={won}\r
      />\r
      <p aria-live="polite" className="text-sm text-slate-600">\r
        조건에 맞는 상품 {count}개\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};