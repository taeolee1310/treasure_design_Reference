var e=`import { useState } from "react";\r
\r
import { FareCalendar, type FareDay } from "@/shared/ui/patterns/fare-calendar/FareCalendar";\r
\r
const WEEKDAYS = ["월", "화", "수", "목", "금", "토", "일"];\r
// Lowest one-way fares (in 만원) from Monday 7 December, three weeks.\r
const FARES = [\r
  9.2,\r
  7.9,\r
  7.6,\r
  9.8,\r
  12.8,\r
  8.4,\r
  11.2,\r
  8.8,\r
  6.9,\r
  7.4,\r
  9.6,\r
  13.5,\r
  10.2,\r
  12.0,\r
  9.1,\r
  8.0,\r
  10.4,\r
  14.9,\r
  null,\r
  11.3,\r
  9.9,\r
];\r
const DAYS: readonly FareDay[] = FARES.map((fare, index) => ({\r
  date: \`2026-12-\${String(7 + index).padStart(2, "0")}\`,\r
  price: fare === null ? null : Math.round(fare * 10000),\r
}));\r
\r
const won = (price: number) => \`\${price.toLocaleString("ko-KR")}원\`;\r
const dayText = (day: FareDay, weekday: number) =>\r
  \`12월 \${Number(day.date.slice(8))}일 (\${WEEKDAYS[weekday]})\`;\r
\r
export function FareCalendarDemo() {\r
  const [selected, setSelected] = useState<{ day: FareDay; weekday: number } | null>(null);\r
\r
  return (\r
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="text-base font-semibold text-slate-900">김포 → 김해 · 성인 1명</h3>\r
      <FareCalendar\r
        days={DAYS}\r
        selected={selected?.day.date ?? null}\r
        onSelect={(day) => setSelected({ day, weekday: DAYS.indexOf(day) % 7 })}\r
        labels={{\r
          weekdays: WEEKDAYS,\r
          previous: "이전 주",\r
          next: "다음 주",\r
          lowest: "최저",\r
          soldOut: "매진",\r
          shortPrice: (price) => \`\${(price / 10000).toFixed(1)}만\`,\r
          dayName: (day, weekday, isLowest) =>\r
            \`\${dayText(day, weekday)}, \${day.price === null ? "매진" : won(day.price)}\${isLowest ? ", 최저가" : ""}\`,\r
        }}\r
      />\r
      <p role="status" className="border-t border-slate-100 pt-2 text-sm text-slate-700">\r
        {selected?.day.price ? (\r
          <>\r
            {dayText(selected.day, selected.weekday)} 출발 ·{" "}\r
            <strong className="text-slate-900">{won(selected.day.price)}</strong>\r
          </>\r
        ) : (\r
          <span className="text-slate-500">출발일을 고르세요</span>\r
        )}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};