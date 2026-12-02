var e=`import { useState } from "react";\r
\r
const SORTS = ["추천순", "가격 낮은 순", "후기 많은 순"];\r
\r
export function DonerDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [sort, setSort] = useState(SORTS[0]!);\r
  return (\r
    <section className="relative h-60 w-72 overflow-hidden rounded-3xl border border-slate-200 bg-white">\r
      <header className="flex items-center justify-between border-b border-slate-100 px-4 py-2">\r
        <h3 className="text-sm font-bold text-slate-900">검색 결과 24개</h3>\r
        <button\r
          type="button"\r
          aria-label="정렬"\r
          aria-expanded={open}\r
          onClick={() => setOpen(true)}\r
          className="grid size-9 place-items-center rounded-lg hover:bg-slate-100"\r
        >\r
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 stroke-slate-800 stroke-2">\r
            <path d="M4 7h16M7 12h10M10 17h4" strokeLinecap="round" />\r
          </svg>\r
        </button>\r
      </header>\r
      <p role="status" className="p-4 text-sm text-slate-600">\r
        {sort}으로 보는 중\r
      </p>\r
      {open ? (\r
        <div\r
          className="absolute inset-0 flex items-end bg-slate-900/30"\r
          onClick={() => setOpen(false)}\r
        >\r
          <fieldset\r
            onClick={(event) => event.stopPropagation()}\r
            className="w-full rounded-t-2xl bg-white p-4"\r
          >\r
            <legend className="mb-2 text-sm font-bold text-slate-900">정렬</legend>\r
            {SORTS.map((item) => (\r
              <label key={item} className="flex items-center gap-2 py-1.5 text-sm">\r
                <input\r
                  type="radio"\r
                  name="doner-sort"\r
                  checked={item === sort}\r
                  onChange={() => {\r
                    setSort(item);\r
                    setOpen(false);\r
                  }}\r
                />\r
                {item}\r
              </label>\r
            ))}\r
          </fieldset>\r
        </div>\r
      ) : null}\r
    </section>\r
  );\r
}\r
`;export{e as default};