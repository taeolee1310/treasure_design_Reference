var e=`import { useEffect, useState } from "react";\r
import { AgentSteps, type AgentStep } from "@/shared/ui/patterns/agent-steps/AgentSteps";\r
\r
const PLAN = [\r
  { id: "find", title: "자료 찾기", detail: "매출 문서 3개를 찾았어요" },\r
  { id: "table", title: "표로 정리", detail: "요일별 매출 표를 만들었어요" },\r
  { id: "summary", title: "요약 쓰기", detail: "주말 매출이 가장 높아요" },\r
];\r
const STATUS = { done: "완료", running: "진행 중", waiting: "대기", failed: "실패" };\r
\r
export function AgentStepsDemo() {\r
  const [run, setRun] = useState(0);\r
  const [progress, setProgress] = useState(0);\r
\r
  useEffect(() => {\r
    if (progress >= PLAN.length) return;\r
    const timer = window.setTimeout(() => setProgress((value) => value + 1), 1200);\r
    return () => window.clearTimeout(timer);\r
  }, [progress, run]);\r
\r
  const steps: AgentStep[] = PLAN.map((step, index) => ({\r
    id: step.id,\r
    title: step.title,\r
    status: index < progress ? "done" : index === progress ? "running" : "waiting",\r
    detail: index < progress ? step.detail : undefined,\r
  }));\r
\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <p className="max-w-[85%] justify-self-end rounded-2xl rounded-br-sm bg-slate-900 px-3 py-2 text-sm text-white">\r
        지난주 매출을 표로 정리해 줘\r
      </p>\r
      <AgentSteps label="작업 단계" steps={steps} statusLabels={STATUS} />\r
      <div className="flex items-center justify-between">\r
        <p role="status" className="text-xs text-emerald-700">\r
          {progress >= PLAN.length ? "작업을 마쳤어요" : ""}\r
        </p>\r
        <button\r
          type="button"\r
          onClick={() => {\r
            setProgress(0);\r
            setRun((value) => value + 1);\r
          }}\r
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
        >\r
          다시 실행\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};