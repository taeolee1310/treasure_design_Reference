var e=`import { useState } from "react";\r
\r
import { FilterChips } from "@/shared/ui/patterns/filter-chip/FilterChips";\r
\r
const OPTIONS = ["와이파이", "콘센트", "주차", "반려동물"] as const;\r
const CAFES = [\r
  { name: "모퉁이 카페", tags: ["와이파이", "콘센트"] },\r
  { name: "숲길 커피", tags: ["주차", "반려동물"] },\r
  { name: "오후의 빵", tags: ["와이파이", "주차"] },\r
  { name: "골목 로스터스", tags: ["와이파이", "콘센트", "반려동물"] },\r
] as const;\r
\r
export function FilterChipDemo() {\r
  const [selected, setSelected] = useState<readonly string[]>([]);\r
  const results = CAFES.filter((cafe) =>\r
    selected.every((tag) => (cafe.tags as readonly string[]).includes(tag)),\r
  );\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <FilterChips label="편의시설" options={OPTIONS} selected={selected} onChange={setSelected} />\r
      <p aria-live="polite" className="text-sm font-semibold text-slate-900">\r
        카페 {results.length}곳\r
      </p>\r
      <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-sm">\r
        {results.map((cafe) => (\r
          <li key={cafe.name} className="px-4 py-2">\r
            {cafe.name}\r
          </li>\r
        ))}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};