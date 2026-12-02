var e=`import { useState } from "react";\r
\r
import { ScrollableTabs } from "@/shared/ui/patterns/scrollable-tabs/ScrollableTabs";\r
\r
const TABS = [\r
  "전체",\r
  "상의",\r
  "하의",\r
  "아우터",\r
  "원피스",\r
  "신발",\r
  "가방",\r
  "모자",\r
  "액세서리",\r
  "홈웨어",\r
] as const;\r
\r
export function ScrollableTabsDemo() {\r
  const [selected, setSelected] = useState(0);\r
\r
  return (\r
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white px-2 pb-3">\r
      <ScrollableTabs\r
        label="상품 분류"\r
        tabs={TABS}\r
        selected={selected}\r
        onSelect={setSelected}\r
        prevLabel="이전 분류"\r
        nextLabel="다음 분류"\r
      >\r
        <p className="px-2 text-sm text-slate-600">{TABS[selected]} 상품을 보여 드려요</p>\r
      </ScrollableTabs>\r
    </div>\r
  );\r
}\r
`;export{e as default};