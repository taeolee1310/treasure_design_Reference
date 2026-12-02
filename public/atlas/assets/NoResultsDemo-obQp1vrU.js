var e=`import { useState } from "react";\r
\r
import { NoResults } from "@/shared/ui/patterns/no-results/NoResults";\r
\r
const MENU = ["아메리카노", "카페 라테", "바닐라 라테", "콜드 브루", "녹차 라테"] as const;\r
\r
/** Edit distance, to suggest a menu item one or two typos away. */\r
function distance(a: string, b: string) {\r
  const row = Array.from({ length: b.length + 1 }, (_, index) => index);\r
  for (let i = 1; i <= a.length; i += 1) {\r
    let previous = row[0]!;\r
    row[0] = i;\r
    for (let j = 1; j <= b.length; j += 1) {\r
      const current = row[j]!;\r
      row[j] = Math.min(row[j]! + 1, row[j - 1]! + 1, previous + (a[i - 1] === b[j - 1] ? 0 : 1));\r
      previous = current;\r
    }\r
  }\r
  return row[b.length]!;\r
}\r
\r
export function NoResultsDemo() {\r
  const [query, setQuery] = useState("아메리가노");\r
  const trimmed = query.trim();\r
  const results = MENU.filter((item) => item.includes(trimmed));\r
  const suggestion = MENU.find((item) => distance(item, trimmed) <= 2);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <input\r
        type="search"\r
        aria-label="메뉴 검색"\r
        value={query}\r
        onChange={(event) => setQuery(event.target.value)}\r
        className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm"\r
      />\r
      <div aria-live="polite">\r
        {results.length > 0 ? (\r
          <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white text-sm">\r
            {results.map((item) => (\r
              <li key={item} className="px-4 py-2">\r
                {item}\r
              </li>\r
            ))}\r
          </ul>\r
        ) : (\r
          <NoResults\r
            title={\`‘\${trimmed}’ 검색 결과가 없어요\`}\r
            suggestion={\r
              suggestion ? (\r
                <>\r
                  혹시{" "}\r
                  <button\r
                    type="button"\r
                    onClick={() => setQuery(suggestion)}\r
                    className="font-semibold text-blue-700 underline underline-offset-2"\r
                  >\r
                    {suggestion}\r
                  </button>{" "}\r
                  찾으셨나요?\r
                </>\r
              ) : null\r
            }\r
            tips={["맞춤법을 확인해 보세요", "더 짧은 단어로 찾아보세요"]}\r
            clearLabel="검색어 지우기"\r
            onClear={() => setQuery("")}\r
          />\r
        )}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};