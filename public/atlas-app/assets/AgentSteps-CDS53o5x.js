var e=`export interface AgentStep {\r
  readonly id: string;\r
  readonly title: string;\r
  readonly status: "done" | "running" | "waiting" | "failed";\r
  /** Short result or detail, shown under the title. */\r
  readonly detail?: string;\r
}\r
\r
export interface AgentStepsProps {\r
  readonly label: string;\r
  readonly steps: readonly AgentStep[];\r
  readonly statusLabels?: Record<AgentStep["status"], string>;\r
}\r
\r
const DEFAULT_STATUS = { done: "완료", running: "진행 중", waiting: "대기", failed: "실패" };\r
\r
function Mark({ status }: { readonly status: AgentStep["status"] }) {\r
  if (status === "done")\r
    return (\r
      <span className="grid size-5 place-items-center rounded-full bg-emerald-500 text-[11px] text-white">\r
        ✓\r
      </span>\r
    );\r
  if (status === "failed")\r
    return (\r
      <span className="grid size-5 place-items-center rounded-full bg-rose-500 text-[11px] text-white">\r
        !\r
      </span>\r
    );\r
  if (status === "running")\r
    return (\r
      <span className="size-5 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600 motion-reduce:animate-none" />\r
    );\r
  return <span className="size-5 rounded-full border-2 border-slate-200" />;\r
}\r
\r
/**\r
 * What an agent is doing, as an ordered list: finished steps with their result, the\r
 * current step with a spinner, and the ones still waiting. Each step says its state in\r
 * words, and the list is a live region so progress is announced.\r
 */\r
export function AgentSteps({ label, steps, statusLabels = DEFAULT_STATUS }: AgentStepsProps) {\r
  return (\r
    <ol aria-label={label} aria-live="polite" className="grid gap-0">\r
      {steps.map((step, index) => (\r
        <li key={step.id} className="relative flex gap-3 pb-3 last:pb-0">\r
          {index < steps.length - 1 ? (\r
            <span\r
              aria-hidden="true"\r
              className="absolute top-6 bottom-0 left-2.5 w-px bg-slate-200"\r
            />\r
          ) : null}\r
          <span aria-hidden="true" className="relative shrink-0">\r
            <Mark status={step.status} />\r
          </span>\r
          <span className="min-w-0">\r
            <span\r
              className={\`block text-sm \${step.status === "waiting" ? "text-slate-400" : "font-medium text-slate-900"}\`}\r
            >\r
              {step.title}\r
              <span className="sr-only">, {statusLabels[step.status]}</span>\r
            </span>\r
            {step.detail ? (\r
              <span className="block text-xs text-slate-500">{step.detail}</span>\r
            ) : null}\r
          </span>\r
        </li>\r
      ))}\r
    </ol>\r
  );\r
}\r
`;export{e as default};