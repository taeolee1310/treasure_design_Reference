var e=`import { useState } from "react";\r
import { RatingBadge } from "@/shared/ui/patterns/rating-badge/RatingBadge";\r
\r
const CAFES = [\r
  { name: "숲속 카페", score: 4.9, count: 7 },\r
  { name: "한강 브루어리", score: 4.6, count: 1284 },\r
  { name: "골목 베이커리", score: 4.4, count: 356 },\r
];\r
\r
export function RatingBadgeDemo() {\r
  const [sort, setSort] = useState<"score" | "count">("score");\r
  const sorted = [...CAFES].sort((a, b) =>\r
    sort === "score" ? b.score - a.score : b.count - a.count,\r
  );\r
  return (\r
    <section className="grid w-80 gap-3">\r
      <div className="flex gap-1 text-xs">\r
        {(["score", "count"] as const).map((value) => (\r
          <button\r
            key={value}\r
            type="button"\r
            aria-pressed={sort === value}\r
            onClick={() => setSort(value)}\r
            className="rounded-full border border-slate-200 px-3 py-1 aria-pressed:border-slate-900 aria-pressed:bg-slate-900 aria-pressed:text-white"\r
          >\r
            {value === "score" ? "평점순" : "리뷰 많은 순"}\r
          </button>\r
        ))}\r
      </div>\r
      <ul className="grid gap-2">\r
        {sorted.map((cafe) => (\r
          <li\r
            key={cafe.name}\r
            className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3"\r
          >\r
            <span className="size-12 rounded-xl bg-gradient-to-br from-amber-100 to-orange-200" />\r
            <span className="grid gap-0.5">\r
              <b className="text-sm text-slate-900">{cafe.name}</b>\r
              <RatingBadge score={cafe.score} count={cafe.count} />\r
            </span>\r
          </li>\r
        ))}\r
      </ul>\r
    </section>\r
  );\r
}\r
`;export{e as default};