var e=`import { useState } from "react";\r
\r
import { SeatMap } from "@/shared/ui/patterns/seat-map/SeatMap";\r
\r
const BOOKED = ["A1", "A2", "A7", "B4", "B5", "C1", "C2", "C8", "D5", "D6", "E4", "E5"];\r
const PRICE = 14000;\r
\r
export function SeatMapDemo() {\r
  const [seats, setSeats] = useState<readonly string[]>([]);\r
\r
  return (\r
    <section className="w-full max-w-sm space-y-2 rounded-xl border border-slate-200 bg-white p-3">\r
      <h3 className="text-sm font-semibold text-slate-900">12월 12일 19:30 · 2관</h3>\r
      <SeatMap\r
        rows={["A", "B", "C", "D", "E"]}\r
        seatsPerRow={8}\r
        aisleAfter={4}\r
        booked={BOOKED}\r
        maxSelected={4}\r
        onChange={setSeats}\r
        labels={{\r
          map: "좌석 배치도",\r
          screen: "스크린",\r
          available: "선택 가능",\r
          selected: "선택함",\r
          booked: "예매됨",\r
        }}\r
      />\r
      <p\r
        role="status"\r
        className="flex justify-between border-t border-slate-100 pt-2 text-sm text-slate-700"\r
      >\r
        {seats.length === 0 ? (\r
          <span className="text-slate-500">좌석을 골라 주세요</span>\r
        ) : (\r
          <>\r
            <span>\r
              선택 좌석 <strong className="text-slate-900">{seats.join(", ")}</strong>\r
            </span>\r
            <span className="tabular-nums">\r
              {seats.length}명 · {(seats.length * PRICE).toLocaleString("ko-KR")}원\r
            </span>\r
          </>\r
        )}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};