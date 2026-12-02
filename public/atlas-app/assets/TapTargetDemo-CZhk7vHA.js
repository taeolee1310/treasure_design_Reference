var e=`import { useState } from "react";\r
import { TapTarget } from "@/shared/ui/patterns/tap/TapTarget";\r
\r
export function TapTargetDemo() {\r
  const [showArea, setShowArea] = useState(false);\r
  const [open, setOpen] = useState(true);\r
\r
  return (\r
    <section className="w-full max-w-xs">\r
      <div className="h-16">\r
        {open ? (\r
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white py-1 pr-1 pl-3">\r
            <p className="flex-1 text-sm text-slate-800">택배가 도착했어요</p>\r
            <TapTarget aria-label="알림 닫기" showArea={showArea} onClick={() => setOpen(false)}>\r
              <span aria-hidden="true" className="text-lg leading-none text-slate-500">\r
                ×\r
              </span>\r
            </TapTarget>\r
          </div>\r
        ) : (\r
          <p role="status" className="flex items-center gap-2 px-1 py-3 text-sm text-slate-600">\r
            알림을 닫았어요\r
            <button\r
              type="button"\r
              onClick={() => setOpen(true)}\r
              className="font-semibold text-blue-700"\r
            >\r
              다시 보기\r
            </button>\r
          </p>\r
        )}\r
      </div>\r
      <label className="mt-2 flex items-center gap-2 text-xs text-slate-700">\r
        <input\r
          type="checkbox"\r
          checked={showArea}\r
          onChange={(event) => setShowArea(event.currentTarget.checked)}\r
        />\r
        누르는 영역 보기\r
      </label>\r
    </section>\r
  );\r
}\r
`;export{e as default};