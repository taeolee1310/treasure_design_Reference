var e=`import { useState } from "react";\r
import {\r
  TrendingSearches,\r
  type TrendingItem,\r
} from "@/shared/ui/patterns/trending-searches/TrendingSearches";\r
\r
const PERIODS: Record<string, { label: string; basis: string; items: readonly TrendingItem[] }> = {\r
  now: {\r
    label: "지금",\r
    basis: "오늘 14:00 기준, 최근 1시간",\r
    items: [\r
      { term: "겨울 패딩", change: "up" },\r
      { term: "전기요", change: "new" },\r
      { term: "니트", change: "same" },\r
      { term: "부츠", change: "down" },\r
    ],\r
  },\r
  week: {\r
    label: "이번 주",\r
    basis: "11월 17일~23일 기준",\r
    items: [\r
      { term: "니트", change: "same" },\r
      { term: "겨울 패딩", change: "up" },\r
      { term: "가습기", change: "new" },\r
      { term: "전기요", change: "down" },\r
    ],\r
  },\r
};\r
\r
export function TrendingSearchesDemo() {\r
  const [period, setPeriod] = useState("now");\r
  const [searched, setSearched] = useState("");\r
  const current = PERIODS[period] ?? PERIODS.now!;\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <fieldset className="flex gap-1 rounded-lg bg-slate-100 p-1 text-sm">\r
        <legend className="sr-only">집계 기간</legend>\r
        {Object.entries(PERIODS).map(([id, { label }]) => (\r
          <label\r
            key={id}\r
            className="flex-1 cursor-pointer rounded-md py-1 text-center text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm"\r
          >\r
            <input\r
              type="radio"\r
              name="trending-period"\r
              className="sr-only"\r
              checked={period === id}\r
              onChange={() => setPeriod(id)}\r
            />\r
            {label}\r
          </label>\r
        ))}\r
      </fieldset>\r
      <TrendingSearches\r
        items={current.items}\r
        basis={current.basis}\r
        onSelect={setSearched}\r
        title="인기 검색어"\r
        changeLabels={{ up: "상승", down: "하락", same: "변동 없음", new: "새로 들어옴" }}\r
      />\r
      <p role="status" className="h-4 text-xs text-slate-600">\r
        {searched ? \`\${searched} 검색 결과\` : ""}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};