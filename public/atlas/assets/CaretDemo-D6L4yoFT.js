var e=`import { useState } from "react";\r
\r
const SORTS = ["최신순", "인기순", "가격 낮은 순"];\r
\r
export function CaretDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [sort, setSort] = useState(SORTS[0]!);\r
  return (\r
    <section className="relative h-60 w-72 rounded-3xl border border-slate-200 bg-white p-4">\r
      <div className="flex items-center justify-between">\r
        <h3 className="text-sm font-bold text-slate-900">상품 24개</h3>\r
        <button\r
          type="button"\r
          aria-haspopup="listbox"\r
          aria-expanded={open}\r
          onClick={() => setOpen((value) => !value)}\r
          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2 py-1 text-sm hover:bg-slate-50"\r
        >\r
          {sort}\r
          <svg\r
            viewBox="0 0 24 24"\r
            aria-hidden="true"\r
            className={\`size-3 fill-slate-700 transition-transform motion-reduce:transition-none \${open ? "rotate-180" : ""}\`}\r
          >\r
            <path d="M6 9h12l-6 7z" />\r
          </svg>\r
        </button>\r
      </div>\r
      {open ? (\r
        <ul\r
          role="listbox"\r
          aria-label="정렬"\r
          onKeyDown={(event) => event.key === "Escape" && setOpen(false)}\r
          className="absolute top-14 right-4 z-10 grid w-36 rounded-xl bg-white p-1 text-sm shadow-lg ring-1 ring-slate-200"\r
        >\r
          {SORTS.map((item, index) => (\r
            <li\r
              key={item}\r
              role="option"\r
              aria-selected={item === sort}\r
              tabIndex={0}\r
              autoFocus={index === 0}\r
              onClick={() => {\r
                setSort(item);\r
                setOpen(false);\r
              }}\r
              onKeyDown={(event) => {\r
                if (event.key === "Enter") {\r
                  setSort(item);\r
                  setOpen(false);\r
                }\r
              }}\r
              className="cursor-pointer rounded-lg px-3 py-1.5 hover:bg-slate-100 aria-selected:font-semibold"\r
            >\r
              {item}\r
            </li>\r
          ))}\r
        </ul>\r
      ) : null}\r
      <p role="status" className="mt-6 text-sm text-slate-600">\r
        {sort}으로 보는 중\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};