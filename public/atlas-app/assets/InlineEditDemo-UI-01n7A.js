var e=`import { useState } from "react";\r
\r
import { InlineEdit } from "@/shared/ui/patterns/inline-edit/InlineEdit";\r
\r
export function InlineEditDemo() {\r
  const [title, setTitle] = useState("상반기 출시 계획");\r
  const [saved, setSaved] = useState(false);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2 rounded-2xl border border-slate-200 bg-white p-4">\r
      <p className="text-xs text-slate-500">문서 제목</p>\r
      <InlineEdit\r
        label="문서 제목"\r
        value={title}\r
        onSave={(next) => {\r
          setTitle(next);\r
          setSaved(true);\r
        }}\r
      />\r
      <p role="status" className="text-xs text-slate-500">\r
        {saved ? "제목을 바로 저장했어요." : "제목을 눌러 그 자리에서 바로 수정할 수 있어요."}\r
      </p>\r
      <span className="sr-only">하반기 출시 계획</span>\r
    </div>\r
  );\r
}\r
`;export{e as default};