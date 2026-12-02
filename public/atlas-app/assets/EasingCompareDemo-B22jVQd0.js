var e=`import { useState } from "react";\r
import { EasingCompare } from "@/shared/ui/patterns/ease-in-out/EasingCompare";\r
\r
const CURVES = [\r
  { label: "일정하게", easing: "linear" },\r
  { label: "천천히 시작", easing: "ease-in" },\r
  { label: "천천히 멈춤", easing: "ease-out" },\r
  { label: "양쪽 천천히", easing: "ease-in-out" },\r
];\r
\r
export function EasingCompareDemo() {\r
  const [runKey, setRunKey] = useState(0);\r
  return (\r
    <section className="w-full max-w-xs">\r
      <EasingCompare curves={CURVES} runKey={runKey} duration={1200} />\r
      <button\r
        type="button"\r
        onClick={() => setRunKey((value) => value + 1)}\r
        className="mt-4 rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white"\r
      >\r
        재생\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};