var e=`import { useState } from "react";\r
\r
import { Drawer } from "@/shared/ui/patterns/drawer/Drawer";\r
\r
const SORT_OPTIONS = ["추천순", "최신순", "가격 낮은순", "가격 높은순"] as const;\r
\r
export function DrawerDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [sort, setSort] = useState<(typeof SORT_OPTIONS)[number]>("추천순");\r
  const [draftSort, setDraftSort] = useState(sort);\r
\r
  function openDrawer() {\r
    setDraftSort(sort);\r
    setOpen(true);\r
  }\r
\r
  return (\r
    <div className="flex flex-col items-center gap-3">\r
      <button\r
        type="button"\r
        onClick={openDrawer}\r
        className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"\r
      >\r
        필터 열기\r
      </button>\r
      <p className="text-xs text-slate-500">현재 정렬: {sort}</p>\r
\r
      <Drawer\r
        open={open}\r
        onClose={() => setOpen(false)}\r
        title="필터"\r
        footer={\r
          <div className="flex gap-2">\r
            <button\r
              type="button"\r
              onClick={() => setDraftSort("추천순")}\r
              className="flex-1 rounded-lg border border-slate-300 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50"\r
            >\r
              초기화\r
            </button>\r
            <button\r
              type="button"\r
              onClick={() => {\r
                setSort(draftSort);\r
                setOpen(false);\r
              }}\r
              className="flex-[2] rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"\r
            >\r
              적용하기\r
            </button>\r
          </div>\r
        }\r
      >\r
        <fieldset>\r
          <legend className="text-sm font-semibold text-slate-900">정렬</legend>\r
          <div className="mt-3 space-y-2">\r
            {SORT_OPTIONS.map((option) => (\r
              <label\r
                key={option}\r
                className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-2.5 text-sm has-checked:border-slate-900"\r
              >\r
                <input\r
                  type="radio"\r
                  name="drawer-demo-sort"\r
                  checked={draftSort === option}\r
                  onChange={() => setDraftSort(option)}\r
                  className="accent-slate-900"\r
                />\r
                {option}\r
              </label>\r
            ))}\r
          </div>\r
        </fieldset>\r
      </Drawer>\r
    </div>\r
  );\r
}\r
`;export{e as default};