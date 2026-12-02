var e=`import { useState } from "react";\r
\r
import { SearchField } from "@/shared/ui/patterns/search-field/SearchField";\r
\r
const DOCS = ["버튼 크기 정하기", "버튼 문구 쓰는 법", "입력 필드 상태", "색상 대비 확인"] as const;\r
\r
export function SearchFieldDemo() {\r
  const [query, setQuery] = useState("");\r
  const results = DOCS.filter((doc) => doc.includes(query.trim()));\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <SearchField\r
        label="문서 검색"\r
        shortcut="/"\r
        clearLabel="검색어 지우기"\r
        value={query}\r
        onChange={setQuery}\r
      />\r
      <ul\r
        aria-live="polite"\r
        className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-sm"\r
      >\r
        {results.map((doc) => (\r
          <li key={doc} className="px-4 py-2">\r
            {doc}\r
          </li>\r
        ))}\r
        {results.length === 0 ? <li className="px-4 py-2 text-slate-500">결과가 없어요</li> : null}\r
      </ul>\r
      <p className="text-center text-xs text-slate-500">\r
        <kbd className="rounded border border-slate-300 px-1">/</kbd> 키로 바로 검색할 수 있어요\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};