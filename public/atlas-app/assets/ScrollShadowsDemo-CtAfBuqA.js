var e=`import { ScrollShadows } from "@/shared/ui/patterns/scroll-shadows/ScrollShadows";\r
\r
const NOTICES = [\r
  { date: "11월 24일", title: "연말 휴무 일정 안내" },\r
  { date: "11월 25일", title: "사내 카페 메뉴 변경" },\r
  { date: "11월 26일", title: "보안 교육 신청 마감" },\r
  { date: "11월 27일", title: "주차장 도색 공사" },\r
  { date: "11월 27일", title: "복지 포인트 지급" },\r
  { date: "11월 28일", title: "엘리베이터 점검" },\r
  { date: "11월 28일", title: "송년회 장소 투표" },\r
  { date: "11월 29일", title: "새 회의실 예약 방법" },\r
] as const;\r
\r
export function ScrollShadowsDemo() {\r
  return (\r
    <section className="w-full max-w-xs space-y-2">\r
      <h3 className="text-base font-semibold text-slate-900">이번 주 공지</h3>\r
      <ScrollShadows label="이번 주 공지" heightClass="h-44">\r
        <ul className="divide-y divide-slate-100">\r
          {NOTICES.map((notice) => (\r
            <li key={notice.title} className="flex justify-between gap-3 px-4 py-3 text-sm">\r
              <span className="text-slate-800">{notice.title}</span>\r
              <span className="shrink-0 text-slate-400">{notice.date}</span>\r
            </li>\r
          ))}\r
        </ul>\r
      </ScrollShadows>\r
    </section>\r
  );\r
}\r
`;export{e as default};