var e=`import { useState } from "react";\r
\r
import { RangeSlider } from "@/shared/ui/patterns/range-slider/RangeSlider";\r
\r
const manwon = (value: number) => \`\${value / 10_000}만원\`;\r
\r
export function RangeSliderDemo() {\r
  const [range, setRange] = useState<readonly [number, number]>([30_000, 120_000]);\r
\r
  return (\r
    <div className="w-full max-w-xs">\r
      <RangeSlider\r
        label="가격대"\r
        minLabel="최솟값"\r
        maxLabel="최댓값"\r
        min={0}\r
        max={200_000}\r
        step={10_000}\r
        value={range}\r
        onChange={setRange}\r
        format={manwon}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};