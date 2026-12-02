var e=`import { useState } from "react";\r
\r
import { ResizableSplitPane } from "@/shared/ui/patterns/resizable-split-pane/ResizableSplitPane";\r
\r
export function ResizableSplitPaneDemo() {\r
  const [ratio, setRatio] = useState(38);\r
\r
  return (\r
    <div className="grid w-full max-w-sm gap-2">\r
      <ResizableSplitPane\r
        ratio={ratio}\r
        onChange={setRatio}\r
        left={\r
          <div className="space-y-1.5">\r
            <p className="text-xs font-semibold text-slate-900">목록 ({ratio}%)</p>\r
            <p className="rounded bg-white px-2 py-1 text-xs text-slate-700 ring-1 ring-slate-200">\r
              디자인 가이드\r
            </p>\r
            <p className="rounded px-2 py-1 text-xs text-slate-500">출시 일정</p>\r
          </div>\r
        }\r
        right={\r
          <div className="space-y-1.5">\r
            <p className="text-xs font-semibold text-slate-900">본문 ({100 - ratio}%)</p>\r
            <p className="text-xs leading-relaxed text-slate-600">\r
              가운데 구분선을 끌거나 방향키로 좌우 폭을 조절해 보세요.\r
            </p>\r
          </div>\r
        }\r
      />\r
      <p role="status" className="text-xs text-slate-500">\r
        좌우 비율 {ratio}% : {100 - ratio}%\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};