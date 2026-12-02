var e=`import { useState } from "react";\r
\r
import { Button } from "@/shared/ui/patterns/button/Button";\r
\r
export function ButtonDemo() {\r
  const [result, setResult] = useState("");\r
\r
  return (\r
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4">\r
      <p className="text-sm font-semibold text-slate-900">변경 사항을 저장할까요?</p>\r
      <p className="mt-1 text-xs text-slate-500">저장하지 않으면 지금까지 고친 내용이 사라져요.</p>\r
      <div className="mt-4 flex items-center justify-end gap-2">\r
        <Button variant="text" size="sm" onClick={() => setResult("고친 내용을 버렸어요")}>\r
          버리기\r
        </Button>\r
        <Button variant="secondary" size="sm" onClick={() => setResult("나중에 다시 물어볼게요")}>\r
          나중에\r
        </Button>\r
        <Button variant="primary" size="sm" onClick={() => setResult("저장했어요")}>\r
          저장\r
        </Button>\r
      </div>\r
      <p role="status" className="mt-3 min-h-4 text-xs text-slate-600">\r
        {result}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};