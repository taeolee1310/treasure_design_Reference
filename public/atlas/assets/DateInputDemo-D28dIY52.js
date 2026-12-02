var e=`import { useState } from "react";\r
\r
import { DateInput } from "@/shared/ui/patterns/date-input/DateInput";\r
\r
export function DateInputDemo() {\r
  const [text, setText] = useState("");\r
  const [date, setDate] = useState<Date | null>(null);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <DateInput\r
        label="생년월일"\r
        hint="YYYY.MM.DD"\r
        incompleteText="8자리 숫자로 입력해 주세요"\r
        invalidText="없는 날짜예요"\r
        value={text}\r
        onChange={(value, parsed) => {\r
          setText(value);\r
          setDate(parsed);\r
        }}\r
      />\r
      <p className="min-h-5 text-sm text-slate-700">\r
        {date ? \`\${date.getFullYear()}년 \${date.getMonth() + 1}월 \${date.getDate()}일\` : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};