var e=`import { useEffect, useRef, useState } from "react";\r
\r
import { InfiniteScroll } from "@/shared/ui/patterns/infinite-scroll/InfiniteScroll";\r
\r
const PAGE_SIZE = 10;\r
const TOTAL = 40;\r
const LOAD_MS = 600;\r
\r
export function InfiniteScrollDemo() {\r
  const [count, setCount] = useState(PAGE_SIZE);\r
  const [loading, setLoading] = useState(false);\r
  const timerRef = useRef(0);\r
\r
  useEffect(() => () => window.clearTimeout(timerRef.current), []);\r
\r
  function loadMore() {\r
    setLoading(true);\r
    timerRef.current = window.setTimeout(() => {\r
      setCount((value) => Math.min(TOTAL, value + PAGE_SIZE));\r
      setLoading(false);\r
    }, LOAD_MS);\r
  }\r
\r
  return (\r
    <div className="w-full max-w-xs overflow-hidden rounded-xl border border-slate-200 bg-white">\r
      <InfiniteScroll\r
        label="새 소식"\r
        height={280}\r
        hasMore={count < TOTAL}\r
        loading={loading}\r
        onLoadMore={loadMore}\r
        loadingText="더 불러오는 중"\r
        endText="마지막 소식이에요"\r
        moreLabel="더 불러오기"\r
      >\r
        <ul className="divide-y divide-slate-100 text-sm">\r
          {Array.from({ length: count }, (_, index) => (\r
            <li key={index} className="px-4 py-3 text-slate-700">\r
              소식 {index + 1}\r
            </li>\r
          ))}\r
        </ul>\r
      </InfiniteScroll>\r
    </div>\r
  );\r
}\r
`;export{e as default};