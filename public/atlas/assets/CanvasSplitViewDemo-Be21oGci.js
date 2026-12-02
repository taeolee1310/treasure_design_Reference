var e=`import { useState } from "react";\r
\r
import { CanvasSplitView } from "@/shared/ui/patterns/canvas-split-view/CanvasSplitView";\r
\r
const INITIAL_DRAFT = "금요일 오후 3시에 정기 점검이 예정되어 있습니다.";\r
const REVISED_DRAFT = "금요일 15시 정기 점검 안내";\r
\r
export function CanvasSplitViewDemo() {\r
  const [content, setContent] = useState(INITIAL_DRAFT);\r
  const [version, setVersion] = useState("v1");\r
\r
  const applyRevision = () => {\r
    setContent(REVISED_DRAFT);\r
    setVersion("v2");\r
  };\r
\r
  return (\r
    <CanvasSplitView\r
      title="공지 초안"\r
      version={version}\r
      content={content}\r
      onChange={(next) => {\r
        setContent(next);\r
        setVersion("편집됨");\r
      }}\r
      chat={\r
        <div className="flex h-full flex-col justify-between gap-2">\r
          <p className="rounded-xl rounded-br-sm bg-slate-900 px-2.5 py-2 text-xs text-white">\r
            공지 초안을 더 간결하게 줄여 줘\r
          </p>\r
          <div className="space-y-1.5">\r
            <p className="text-xs text-slate-600">핵심 시간만 남긴 문구로 바꿨어요.</p>\r
            <button\r
              type="button"\r
              onClick={applyRevision}\r
              className="w-full rounded-lg bg-blue-600 px-2.5 py-1.5 text-xs font-medium text-white hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
            >\r
              초안에 반영\r
            </button>\r
          </div>\r
        </div>\r
      }\r
    />\r
  );\r
}\r
`;export{e as default};