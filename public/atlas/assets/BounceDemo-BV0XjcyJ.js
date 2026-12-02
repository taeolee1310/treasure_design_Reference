var e=`import { useState } from "react";\r
import { Bounce } from "@/shared/ui/patterns/bounce/Bounce";\r
\r
export function BounceDemo() {\r
  const [count, setCount] = useState(1);\r
  const [trigger, setTrigger] = useState(0);\r
\r
  return (\r
    <section className="w-full max-w-xs overflow-hidden rounded-2xl border border-slate-200 bg-white">\r
      <header className="flex items-center justify-between border-b border-slate-100 px-4 py-3">\r
        <span className="text-sm font-semibold text-slate-900">상점</span>\r
        <Bounce trigger={trigger}>\r
          <span className="relative text-sm text-slate-700">\r
            장바구니\r
            <span className="ml-1 rounded-full bg-rose-600 px-1.5 text-xs text-white tabular-nums">\r
              {count}\r
            </span>\r
          </span>\r
        </Bounce>\r
      </header>\r
      <div className="p-4">\r
        <span className="block h-28 rounded-xl bg-gradient-to-br from-amber-100 to-amber-300" />\r
        <p className="mt-2 text-sm font-semibold text-slate-900">린넨 셔츠</p>\r
        <button\r
          type="button"\r
          onClick={() => {\r
            setCount((value) => value + 1);\r
            setTrigger((value) => value + 1);\r
          }}\r
          className="mt-2 w-full rounded-lg bg-slate-900 py-2 text-sm text-white"\r
        >\r
          장바구니 담기\r
        </button>\r
      </div>\r
      <p role="status" className="sr-only">\r
        장바구니 {count}개\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};