var e=`import { CalendarHeatmap } from "@/shared/ui/patterns/calendar-heatmap/CalendarHeatmap";\r
\r
const MINUTES = [\r
  30, 0, 20, 0, 45, 0, 60, 40, 0, 25, 0, 50, 0, 0, 35, 20, 0, 30, 0, 55, 70, 30, 0, 40, 0, 20, 0,\r
  60, 45, 0,\r
];\r
const ACTIVE = MINUTES.filter((minutes) => minutes > 0);\r
\r
export function CalendarHeatmapDemo() {\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <CalendarHeatmap\r
        title="11월 운동 기록"\r
        values={MINUTES}\r
        firstWeekday={6}\r
        weekdays={["월", "화", "수", "목", "금", "토", "일"]}\r
        describe={(day, minutes) =>\r
          minutes > 0 ? \`11월 \${day}일 · \${minutes}분\` : \`11월 \${day}일 · 쉰 날\`\r
        }\r
        lowLabel="적음"\r
        highLabel="많음"\r
      />\r
      <p className="text-xs text-slate-600">\r
        30일 중 {ACTIVE.length}일 운동, 한 번에 평균{" "}\r
        {Math.round(ACTIVE.reduce((a, b) => a + b, 0) / ACTIVE.length)}분\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};