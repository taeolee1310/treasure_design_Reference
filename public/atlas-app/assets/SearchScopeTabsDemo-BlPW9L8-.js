var e=`import { useState } from "react";\r
import { SearchScopeTabs } from "@/shared/ui/patterns/search-scope-tabs/SearchScopeTabs";\r
\r
const RESULTS = [\r
  { name: "린넨 셔츠", scope: "product" },\r
  { name: "린넨 바지", scope: "product" },\r
  { name: "린넨 원피스", scope: "product" },\r
  { name: "린넨 공방", scope: "brand" },\r
  { name: "여름 린넨 모음", scope: "event" },\r
];\r
\r
const SCOPES = [\r
  { id: "all", label: "전체" },\r
  { id: "product", label: "상품" },\r
  { id: "brand", label: "브랜드" },\r
  { id: "event", label: "기획전" },\r
].map((scope) => ({\r
  ...scope,\r
  count: RESULTS.filter((result) => scope.id === "all" || result.scope === scope.id).length,\r
}));\r
\r
export function SearchScopeTabsDemo() {\r
  const [scope, setScope] = useState("all");\r
  const shown = RESULTS.filter((result) => scope === "all" || result.scope === scope);\r
  return (\r
    <section className="grid h-64 w-80 content-start gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <p className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900">린넨</p>\r
      <SearchScopeTabs label="검색 범위" scopes={SCOPES} value={scope} onChange={setScope}>\r
        <ul className="grid gap-1.5 text-sm text-slate-800">\r
          {shown.map((result) => (\r
            <li key={result.name}>{result.name}</li>\r
          ))}\r
        </ul>\r
      </SearchScopeTabs>\r
    </section>\r
  );\r
}\r
`;export{e as default};