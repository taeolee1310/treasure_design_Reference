var e=`import { useState } from "react";\r
\r
import { HoldToConfirm } from "@/shared/ui/patterns/hold-to-confirm/HoldToConfirm";\r
\r
export function HoldToConfirmDemo() {\r
  const [deleted, setDeleted] = useState(false);\r
\r
  return (\r
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4">\r
      <p className="text-sm font-semibold text-slate-900">프로젝트 삭제</p>\r
      <p className="mt-1 text-xs text-slate-500">파일과 댓글이 모두 지워지고 되돌릴 수 없어요.</p>\r
      <div className="mt-4">\r
        {deleted ? (\r
          <div className="text-center">\r
            <p role="status" className="text-sm font-medium text-rose-700">\r
              프로젝트를 삭제했어요\r
            </p>\r
            <button\r
              type="button"\r
              onClick={() => setDeleted(false)}\r
              className="mt-2 text-xs text-slate-500 underline"\r
            >\r
              다시 보기\r
            </button>\r
          </div>\r
        ) : (\r
          <HoldToConfirm\r
            label="꾹 눌러 삭제"\r
            hint="1.5초 동안 누르고 있으면 삭제돼요"\r
            holdMs={1500}\r
            onConfirm={() => setDeleted(true)}\r
          />\r
        )}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};