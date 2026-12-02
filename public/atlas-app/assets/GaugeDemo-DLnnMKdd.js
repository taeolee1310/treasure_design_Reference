var e=`import { useState } from "react";\r
import { Gauge } from "@/shared/ui/patterns/gauge/Gauge";\r
\r
export function GaugeDemo() {\r
  const [steps, setSteps] = useState(6200);\r
  return (\r
    <section className="grid w-80 justify-items-center gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="justify-self-start text-sm font-semibold text-slate-900">오늘 걸음 수</h3>\r
      <Gauge\r
        value={steps}\r
        max={10000}\r
        target={8000}\r
        label="오늘 걸음 수"\r
        format={(value) => value.toLocaleString("ko-KR")}\r
        targetLabel={(target) => \`목표 \${target}\`}\r
      />\r
      <p role="status" className="h-4 text-xs text-emerald-700">\r
        {steps >= 8000 ? "목표를 채웠어요" : ""}\r
      </p>\r
      <div className="flex gap-2">\r
        <button\r
          type="button"\r
          disabled={steps >= 10000}\r
          onClick={() => setSteps((value) => Math.min(value + 1000, 10000))}\r
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-sm font-semibold text-white disabled:opacity-40"\r
        >\r
          1,000걸음 더하기\r
        </button>\r
        <button\r
          type="button"\r
          onClick={() => setSteps(6200)}\r
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm"\r
        >\r
          처음부터\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};