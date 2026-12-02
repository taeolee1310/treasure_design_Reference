var e=`import { useState } from "react";\r
\r
import {\r
  NoFilterResults,\r
  type AppliedFilter,\r
} from "@/shared/ui/patterns/no-filter-results/NoFilterResults";\r
\r
const STAYS = [\r
  { name: "바다 앞 민박", price: 4, pet: true, pool: false },\r
  { name: "숲속 오두막", price: 7, pet: true, pool: true },\r
  { name: "시내 호텔", price: 9, pet: false, pool: true },\r
] as const;\r
\r
const FILTERS: readonly AppliedFilter[] = [\r
  { id: "price", label: "5만원 이하" },\r
  { id: "pet", label: "반려동물" },\r
  { id: "pool", label: "수영장" },\r
];\r
\r
export function NoFilterResultsDemo() {\r
  const [active, setActive] = useState<readonly string[]>(FILTERS.map((filter) => filter.id));\r
  const results = STAYS.filter(\r
    (stay) =>\r
      (!active.includes("price") || stay.price <= 5) &&\r
      (!active.includes("pet") || stay.pet) &&\r
      (!active.includes("pool") || stay.pool),\r
  );\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2" aria-live="polite">\r
      {results.length > 0 ? (\r
        <>\r
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-sm">\r
            {results.map((stay) => (\r
              <li key={stay.name} className="flex justify-between px-4 py-2.5">\r
                {stay.name}\r
                <span className="text-slate-500">{stay.price}만원</span>\r
              </li>\r
            ))}\r
          </ul>\r
          <button\r
            type="button"\r
            onClick={() => setActive(FILTERS.map((filter) => filter.id))}\r
            className="text-xs text-slate-500 underline underline-offset-2"\r
          >\r
            필터 다시 걸기\r
          </button>\r
        </>\r
      ) : (\r
        <NoFilterResults\r
          title="조건에 맞는 숙소가 없어요"\r
          hint="필터를 하나 빼 보세요."\r
          resetLabel="필터 모두 지우기"\r
          filters={FILTERS.filter((filter) => active.includes(filter.id))}\r
          onRemove={(id) => setActive((current) => current.filter((item) => item !== id))}\r
          onReset={() => setActive([])}\r
        />\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};