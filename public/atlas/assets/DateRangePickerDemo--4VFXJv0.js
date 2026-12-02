var e=`import { useState } from "react";\r
\r
import {\r
  DateRangePicker,\r
  type DateRange,\r
} from "@/shared/ui/patterns/date-range-picker/DateRangePicker";\r
\r
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;\r
const TODAY = new Date(2026, 10, 23);\r
const formatDay = (date: Date) =>\r
  \`\${date.getMonth() + 1}월 \${date.getDate()}일 (\${WEEKDAYS[date.getDay()]})\`;\r
\r
export function DateRangePickerDemo() {\r
  const [range, setRange] = useState<DateRange>({ start: null, end: null });\r
  const nights =\r
    range.start && range.end\r
      ? Math.round((range.end.getTime() - range.start.getTime()) / 86_400_000)\r
      : 0;\r
\r
  return (\r
    <div className="space-y-2">\r
      <DateRangePicker\r
        value={range}\r
        onChange={setRange}\r
        month={TODAY}\r
        min={TODAY}\r
        startLabel="체크인"\r
        endLabel="체크아웃"\r
        insideLabel="숙박"\r
        weekdays={WEEKDAYS}\r
        formatDay={formatDay}\r
        formatMonth={(month) => \`\${month.getFullYear()}년 \${month.getMonth() + 1}월\`}\r
      />\r
      <p aria-live="polite" className="min-h-5 text-sm text-slate-700">\r
        {range.start && range.end\r
          ? \`\${formatDay(range.start)} – \${formatDay(range.end)} · \${nights}박\`\r
          : range.start\r
            ? "체크아웃 날짜를 골라 주세요"\r
            : "체크인 날짜를 골라 주세요"}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};