var e=`import { useState } from "react";\r
\r
import { SidebarLayout } from "@/shared/ui/patterns/sidebar-layout/SidebarLayout";\r
\r
const MENU = ["개요", "멤버", "결제", "설정"] as const;\r
\r
export function SidebarLayoutDemo() {\r
  const [wide, setWide] = useState(true);\r
  const [current, setCurrent] = useState<string>("개요");\r
\r
  return (\r
    <div className="space-y-2">\r
      <div role="group" aria-label="화면 폭" className="flex justify-center gap-1 text-xs">\r
        {[\r
          [true, "넓은 화면"],\r
          [false, "좁은 화면"],\r
        ].map(([value, label]) => (\r
          <button\r
            key={String(label)}\r
            type="button"\r
            aria-pressed={wide === value}\r
            onClick={() => setWide(value as boolean)}\r
            className="rounded-md border border-slate-300 px-2 py-1 aria-pressed:bg-slate-900 aria-pressed:text-white"\r
          >\r
            {label}\r
          </button>\r
        ))}\r
      </div>\r
      <div\r
        className="mx-auto h-56 overflow-hidden rounded-xl border border-slate-200 bg-white transition-[width] duration-300 motion-reduce:transition-none"\r
        style={{ width: wide ? 420 : 260 }}\r
      >\r
        <SidebarLayout\r
          sidebarLabel="워크스페이스 메뉴"\r
          sidebar={\r
            <ul className="flex gap-1 @sm:flex-col">\r
              {MENU.map((item) => (\r
                <li key={item}>\r
                  <button\r
                    type="button"\r
                    aria-current={current === item ? "page" : undefined}\r
                    onClick={() => setCurrent(item)}\r
                    className="rounded-md px-2.5 py-1.5 text-sm text-slate-600 hover:bg-slate-200 aria-[current=page]:bg-slate-900 aria-[current=page]:text-white @sm:w-full @sm:text-left"\r
                  >\r
                    {item}\r
                  </button>\r
                </li>\r
              ))}\r
            </ul>\r
          }\r
        >\r
          <h3 className="text-sm font-semibold text-slate-900">{current}</h3>\r
          <p className="mt-2 text-sm text-slate-600">{current} 화면의 내용이에요.</p>\r
        </SidebarLayout>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};