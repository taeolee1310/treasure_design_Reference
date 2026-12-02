var e=`import { StayAvailability } from "@/shared/ui/patterns/stay-availability/StayAvailability";\r
\r
const WEEKDAYS = ["월", "화", "수", "목", "금", "토", "일"];\r
// Two weeks from Monday 7 December; both Saturday nights are sold out.\r
const NIGHTS = Array.from({ length: 14 }, (_, index) => {\r
  const day = 7 + index;\r
  return { date: \`2026-12-\${String(day).padStart(2, "0")}\`, soldOut: day === 12 || day === 19 };\r
});\r
\r
const dateText = (index: number) =>\r
  \`\${Number(NIGHTS[index]!.date.slice(8))}일 (\${WEEKDAYS[index % 7]})\`;\r
\r
export function StayAvailabilityDemo() {\r
  return (\r
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="text-base font-semibold text-slate-900">성수 스테이 · 2명</h3>\r
      <StayAvailability\r
        nights={NIGHTS}\r
        labels={{\r
          weekdays: WEEKDAYS,\r
          soldOut: "매진",\r
          checkIn: "체크인",\r
          checkOut: "체크아웃",\r
          reset: "다시 고르기",\r
          dayName: (night, weekday) =>\r
            \`12월 \${Number(night.date.slice(8))}일 \${WEEKDAYS[weekday]}요일\${night.soldOut ? ", 이 날 밤 매진" : ""}\`,\r
          status: (range, lastCheckOut) => {\r
            if (range === null) return "체크인 날짜를 고르세요";\r
            if (range.checkOut === null) {\r
              return \`체크아웃은 \${dateText(lastCheckOut ?? range.checkIn)}까지 가능해요\`;\r
            }\r
            const nights = range.checkOut - range.checkIn;\r
            return \`12월 \${dateText(range.checkIn)} – \${dateText(range.checkOut)} · \${nights}박\`;\r
          },\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};