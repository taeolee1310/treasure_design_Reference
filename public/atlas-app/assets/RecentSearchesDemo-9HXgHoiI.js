var e=`import { useState } from "react";\r
import { RecentSearches } from "@/shared/ui/patterns/recent-searches/RecentSearches";\r
\r
const INITIAL = ["린넨 셔츠", "캔버스 백", "무선 이어폰"];\r
\r
export function RecentSearchesDemo() {\r
  const [items, setItems] = useState<readonly string[]>(INITIAL);\r
  const [query, setQuery] = useState("");\r
\r
  function select(term: string) {\r
    setQuery(term);\r
    setItems((current) => [term, ...current.filter((item) => item !== term)]);\r
  }\r
\r
  return (\r
    <section className="grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <input\r
        aria-label="상품 검색"\r
        placeholder="상품 검색"\r
        value={query}\r
        onChange={(event) => setQuery(event.target.value)}\r
        className="rounded-lg border border-slate-300 px-3 py-2 text-sm"\r
      />\r
      <RecentSearches\r
        items={items}\r
        onSelect={select}\r
        onRemove={(term) => setItems((current) => current.filter((item) => item !== term))}\r
        onClear={() => setItems([])}\r
        title="최근 검색어"\r
        clearLabel="전체 삭제"\r
        removeLabel={(term) => \`\${term} 삭제\`}\r
        emptyLabel="최근 검색어가 없어요"\r
      />\r
      <button\r
        type="button"\r
        onClick={() => {\r
          setItems(INITIAL);\r
          setQuery("");\r
        }}\r
        className="justify-self-start text-xs text-slate-500 underline"\r
      >\r
        처음부터\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};