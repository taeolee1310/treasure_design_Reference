var e=`import { useState } from "react";\r
import { ExpandCard } from "@/shared/ui/patterns/expand-collapse-motion/ExpandCard";\r
\r
const STEPS = [\r
  { label: "결제 완료", time: "09:12" },\r
  { label: "상품 준비", time: "10:40" },\r
  { label: "배송 출발", time: "13:05" },\r
  { label: "배송 중", time: "지금" },\r
];\r
\r
export function ExpandCardDemo() {\r
  const [expanded, setExpanded] = useState(false);\r
  return (\r
    <div className="w-full max-w-xs">\r
      <ExpandCard\r
        title="주문 #2481"\r
        summary="배송 중 · 오늘 도착 예정"\r
        expanded={expanded}\r
        onExpandedChange={setExpanded}\r
      >\r
        <ol className="grid gap-2 border-t border-slate-100 pt-3 text-sm">\r
          {STEPS.map((step, index) => (\r
            <li key={step.label} className="flex items-center gap-2">\r
              <span\r
                aria-hidden="true"\r
                className={\`size-2 rounded-full \${index === STEPS.length - 1 ? "bg-blue-600" : "bg-slate-300"}\`}\r
              />\r
              <span className="flex-1 text-slate-800">{step.label}</span>\r
              <span className="text-xs text-slate-500">{step.time}</span>\r
            </li>\r
          ))}\r
        </ol>\r
      </ExpandCard>\r
    </div>\r
  );\r
}\r
`;export{e as default};