var e=`import { useState } from "react";\r
import { SearchFilters, type FilterGroup } from "@/shared/ui/patterns/search-filters/SearchFilters";\r
\r
const PRODUCTS = [\r
  { name: "린넨 셔츠 흰색", price: 29000, color: "white" },\r
  { name: "린넨 셔츠 베이지", price: 29000, color: "beige" },\r
  { name: "린넨 셔츠 네이비", price: 32000, color: "navy" },\r
  { name: "오버핏 린넨 셔츠 흰색", price: 39000, color: "white" },\r
  { name: "린넨 셔츠 반팔 흰색", price: 25000, color: "white" },\r
  { name: "린넨 블렌드 셔츠 베이지", price: 45000, color: "beige" },\r
  { name: "린넨 셔츠 반팔 네이비", price: 27000, color: "navy" },\r
  { name: "프리미엄 린넨 셔츠 흰색", price: 59000, color: "white" },\r
];\r
\r
const GROUPS: readonly FilterGroup[] = [\r
  {\r
    id: "price",\r
    label: "가격",\r
    options: [\r
      { value: "low", label: "3만 원 이하" },\r
      { value: "mid", label: "3만~5만 원" },\r
    ],\r
  },\r
  {\r
    id: "color",\r
    label: "색상",\r
    options: [\r
      { value: "white", label: "흰색" },\r
      { value: "beige", label: "베이지" },\r
      { value: "navy", label: "네이비" },\r
    ],\r
  },\r
];\r
\r
const inPrice = (price: number, range: string) =>\r
  range === "low" ? price <= 30000 : price > 30000 && price <= 50000;\r
\r
export function SearchFiltersDemo() {\r
  const [selected, setSelected] = useState<Record<string, readonly string[]>>({});\r
  const prices = selected.price ?? [];\r
  const colors = selected.color ?? [];\r
  const results = PRODUCTS.filter(\r
    (product) =>\r
      (prices.length === 0 || prices.some((range) => inPrice(product.price, range))) &&\r
      (colors.length === 0 || colors.includes(product.color)),\r
  );\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <h3 className="text-base font-bold text-slate-900">린넨 셔츠 검색 결과</h3>\r
      <SearchFilters\r
        groups={GROUPS}\r
        selected={selected}\r
        onChange={(groupId, values) =>\r
          setSelected((current) => ({ ...current, [groupId]: values }))\r
        }\r
        resultLabel={\`결과 \${results.length}개\`}\r
        clearLabel="모두 지우기"\r
        removeLabel={(label) => \`\${label} 필터 해제\`}\r
      />\r
      <ul className="grid gap-1 text-sm text-slate-700">\r
        {results.slice(0, 3).map((product) => (\r
          <li key={product.name} className="flex justify-between">\r
            {product.name}\r
            <span className="tabular-nums">{product.price.toLocaleString("ko-KR")}원</span>\r
          </li>\r
        ))}\r
      </ul>\r
    </section>\r
  );\r
}\r
`;export{e as default};