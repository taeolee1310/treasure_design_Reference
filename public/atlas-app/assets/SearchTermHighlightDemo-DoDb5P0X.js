var e=`import { useState } from "react";\r
import { HighlightText } from "@/shared/ui/patterns/search-term-highlight/HighlightText";\r
\r
const ITEMS = [\r
  "린넨 셔츠 반팔",\r
  "린넨 바지",\r
  "옥스퍼드 셔츠",\r
  "린넨 원피스",\r
  "셔츠형 재킷",\r
  "캔버스 백",\r
];\r
\r
export function SearchTermHighlightDemo() {\r
  const [query, setQuery] = useState("린넨");\r
  const words = query.trim().split(/\\s+/).filter(Boolean);\r
  const results = ITEMS.map((item) => ({\r
    item,\r
    score: words.filter((word) => item.toLowerCase().includes(word.toLowerCase())).length,\r
  }))\r
    .filter(({ score }) => score > 0)\r
    .sort((a, b) => b.score - a.score);\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <input\r
        aria-label="상품 검색"\r
        placeholder="셔츠를 더 입력해 보세요"\r
        value={query}\r
        onChange={(event) => setQuery(event.target.value)}\r
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"\r
      />\r
      <p aria-live="polite" className="text-xs text-slate-500">\r
        결과 {results.length}개\r
      </p>\r
      <ul className="grid gap-1.5 text-sm text-slate-800">\r
        {results.map(({ item }) => (\r
          <li key={item}>\r
            <HighlightText text={item} query={query} />\r
          </li>\r
        ))}\r
      </ul>\r
    </section>\r
  );\r
}\r
`;export{e as default};