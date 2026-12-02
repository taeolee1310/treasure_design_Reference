var e=`import { useState } from "react";\r
\r
const DAYS = [\r
  { day: "월", entries: [["08:10", "출근길에 장바구니만 채워 뒀어요"]] },\r
  { day: "화", entries: [["21:30", "아이를 재우고 주문하려는데 새벽배송 마감이 지나 있었어요"]] },\r
  { day: "수", entries: [] },\r
  { day: "목", entries: [["21:45", "어제 담은 걸 결제했어요. 마감 시간을 미리 알고 싶어요"]] },\r
  { day: "금", entries: [["12:20", "점심시간에 쿠폰만 확인했어요"]] },\r
  { day: "토", entries: [["22:05", "주말 장보기를 몰아서 했어요"]] },\r
  { day: "일", entries: [] },\r
] as const;\r
\r
export function DiaryStudyDemo() {\r
  const [day, setDay] = useState("화");\r
  const current = DAYS.find((item) => item.day === day) ?? DAYS[0];\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-sm font-semibold text-slate-900">참가자 4번의 일주일 기록</h3>\r
      <div className="grid grid-cols-7 gap-1">\r
        {DAYS.map((item) => (\r
          <button\r
            key={item.day}\r
            type="button"\r
            aria-pressed={day === item.day}\r
            onClick={() => setDay(item.day)}\r
            className="grid justify-items-center gap-1 rounded-lg py-1.5 text-sm text-slate-700 aria-pressed:bg-slate-900 aria-pressed:text-white"\r
          >\r
            {item.day}\r
            <span\r
              aria-hidden="true"\r
              className={\`size-1.5 rounded-full \${item.entries.length ? "bg-blue-500" : "bg-transparent"}\`}\r
            />\r
          </button>\r
        ))}\r
      </div>\r
      <div\r
        aria-live="polite"\r
        className="min-h-14 rounded-lg bg-slate-50 p-3 text-sm text-slate-800"\r
      >\r
        {current.entries.length === 0 ? (\r
          <p className="text-slate-500">기록 없음</p>\r
        ) : (\r
          current.entries.map(([time, text]) => (\r
            <p key={time}>\r
              <span className="mr-2 text-xs text-slate-500 tabular-nums">{time}</span>\r
              {text}\r
            </p>\r
          ))\r
        )}\r
      </div>\r
      <p className="text-xs text-slate-600">7일 중 결제는 모두 밤 9시 이후였어요</p>\r
    </section>\r
  );\r
}\r
`;export{e as default};