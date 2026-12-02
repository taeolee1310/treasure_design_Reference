var e=`import { useState } from "react";\r
\r
import { TimePicker } from "@/shared/ui/patterns/time-picker/TimePicker";\r
\r
export function TimePickerDemo() {\r
  const [time, setTime] = useState("14:30");\r
  const [hour, minute] = time.split(":");\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <TimePicker\r
        label="픽업 시간"\r
        value={time}\r
        onChange={setTime}\r
        fromHour={10}\r
        toHour={20}\r
        minuteStep={10}\r
        hourLabel="시"\r
        minuteLabel="분"\r
      />\r
      <p className="text-sm text-slate-600">\r
        {Number(hour)}시 {minute}분에 찾으러 와요\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};