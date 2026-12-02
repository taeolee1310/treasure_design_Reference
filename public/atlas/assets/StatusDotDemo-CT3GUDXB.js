var e=`import { useState } from "react";\r
\r
import { StatusDot, type Status } from "@/shared/ui/patterns/status-dot/StatusDot";\r
\r
const LABELS: Record<Status, string> = {\r
  success: "정상",\r
  warning: "지연",\r
  error: "장애",\r
  idle: "점검",\r
};\r
const SNAPSHOTS: readonly (readonly Status[])[] = [\r
  ["success", "warning", "success"],\r
  ["success", "success", "error"],\r
];\r
\r
export function StatusDotDemo() {\r
  const [snapshot, setSnapshot] = useState(0);\r
  const services = ["API", "결제", "메일 발송"].map((name, index) => ({\r
    name,\r
    status: SNAPSHOTS[snapshot]![index]!,\r
  }));\r
\r
  return (\r
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white">\r
      <ul className="divide-y divide-slate-100">\r
        {services.map((service) => (\r
          <li key={service.name} className="flex items-center justify-between px-4 py-2.5 text-sm">\r
            {service.name}\r
            <StatusDot status={service.status} label={LABELS[service.status]} />\r
          </li>\r
        ))}\r
      </ul>\r
      <button\r
        type="button"\r
        onClick={() => setSnapshot((value) => (value + 1) % SNAPSHOTS.length)}\r
        className="w-full border-t border-slate-100 py-2 text-xs text-slate-600 hover:bg-slate-50"\r
      >\r
        새로 고침\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};