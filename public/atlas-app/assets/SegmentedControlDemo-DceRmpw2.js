var e=`import { useState } from "react";\r
\r
import { SegmentedControl } from "@/shared/ui/patterns/segmented-control/SegmentedControl";\r
\r
type Period = "day" | "week" | "month";\r
\r
const SPENDING: Record<Period, string> = {\r
  day: "32,000원",\r
  week: "184,500원",\r
  month: "742,300원",\r
};\r
\r
export function SegmentedControlDemo() {\r
  const [period, setPeriod] = useState<Period>("week");\r
\r
  return (\r
    <div className="flex flex-col items-center gap-4">\r
      <SegmentedControl\r
        label="조회 기간"\r
        value={period}\r
        onValueChange={setPeriod}\r
        options={[\r
          { value: "day", label: "일간" },\r
          { value: "week", label: "주간" },\r
          { value: "month", label: "월간" },\r
        ]}\r
      />\r
      <p className="text-sm text-slate-600">\r
        지출 합계{" "}\r
        <strong className="text-lg font-semibold text-slate-900">{SPENDING[period]}</strong>\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};