var e=`import { useState } from "react";\r
\r
import { SplitButton } from "@/shared/ui/patterns/split-button/SplitButton";\r
\r
const RESULTS: Record<string, string> = {\r
  save: "저장했어요",\r
  "save-as": "사본을 만들었어요",\r
  pdf: "PDF로 내보냈어요",\r
};\r
\r
export function SplitButtonDemo() {\r
  const [result, setResult] = useState("");\r
\r
  return (\r
    <div className="flex flex-col items-center gap-3 pb-24">\r
      <SplitButton\r
        primary={{ id: "save", label: "저장" }}\r
        actions={[\r
          { id: "save-as", label: "사본으로 저장" },\r
          { id: "pdf", label: "PDF로 내보내기" },\r
        ]}\r
        menuLabel="저장 옵션"\r
        onAction={(id) => setResult(RESULTS[id] ?? "")}\r
      />\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {result}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};