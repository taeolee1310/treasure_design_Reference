var e=`import { useState } from "react";\r
\r
import { DropdownMenu } from "@/shared/ui/patterns/dropdown-menu/DropdownMenu";\r
\r
const RESULTS: Record<string, string> = {\r
  rename: "'기획서' 이름을 바꿀 수 있어요",\r
  duplicate: "'기획서'를 복제했어요",\r
  share: "'기획서' 공유 링크를 복사했어요",\r
  delete: "'기획서'를 휴지통으로 옮겼어요",\r
};\r
\r
export function DropdownMenuDemo() {\r
  const [result, setResult] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-3 pb-40">\r
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3">\r
        <div>\r
          <p className="text-sm font-semibold text-slate-900">기획서</p>\r
          <p className="text-xs text-slate-500">수정 3일 전</p>\r
        </div>\r
        <DropdownMenu\r
          label="기획서 더보기"\r
          trigger={<span aria-hidden="true">⋯</span>}\r
          align="end"\r
          items={[\r
            { id: "rename", label: "이름 바꾸기" },\r
            { id: "duplicate", label: "복제" },\r
            { id: "share", label: "공유" },\r
            { id: "delete", label: "삭제", tone: "danger", separatorBefore: true },\r
          ]}\r
          onSelect={(id) => setResult(RESULTS[id] ?? "")}\r
        />\r
      </div>\r
      <p role="status" className="min-h-5 text-center text-xs text-slate-500">\r
        {result}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};