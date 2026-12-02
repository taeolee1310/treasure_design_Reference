var e=`import { useEffect, useRef, useState } from "react";\r
\r
import { VirtualizedList } from "@/shared/ui/patterns/virtualized-list/VirtualizedList";\r
\r
const COUNT = 10_000;\r
\r
export function VirtualizedListDemo() {\r
  const wrapRef = useRef<HTMLDivElement>(null);\r
  const [rendered, setRendered] = useState(0);\r
\r
  // Count the rows actually in the page after each paint, to show how few are drawn.\r
  function countRows() {\r
    requestAnimationFrame(() => setRendered(wrapRef.current?.querySelectorAll("li").length ?? 0));\r
  }\r
\r
  useEffect(countRows, []);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <div ref={wrapRef} onScrollCapture={countRows}>\r
        <VirtualizedList\r
          label={\`주문 \${COUNT.toLocaleString("ko-KR")}건\`}\r
          count={COUNT}\r
          rowHeight={36}\r
          height={252}\r
          renderRow={(index) => (\r
            <span className="flex w-full justify-between">\r
              주문 {index + 1}\r
              <span className="text-xs text-slate-400 tabular-nums">\r
                #{String(index + 1).padStart(5, "0")}\r
              </span>\r
            </span>\r
          )}\r
        />\r
      </div>\r
      <p className="text-center text-xs text-slate-500">\r
        {COUNT.toLocaleString("ko-KR")}건 중 화면에 그린 행 {rendered}개\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};