var e=`import { useState } from "react";\r
import { SearchSuggestions } from "@/shared/ui/patterns/search-suggestions/SearchSuggestions";\r
\r
const TERMS = [\r
  "린넨 셔츠",\r
  "린넨 셔츠 반팔",\r
  "린넨 바지",\r
  "린넨 원피스",\r
  "무선 이어폰",\r
  "무선 충전기",\r
];\r
\r
export function SearchSuggestionsDemo() {\r
  const [value, setValue] = useState("");\r
  const [searched, setSearched] = useState("");\r
  const query = value.trim();\r
  const suggestions =\r
    query === ""\r
      ? []\r
      : TERMS.filter((term) => term.startsWith(query) && term !== query).slice(0, 4);\r
  return (\r
    <section className="grid h-64 w-80 content-start gap-3 rounded-3xl border border-slate-200 bg-white p-5">\r
      <SearchSuggestions\r
        label="상품 검색"\r
        placeholder="린넨을 입력해 보세요"\r
        value={value}\r
        onChange={setValue}\r
        onSearch={setSearched}\r
        suggestions={suggestions}\r
        submitLabel="검색"\r
      />\r
      <p role="status" className="text-sm text-slate-700">\r
        {searched ? \`\${searched} 검색 결과\` : ""}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};