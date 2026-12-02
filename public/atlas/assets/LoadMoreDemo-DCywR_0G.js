var e=`import { useState } from "react";\r
\r
import { LoadMore } from "@/shared/ui/patterns/load-more/LoadMore";\r
\r
const ALL = Array.from({ length: 24 }, (_, index) => \`\${index + 1}번째 후기\`);\r
const BATCH = 6;\r
\r
export function LoadMoreDemo() {\r
  const [shown, setShown] = useState(BATCH);\r
\r
  return (\r
    <div className="h-80 w-full max-w-xs overflow-y-auto p-1">\r
      <LoadMore\r
        items={ALL.slice(0, shown)}\r
        total={ALL.length}\r
        getKey={(item) => item}\r
        renderItem={(item) => (\r
          <span className="block px-4 py-2.5 text-sm text-slate-700">{item}</span>\r
        )}\r
        buttonLabel={(count, total) => \`더 보기 (\${count}/\${total})\`}\r
        onLoadMore={() => setShown((value) => Math.min(ALL.length, value + BATCH))}\r
      />\r
    </div>\r
  );\r
}\r
`;export{e as default};