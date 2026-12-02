var e=`import { useState } from "react";\r
import { CoachMark } from "@/shared/ui/patterns/coach-mark/CoachMark";\r
\r
const MEMOS = ["장보기 목록", "회의 준비", "여행 짐 싸기"];\r
\r
export function CoachMarkDemo() {\r
  const [open, setOpen] = useState(true);\r
  return (\r
    <div className="relative h-64 w-64 overflow-hidden rounded-3xl border border-slate-200 bg-white">\r
      <header className="flex items-center justify-between border-b border-slate-100 px-4 py-3">\r
        <h3 className="text-base font-bold text-slate-900">메모</h3>\r
        <CoachMark\r
          open={open}\r
          message="여기서 새 메모를 만들 수 있어요"\r
          closeLabel="확인"\r
          onClose={() => setOpen(false)}\r
        >\r
          <button\r
            type="button"\r
            aria-label="새 메모"\r
            className="grid size-8 place-items-center rounded-full bg-slate-900 text-lg text-white"\r
          >\r
            +\r
          </button>\r
        </CoachMark>\r
      </header>\r
      <ul className="divide-y divide-slate-100 text-sm">\r
        {MEMOS.map((memo) => (\r
          <li key={memo} className="px-4 py-3 text-slate-700">\r
            {memo}\r
          </li>\r
        ))}\r
      </ul>\r
      {open ? null : (\r
        <button\r
          type="button"\r
          onClick={() => setOpen(true)}\r
          className="absolute bottom-3 left-4 rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
        >\r
          다시 보기\r
        </button>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};