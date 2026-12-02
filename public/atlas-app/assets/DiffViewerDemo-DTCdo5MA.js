var e=`import { useState } from "react";\r
\r
import { DiffViewer, type DiffLine } from "@/shared/ui/patterns/diff-viewer/DiffViewer";\r
\r
const LINES: readonly DiffLine[] = [\r
  { id: "1", kind: "context", text: "배송비 기준 안내" },\r
  { id: "2", kind: "removed", text: "50,000원 이상 무료배송" },\r
  { id: "3", kind: "added", text: "30,000원 이상 무료배송" },\r
  { id: "4", kind: "context", text: "도서 산간 지역 별도 부과" },\r
];\r
\r
export function DiffViewerDemo() {\r
  const [changedOnly, setChangedOnly] = useState(false);\r
\r
  return (\r
    <div className="grid w-full max-w-sm gap-2">\r
      <div className="flex items-center justify-between">\r
        <span className="text-xs text-slate-500">삭제 1줄 · 추가 1줄</span>\r
        <button\r
          type="button"\r
          aria-pressed={changedOnly}\r
          onClick={() => setChangedOnly((value) => !value)}\r
          className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          {changedOnly ? "전체 줄 보기" : "바뀐 줄만 보기"}\r
        </button>\r
      </div>\r
      <DiffViewer fileName="shipping-policy.md" lines={LINES} changedOnly={changedOnly} />\r
    </div>\r
  );\r
}\r
`;export{e as default};