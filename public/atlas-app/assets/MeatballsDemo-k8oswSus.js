var e=`import { useState } from "react";\r
\r
const ACTIONS = ["링크 복사", "알림 끄기", "신고하기"];\r
\r
export function MeatballsDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [message, setMessage] = useState("");\r
  return (\r
    <article className="relative w-72 rounded-3xl border border-slate-200 bg-white p-4">\r
      <header className="flex items-center justify-between">\r
        <p className="text-xs text-slate-600">\r
          <b className="text-slate-900">서연</b> · 2시간 전\r
        </p>\r
        <button\r
          type="button"\r
          aria-label="게시물 더 보기"\r
          aria-haspopup="menu"\r
          aria-expanded={open}\r
          onClick={() => setOpen((value) => !value)}\r
          className="grid size-8 place-items-center rounded-lg hover:bg-slate-100"\r
        >\r
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-slate-700">\r
            <circle cx="5" cy="12" r="1.8" />\r
            <circle cx="12" cy="12" r="1.8" />\r
            <circle cx="19" cy="12" r="1.8" />\r
          </svg>\r
        </button>\r
      </header>\r
      <p className="mt-2 text-sm text-slate-800">이번 주말 서울숲에서 플리마켓 열려요</p>\r
      <span className="mt-3 block h-24 rounded-xl bg-gradient-to-br from-emerald-100 to-sky-200" />\r
      {open ? (\r
        <div\r
          role="menu"\r
          className="absolute top-12 right-4 z-10 grid w-32 rounded-xl bg-white p-1 text-sm shadow-lg ring-1 ring-slate-200"\r
        >\r
          {ACTIONS.map((action, index) => (\r
            <button\r
              key={action}\r
              type="button"\r
              role="menuitem"\r
              autoFocus={index === 0}\r
              onClick={() => {\r
                setOpen(false);\r
                setMessage(\r
                  action === "링크 복사"\r
                    ? "링크를 복사했어요"\r
                    : action === "알림 끄기"\r
                      ? "이 게시물 알림을 껐어요"\r
                      : "신고를 접수했어요",\r
                );\r
              }}\r
              className="rounded-lg px-3 py-1.5 text-left hover:bg-slate-100"\r
            >\r
              {action}\r
            </button>\r
          ))}\r
        </div>\r
      ) : null}\r
      <p role="status" className="mt-2 h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </article>\r
  );\r
}\r
`;export{e as default};