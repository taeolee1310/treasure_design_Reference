var e=`import { useEffect, useRef, useState } from "react";\r
\r
import { TopLoadingBar } from "@/shared/ui/patterns/top-loading-bar/TopLoadingBar";\r
\r
const PAGES = [\r
  { href: "#home", label: "홈", body: "새 소식 3건이 있어요" },\r
  { href: "#news", label: "소식", body: "이번 주 업데이트를 정리했어요" },\r
  { href: "#contact", label: "문의", body: "평일 오전 10시부터 답해 드려요" },\r
] as const;\r
\r
export function TopLoadingBarDemo() {\r
  const [current, setCurrent] = useState<string>("#home");\r
  const [loading, setLoading] = useState(false);\r
  const [slow, setSlow] = useState(false);\r
  const timerRef = useRef(0);\r
  const page = PAGES.find((item) => item.href === current)!;\r
\r
  useEffect(() => () => window.clearTimeout(timerRef.current), []);\r
\r
  function navigate(href: string) {\r
    if (href === current) return;\r
    window.clearTimeout(timerRef.current);\r
    setLoading(true);\r
    timerRef.current = window.setTimeout(\r
      () => {\r
        setCurrent(href);\r
        setLoading(false);\r
      },\r
      slow ? 2500 : 1200,\r
    );\r
  }\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-2">\r
      <div\r
        className="relative overflow-hidden rounded-xl border border-slate-200 bg-white"\r
        aria-busy={loading}\r
      >\r
        <TopLoadingBar\r
          loading={loading}\r
          label="페이지 불러오는 중"\r
          className="absolute inset-x-0 top-0"\r
        />\r
        <nav aria-label="사이트" className="flex gap-1 border-b border-slate-100 px-3 py-2">\r
          {PAGES.map((item) => (\r
            <a\r
              key={item.href}\r
              href={item.href}\r
              aria-current={item.href === current ? "page" : undefined}\r
              onClick={(event) => {\r
                event.preventDefault();\r
                navigate(item.href);\r
              }}\r
              className="rounded-md px-2.5 py-1 text-sm text-slate-600 hover:bg-slate-100 aria-[current=page]:font-semibold aria-[current=page]:text-slate-900"\r
            >\r
              {item.label}\r
            </a>\r
          ))}\r
        </nav>\r
        <div className="px-4 py-8">\r
          <h3 className="text-base font-semibold text-slate-900">{page.label}</h3>\r
          <p className="mt-1 text-sm text-slate-600">{page.body}</p>\r
        </div>\r
      </div>\r
      <label className="flex items-center justify-end gap-2 text-xs text-slate-600">\r
        <input type="checkbox" checked={slow} onChange={(event) => setSlow(event.target.checked)} />\r
        느린 네트워크\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};