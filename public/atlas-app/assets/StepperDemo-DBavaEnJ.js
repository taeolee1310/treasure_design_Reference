var e=`import { useState } from "react";\r
\r
import { Stepper } from "@/shared/ui/patterns/stepper/Stepper";\r
\r
const STEPS = ["장바구니", "배송", "결제", "완료"] as const;\r
const GUIDE = [\r
  "담은 상품을 확인해요",\r
  "받는 곳을 입력해요",\r
  "결제 수단을 골라요",\r
  "주문을 마쳤어요",\r
] as const;\r
\r
export function StepperDemo() {\r
  const [current, setCurrent] = useState(1);\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-5 rounded-xl border border-slate-200 bg-white p-5">\r
      <Stepper label="주문 단계" doneLabel="완료" steps={STEPS} current={current} />\r
      <p className="text-center text-sm text-slate-700">{GUIDE[current]}</p>\r
      <div className="flex justify-between">\r
        <button\r
          type="button"\r
          disabled={current === 0}\r
          onClick={() => setCurrent((value) => value - 1)}\r
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm disabled:opacity-40"\r
        >\r
          이전\r
        </button>\r
        <button\r
          type="button"\r
          disabled={current === STEPS.length - 1}\r
          onClick={() => setCurrent((value) => value + 1)}\r
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-40"\r
        >\r
          다음\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};