var e=`import { useState } from "react";\r
\r
import {\r
  RecurrencePicker,\r
  type Recurrence,\r
  type RecurrenceLabels,\r
} from "@/shared/ui/patterns/recurrence-picker/RecurrencePicker";\r
\r
const LABELS: RecurrenceLabels = {\r
  repeat: "반복",\r
  frequencies: { daily: "매일", weekly: "매주", monthly: "매월" },\r
  weekdays: ["일", "월", "화", "수", "목", "금", "토"],\r
  ends: "종료",\r
  never: "계속 반복",\r
  after: "횟수",\r
  times: "회 후 종료",\r
};\r
\r
/** The rule as one sentence, so people can check what they set. */\r
function describe(rule: Recurrence) {\r
  const days = rule.weekdays.map((day) => LABELS.weekdays[day]).join(", ");\r
  const base =\r
    rule.frequency === "weekly"\r
      ? days\r
        ? \`매주 \${days}요일마다\`\r
        : "요일을 골라 주세요"\r
      : \`\${LABELS.frequencies[rule.frequency]}\`;\r
  return rule.end.type === "count"\r
    ? \`\${base} · \${rule.end.count}회 반복해요\`\r
    : \`\${base} · 끝없이 반복해요\`;\r
}\r
\r
export function RecurrencePickerDemo() {\r
  const [rule, setRule] = useState<Recurrence>({\r
    frequency: "weekly",\r
    weekdays: [1, 3],\r
    end: { type: "count", count: 10 },\r
  });\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <RecurrencePicker value={rule} onChange={setRule} labels={LABELS} />\r
      <p aria-live="polite" className="rounded-lg bg-slate-100 px-3 py-2 text-sm text-slate-800">\r
        {describe(rule)}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};