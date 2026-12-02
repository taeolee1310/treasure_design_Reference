var e=`import { useState } from "react";\r
\r
const MENU = ["홈", "주문 내역", "찜 목록", "설정"];\r
\r
export function HamburgerDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [page, setPage] = useState("홈");\r
  return (\r
    <div className="relative h-72 w-64 overflow-hidden rounded-3xl border border-slate-200 bg-white">\r
      <header className="flex items-center gap-2 border-b border-slate-100 px-3 py-2">\r
        <button\r
          type="button"\r
          aria-label="메뉴 열기"\r
          aria-expanded={open}\r
          onClick={() => setOpen(true)}\r
          className="grid size-9 place-items-center rounded-lg hover:bg-slate-100"\r
        >\r
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 stroke-slate-800 stroke-2">\r
            <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />\r
          </svg>\r
        </button>\r
        <h3 className="text-sm font-bold text-slate-900">{page}</h3>\r
      </header>\r
      <p className="p-4 text-sm text-slate-600">동네가게 오늘의 추천</p>\r
      {open ? (\r
        <div className="absolute inset-0 flex bg-slate-900/30" onClick={() => setOpen(false)}>\r
          <nav\r
            aria-label="메뉴"\r
            onClick={(event) => event.stopPropagation()}\r
            onKeyDown={(event) => event.key === "Escape" && setOpen(false)}\r
            className="h-full w-44 bg-white p-2 shadow-xl"\r
          >\r
            {MENU.map((item, index) => (\r
              <button\r
                key={item}\r
                type="button"\r
                autoFocus={index === 0}\r
                aria-current={item === page ? "page" : undefined}\r
                onClick={() => {\r
                  setPage(item);\r
                  setOpen(false);\r
                }}\r
                className="block w-full rounded-lg px-3 py-2 text-left text-sm hover:bg-slate-100 aria-[current=page]:font-semibold"\r
              >\r
                {item}\r
              </button>\r
            ))}\r
          </nav>\r
        </div>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};