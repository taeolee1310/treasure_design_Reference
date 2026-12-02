var e=`import { TimeZoneConverter } from "@/shared/ui/patterns/time-zone-converter/TimeZoneConverter";\r
\r
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];\r
\r
export function TimeZoneConverterDemo() {\r
  return (\r
    <section className="w-80 space-y-2 rounded-xl border border-slate-200 bg-white p-4">\r
      <h3 className="text-sm font-semibold text-slate-900">디자인 리뷰 시간 정하기</h3>\r
      <TimeZoneConverter\r
        base={{ zone: "Asia/Seoul", label: "서울" }}\r
        cities={[\r
          { zone: "America/New_York", label: "뉴욕" },\r
          { zone: "Europe/London", label: "런던" },\r
        ]}\r
        initialDate="2026-12-15"\r
        initialMinutes={10 * 60}\r
        labels={{\r
          date: "날짜 (서울)",\r
          time: (city) => \`\${city} 시간\`,\r
          dateText: (time) => \`\${time.month}월 \${time.day}일 (\${WEEKDAYS[time.weekday]})\`,\r
          previousDay: "전날",\r
          nextDay: "다음 날",\r
          outsideHours: "업무 시간 밖",\r
          gap: (hours) => (hours < 0 ? \`\${-hours}시간 늦음\` : \`\${hours}시간 빠름\`),\r
        }}\r
      />\r
    </section>\r
  );\r
}\r
`;export{e as default};