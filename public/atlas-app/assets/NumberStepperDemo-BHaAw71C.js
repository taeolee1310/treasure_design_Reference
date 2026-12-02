var e=`import { useState } from "react";\r
\r
import { NumberStepper } from "@/shared/ui/patterns/number-stepper/NumberStepper";\r
\r
const PRICE = 12_000;\r
const MAX = 5;\r
\r
export function NumberStepperDemo() {\r
  const [quantity, setQuantity] = useState(1);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <NumberStepper\r
        label="수량"\r
        decreaseLabel="줄이기"\r
        increaseLabel="늘리기"\r
        min={1}\r
        max={MAX}\r
        value={quantity}\r
        onChange={setQuantity}\r
      />\r
      <p className="text-sm font-semibold text-slate-900">\r
        합계 {(PRICE * quantity).toLocaleString("ko-KR")}원\r
      </p>\r
      <p role="status" className="min-h-4 text-xs text-amber-700">\r
        {quantity === MAX ? \`최대 \${MAX}개까지 살 수 있어요\` : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};