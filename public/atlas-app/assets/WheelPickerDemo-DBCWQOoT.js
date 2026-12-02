var e=`import { useState } from "react";\r
\r
import { WheelPicker } from "@/shared/ui/patterns/wheel-picker/WheelPicker";\r
\r
const PERIODS = ["오전", "오후"] as const;\r
const HOURS = Array.from({ length: 12 }, (_, index) => String(index + 1));\r
const MINUTES = Array.from({ length: 12 }, (_, index) => String(index * 5).padStart(2, "0"));\r
\r
export function WheelPickerDemo() {\r
  const [period, setPeriod] = useState("오전");\r
  const [hour, setHour] = useState("7");\r
  const [minute, setMinute] = useState("30");\r
\r
  return (\r
    <div className="flex flex-col items-center gap-3">\r
      <WheelPicker\r
        label="알람 시간"\r
        columns={[\r
          { label: "오전 오후", options: PERIODS, value: period, onChange: setPeriod },\r
          { label: "시", options: HOURS, value: hour, onChange: setHour },\r
          { label: "분", options: MINUTES, value: minute, onChange: setMinute },\r
        ]}\r
      />\r
      <p aria-live="polite" className="text-sm text-slate-700">\r
        {period} {hour}:{minute}에 알람이 울려요\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};