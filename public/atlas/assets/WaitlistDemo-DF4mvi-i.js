var e=`import { useState } from "react";\r
\r
import { Waitlist } from "@/shared/ui/patterns/waitlist/Waitlist";\r
\r
export function WaitlistDemo() {\r
  const [booked, setBooked] = useState(false);\r
  return (\r
    <section className="w-80 space-y-2 rounded-xl border border-slate-200 bg-white p-3">\r
      <h3 className="text-sm font-semibold text-slate-900">한강 재즈 나이트 · 노들섬</h3>\r
      <Waitlist\r
        sessions={[\r
          { id: "sat", label: "12월 19일 (토) 19:00", seatsLeft: 0, waiting: 12 },\r
          { id: "sun-day", label: "12월 20일 (일) 15:00", seatsLeft: 0, waiting: 4 },\r
          { id: "sun-night", label: "12월 20일 (일) 19:00", seatsLeft: 3, waiting: 0 },\r
        ]}\r
        maxSeats={2}\r
        onBook={() => setBooked(true)}\r
        labels={{\r
          session: "매진된 회차",\r
          soldOut: (waiting) => \`매진 · 대기 \${waiting}명\`,\r
          openInstead: (session, seats) => \`\${session}은 \${seats}석 남았어요\`,\r
          book: "예매하기",\r
          seats: "좌석 수",\r
          fewer: "좌석 줄이기",\r
          more: "좌석 늘리기",\r
          join: "빈자리 알림 신청",\r
          joined: (position, session, seats) => \`\${session} · \${seats}석 · 대기 \${position}번째\`,\r
          terms:\r
            "빈자리가 나면 알림을 보내요. 알림을 받고 30분 안에 결제하지 않으면 다음 순서로 넘어가요",\r
          leave: "대기 취소",\r
          left: "대기를 취소했어요",\r
        }}\r
      />\r
      {booked ? <p className="text-xs text-emerald-700">예매 화면으로 이동해요</p> : null}\r
    </section>\r
  );\r
}\r
`;export{e as default};