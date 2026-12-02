var e=`import { useState } from "react";\r
\r
import { MonthPicker, type YearMonth } from "@/shared/ui/patterns/month-picker/MonthPicker";\r
\r
const THIS_MONTH: YearMonth = { year: 2026, month: 11 };\r
\r
export function MonthPickerDemo() {\r
  const [value, setValue] = useState<YearMonth>(THIS_MONTH);\r
\r
  return (\r
    <div className="space-y-2">\r
      <MonthPicker\r
        label="정산 월"\r
        value={value}\r
        onChange={setValue}\r
        max={THIS_MONTH}\r
        monthLabel={(month) => \`\${month}월\`}\r
        yearLabel={(year) => \`\${year}년\`}\r
      />\r
      <p className="text-sm text-slate-600">\r
        {value.year}년 {value.month}월 정산 내역을 보여 드려요\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};