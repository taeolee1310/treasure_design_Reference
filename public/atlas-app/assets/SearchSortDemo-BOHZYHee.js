var e=`import { useState } from "react";\r
import { SearchSort } from "@/shared/ui/patterns/search-sort/SearchSort";\r
\r
const ITEMS = [\r
  { name: "린넨 셔츠", price: 29000, reviews: 120 },\r
  { name: "린넨 바지", price: 35000, reviews: 48 },\r
  { name: "린넨 원피스", price: 49000, reviews: 210 },\r
  { name: "린넨 셔츠 반팔", price: 25000, reviews: 86 },\r
];\r
\r
const OPTIONS = [\r
  { value: "recommended", label: "추천순" },\r
  { value: "low", label: "낮은 가격순" },\r
  { value: "high", label: "높은 가격순" },\r
  { value: "reviews", label: "리뷰 많은순" },\r
];\r
\r
function sorted(order: string) {\r
  if (order === "low") return [...ITEMS].sort((a, b) => a.price - b.price);\r
  if (order === "high") return [...ITEMS].sort((a, b) => b.price - a.price);\r
  if (order === "reviews") return [...ITEMS].sort((a, b) => b.reviews - a.reviews);\r
  return ITEMS;\r
}\r
\r
export function SearchSortDemo() {\r
  const [order, setOrder] = useState("recommended");\r
  return (\r
    <section className="grid h-72 w-80 content-start gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <div className="flex items-center justify-between">\r
        <h3 className="text-sm font-bold text-slate-900">린넨 검색 결과 {ITEMS.length}개</h3>\r
        <SearchSort options={OPTIONS} value={order} onChange={setOrder} label="정렬" />\r
      </div>\r
      <ul className="grid gap-2 text-sm">\r
        {sorted(order).map((item) => (\r
          <li key={item.name} className="flex justify-between text-slate-800">\r
            {item.name}\r
            <span className="text-slate-500 tabular-nums">\r
              {item.price.toLocaleString("ko-KR")}원 · 리뷰 {item.reviews}\r
            </span>\r
          </li>\r
        ))}\r
      </ul>\r
    </section>\r
  );\r
}\r
`;export{e as default};