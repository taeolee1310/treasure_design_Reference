var e=`import { useState } from "react";\r
\r
import { QuickDateChips } from "@/shared/ui/patterns/quick-date-chips/QuickDateChips";\r
\r
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;\r
// Fixed Monday so the chips read the same every day; use new Date() in a real app.\r
const TODAY = new Date(2026, 10, 23);\r
const addDays = (days: number) =>\r
  new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + days);\r
const OPTIONS = [\r
  { label: "오늘", date: addDays(0) },\r
  { label: "내일", date: addDays(1) },\r
  { label: "이번 주말", date: addDays(6 - TODAY.getDay()) },\r
  { label: "다음 주 월요일", date: addDays((8 - TODAY.getDay()) % 7 || 7) },\r
];\r
\r
export function QuickDateChipsDemo() {\r
  const [date, setDate] = useState<Date | null>(null);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <QuickDateChips\r
        label="받는 날"\r
        options={OPTIONS}\r
        value={date}\r
        onChange={setDate}\r
        customLabel="직접 고르기"\r
      />\r
      <p className="min-h-5 text-sm text-slate-700">\r
        {date\r
          ? \`\${date.getMonth() + 1}월 \${date.getDate()}일 (\${WEEKDAYS[date.getDay()]})에 받아요\`\r
          : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};