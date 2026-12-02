var e=`import { useState } from "react";\r
\r
import { DatePicker } from "@/shared/ui/patterns/date-picker/DatePicker";\r
\r
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;\r
// Fixed "today" so the demo reads the same every day.\r
const TODAY = new Date(2026, 10, 23);\r
const formatDay = (date: Date) =>\r
  \`\${date.getMonth() + 1}월 \${date.getDate()}일 (\${WEEKDAYS[date.getDay()]})\`;\r
\r
export function DatePickerDemo() {\r
  const [date, setDate] = useState<Date | null>(null);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2 pb-72">\r
      <DatePicker\r
        label="방문 날짜"\r
        placeholder="날짜를 고르세요"\r
        value={date}\r
        onChange={setDate}\r
        today={TODAY}\r
        min={TODAY}\r
        weekdays={WEEKDAYS}\r
        formatDay={formatDay}\r
        formatMonth={(month) => \`\${month.getFullYear()}년 \${month.getMonth() + 1}월\`}\r
      />\r
      <p className="text-sm text-slate-600">{date ? \`\${formatDay(date)}에 방문해요\` : ""}</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};