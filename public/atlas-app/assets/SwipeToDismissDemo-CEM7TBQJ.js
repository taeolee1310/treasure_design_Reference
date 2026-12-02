var e=`import { useRef, useState } from "react";\r
import { SwipeToDismiss } from "@/shared/ui/patterns/swipe-to-dismiss/SwipeToDismiss";\r
\r
const SHARE = ["링크 복사", "메시지로 보내기", "저장"];\r
\r
export function SwipeToDismissDemo() {\r
  const [open, setOpen] = useState(false);\r
  const triggerRef = useRef<HTMLButtonElement>(null);\r
\r
  function close() {\r
    setOpen(false);\r
    triggerRef.current?.focus();\r
  }\r
\r
  return (\r
    <section className="relative h-72 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">\r
      <div className="p-4">\r
        <p className="text-sm font-semibold text-slate-900">주말 사진</p>\r
        <span className="mt-2 block h-28 rounded-xl bg-gradient-to-br from-amber-200 to-rose-300" />\r
        <button\r
          ref={triggerRef}\r
          type="button"\r
          onClick={() => setOpen(true)}\r
          className="mt-3 rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white"\r
        >\r
          공유하기\r
        </button>\r
      </div>\r
      {open ? (\r
        <div className="absolute inset-0 flex flex-col justify-end bg-slate-900/30">\r
          <SwipeToDismiss title="공유" closeLabel="닫기" onDismiss={close}>\r
            <ul className="grid gap-1">\r
              {SHARE.map((item, index) => (\r
                <li key={item}>\r
                  <button\r
                    type="button"\r
                    autoFocus={index === 0}\r
                    onClick={close}\r
                    className="w-full rounded-lg px-2 py-2 text-left hover:bg-slate-100"\r
                  >\r
                    {item}\r
                  </button>\r
                </li>\r
              ))}\r
            </ul>\r
          </SwipeToDismiss>\r
        </div>\r
      ) : null}\r
    </section>\r
  );\r
}\r
`;export{e as default};