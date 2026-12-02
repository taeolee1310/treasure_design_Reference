var e=`import { useState } from "react";\r
\r
const MENU = ["홈", "탐색", "저장함"];\r
\r
export function VeggieBurgerDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [page, setPage] = useState("홈");\r
  return (\r
    <div className="relative h-64 w-64 overflow-hidden rounded-3xl border border-slate-200 bg-white">\r
      <header className="flex items-center justify-between border-b border-slate-100 px-3 py-2">\r
        <h3 className="text-sm font-bold text-slate-900">{page}</h3>\r
        <button\r
          type="button"\r
          aria-expanded={open}\r
          onClick={() => setOpen(true)}\r
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm hover:bg-slate-100"\r
        >\r
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 stroke-slate-800 stroke-2">\r
            <path d="M5 9h14M5 15h14" strokeLinecap="round" />\r
          </svg>\r
          메뉴\r
        </button>\r
      </header>\r
      {open ? (\r
        <nav\r
          aria-label="메뉴"\r
          onKeyDown={(event) => event.key === "Escape" && setOpen(false)}\r
          className="absolute inset-0 grid content-start gap-1 bg-white p-4"\r
        >\r
          <button\r
            type="button"\r
            autoFocus\r
            onClick={() => setOpen(false)}\r
            className="justify-self-end rounded-lg px-2 py-1 text-sm text-slate-600 hover:bg-slate-100"\r
          >\r
            닫기\r
          </button>\r
          {MENU.map((item) => (\r
            <button\r
              key={item}\r
              type="button"\r
              aria-current={item === page ? "page" : undefined}\r
              onClick={() => {\r
                setPage(item);\r
                setOpen(false);\r
              }}\r
              className="rounded-lg px-3 py-3 text-left text-lg font-semibold hover:bg-slate-100 aria-[current=page]:text-blue-700"\r
            >\r
              {item}\r
            </button>\r
          ))}\r
        </nav>\r
      ) : null}\r
      <p className="p-4 text-sm text-slate-500">\r
        가로줄 두 개 아이콘 옆에 메뉴라는 글자를 함께 둬요\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};