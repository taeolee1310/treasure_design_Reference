var e=`import { useState } from "react";\r
import { BottomSheet } from "@/shared/ui/patterns/bottom-sheet/BottomSheet";\r
\r
export function BottomSheetDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [sort, setSort] = useState("추천순");\r
\r
  return (\r
    <div className="grid w-full max-w-xs gap-3 rounded-xl bg-white p-4">\r
      <button\r
        type="button"\r
        aria-haspopup="dialog"\r
        onClick={() => setOpen(true)}\r
        className="justify-self-start rounded-md bg-blue-700 px-3 py-2 text-sm font-medium text-white"\r
      >\r
        정렬 옵션\r
      </button>\r
      <p role="status" className="text-sm text-slate-700">\r
        {sort}\r
      </p>\r
      <BottomSheet open={open} title="정렬 기준" closeLabel="닫기" onClose={() => setOpen(false)}>\r
        <div className="grid gap-2">\r
          {["추천순", "낮은 가격순"].map((choice) => (\r
            <button\r
              key={choice}\r
              type="button"\r
              onClick={() => {\r
                setSort(choice);\r
                setOpen(false);\r
              }}\r
              className="rounded-md bg-slate-100 px-3 py-2 text-left text-sm hover:bg-slate-200"\r
            >\r
              {choice}\r
            </button>\r
          ))}\r
        </div>\r
      </BottomSheet>\r
    </div>\r
  );\r
}\r
`;export{e as default};