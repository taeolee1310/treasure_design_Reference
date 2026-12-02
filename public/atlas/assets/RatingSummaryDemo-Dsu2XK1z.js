var e=`import { useState } from "react";\r
import { RatingSummary } from "@/shared/ui/patterns/rating-summary/RatingSummary";\r
\r
const REVIEWS = [\r
  { id: 1, stars: 5, body: "핏이 딱 좋아요" },\r
  { id: 2, stars: 4, body: "색이 사진보다 조금 진해요" },\r
  { id: 3, stars: 2, body: "배송이 늦었어요" },\r
];\r
\r
export function RatingSummaryDemo() {\r
  const [filter, setFilter] = useState<number | null>(null);\r
  const shown = REVIEWS.filter((review) => filter === null || review.stars === filter);\r
  return (\r
    <section className="grid w-80 gap-3">\r
      <RatingSummary\r
        average={4.6}\r
        counts={[812, 301, 98, 41, 32]}\r
        filter={filter}\r
        onFilter={setFilter}\r
        totalLabel={(total) => \`리뷰 \${total.toLocaleString("ko-KR")}개\`}\r
        rowLabel={(stars, count) => \`\${stars}점 \${count.toLocaleString("ko-KR")}개\`}\r
      />\r
      <p role="status" className="text-xs text-slate-600">\r
        {filter === null ? "모든 리뷰" : \`\${filter}점 리뷰만 보는 중\`}\r
      </p>\r
      <ul className="grid gap-1.5 text-sm">\r
        {shown.map((review) => (\r
          <li key={review.id} className="rounded-lg bg-slate-50 px-3 py-2">\r
            <span className="text-amber-500">{"★".repeat(review.stars)}</span> {review.body}\r
          </li>\r
        ))}\r
      </ul>\r
    </section>\r
  );\r
}\r
`;export{e as default};