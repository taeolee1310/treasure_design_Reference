var e=`import { useState } from "react";\r
\r
import { TimeSlots } from "@/shared/ui/patterns/time-slots/TimeSlots";\r
\r
const SLOTS = [\r
  { time: "10:00", available: true },\r
  { time: "10:30", available: false },\r
  { time: "11:00", available: true },\r
  { time: "11:30", available: true },\r
  { time: "13:00", available: false },\r
  { time: "13:30", available: true },\r
] as const;\r
\r
export function TimeSlotsDemo() {\r
  const [time, setTime] = useState<string | null>(null);\r
  const [booked, setBooked] = useState(false);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <TimeSlots\r
        label="11월 24일 (화) 예약 시간"\r
        fullLabel="마감"\r
        slots={SLOTS}\r
        value={time}\r
        onChange={(next) => {\r
          setTime(next);\r
          setBooked(false);\r
        }}\r
      />\r
      <button\r
        type="button"\r
        disabled={!time}\r
        onClick={() => setBooked(true)}\r
        className="w-full rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white disabled:bg-slate-200 disabled:text-slate-500"\r
      >\r
        {time ? \`\${time} 예약하기\` : "시간을 골라 주세요"}\r
      </button>\r
      <p role="status" className="min-h-5 text-center text-sm text-emerald-700">\r
        {booked && time ? \`11월 24일 \${time}로 예약했어요\` : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};