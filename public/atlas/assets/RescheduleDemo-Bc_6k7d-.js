var e=`import { Reschedule } from "@/shared/ui/patterns/reschedule/Reschedule";\r
\r
const DAYS = [\r
  { id: "fri", label: "12월 11일 (금)", short: "11 금", taken: ["13:00", "16:00"] },\r
  {\r
    id: "sat",\r
    label: "12월 12일 (토)",\r
    short: "12 토",\r
    surcharge: 3000,\r
    taken: ["10:00", "14:00", "15:00"],\r
  },\r
  {\r
    id: "sun",\r
    label: "12월 13일 (일)",\r
    short: "13 일",\r
    surcharge: 3000,\r
    taken: ["11:00", "13:00", "16:00"],\r
  },\r
  { id: "mon", label: "12월 14일 (월)", short: "14 월", taken: [] },\r
];\r
const TIMES = ["10:00", "11:00", "13:00", "14:00", "15:00", "16:00"];\r
\r
export function RescheduleDemo() {\r
  return (\r
    <section className="w-80 rounded-xl border border-slate-200 bg-white p-3">\r
      <Reschedule\r
        days={DAYS}\r
        times={TIMES}\r
        booking={{ dayId: "fri", time: "15:00" }}\r
        labels={{\r
          current: "성수 헤어 · 커트 · 지수",\r
          day: "날짜",\r
          time: "시간",\r
          currentSlot: "지금",\r
          pick: "새 시간을 고르세요. 바꾸기 전까지 지금 예약은 그대로예요",\r
          change: (from, to, extra) =>\r
            \`\${from} → \${to} · \${\r
              extra > 0\r
                ? \`주말 요금 +\${extra.toLocaleString("ko-KR")}원\`\r
                : extra < 0\r
                  ? \`\${(-extra).toLocaleString("ko-KR")}원 돌려받음\`\r
                  : "요금 그대로"\r
            }\`,\r
          confirm: (to) => \`\${to}으로 변경\`,\r
          choose: "새 시간을 고르세요",\r
          moved: (to) => \`예약을 \${to}으로 옮겼어요\`,\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};