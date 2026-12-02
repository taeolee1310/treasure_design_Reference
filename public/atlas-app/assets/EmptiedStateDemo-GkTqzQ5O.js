var e=`import { useEffect, useRef, useState } from "react";\r
\r
import { EmptiedState } from "@/shared/ui/patterns/emptied-state/EmptiedState";\r
\r
export function EmptiedStateDemo() {\r
  const [inCart, setInCart] = useState(true);\r
  const removeRef = useRef<HTMLButtonElement>(null);\r
  const restoredRef = useRef(false);\r
\r
  useEffect(() => {\r
    // After undo, put focus back on the restored item's button.\r
    if (inCart && restoredRef.current) {\r
      restoredRef.current = false;\r
      removeRef.current?.focus();\r
    }\r
  }, [inCart]);\r
\r
  if (!inCart) {\r
    return (\r
      <div className="w-full max-w-xs">\r
        <EmptiedState\r
          title="장바구니가 비었어요"\r
          description="방금 ‘무선 이어폰’을 뺐어요."\r
          undoLabel="되돌리기"\r
          onUndo={() => {\r
            restoredRef.current = true;\r
            setInCart(true);\r
          }}\r
          nextAction={{ label: "쇼핑 계속하기", href: "#shop" }}\r
        />\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white">\r
      <p className="border-b border-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-900">\r
        장바구니\r
      </p>\r
      <div className="flex items-center justify-between px-4 py-3 text-sm">\r
        <span>\r
          무선 이어폰\r
          <span className="block text-xs text-slate-500">89,000원</span>\r
        </span>\r
        <button\r
          ref={removeRef}\r
          type="button"\r
          onClick={() => setInCart(false)}\r
          className="rounded-md border border-slate-300 px-2 py-1 text-xs font-medium text-slate-600 hover:bg-slate-50"\r
        >\r
          삭제\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};