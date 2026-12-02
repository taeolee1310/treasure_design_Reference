var e=`import { MonthCalendar, type CalendarEvent } from "@/shared/ui/patterns/calendar/MonthCalendar";\r
\r
const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"] as const;\r
const TODAY = new Date(2026, 10, 23);\r
const EVENTS: readonly CalendarEvent[] = [\r
  { id: "review", date: "2026-11-03", title: "디자인 리뷰", time: "10:00" },\r
  { id: "lunch", date: "2026-11-11", title: "팀 점심", time: "12:00" },\r
  { id: "weekly", date: "2026-11-23", title: "주간 회의", time: "10:00" },\r
  { id: "one-on-one", date: "2026-11-23", title: "1:1 미팅", time: "15:00" },\r
  { id: "retro", date: "2026-11-27", title: "출시 회고", time: "16:00" },\r
];\r
\r
export function CalendarDemo() {\r
  return (\r
    <MonthCalendar\r
      month={TODAY}\r
      today={TODAY}\r
      events={EVENTS}\r
      emptyText="일정이 없어요"\r
      countLabel={(count) => \`일정 \${count}개\`}\r
      weekdays={WEEKDAYS}\r
      formatDay={(date) =>\r
        \`\${date.getMonth() + 1}월 \${date.getDate()}일 \${WEEKDAYS[date.getDay()]}요일\`\r
      }\r
      formatMonth={(month) => \`\${month.getFullYear()}년 \${month.getMonth() + 1}월\`}\r
    />\r
  );\r
}\r
`;export{e as default};