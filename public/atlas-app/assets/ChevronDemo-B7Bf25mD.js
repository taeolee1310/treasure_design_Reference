var e=`import { useState } from "react";\r
\r
const ROWS = ["알림", "개인정보", "화면"];\r
\r
function Chevron({ back = false }: { readonly back?: boolean }) {\r
  return (\r
    <svg\r
      viewBox="0 0 24 24"\r
      aria-hidden="true"\r
      className={\`size-4 fill-none stroke-current stroke-2 \${back ? "rotate-180" : ""}\`}\r
    >\r
      <path d="m9 6 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />\r
    </svg>\r
  );\r
}\r
\r
export function ChevronDemo() {\r
  const [screen, setScreen] = useState<string | null>(null);\r
  return (\r
    <section className="h-64 w-72 overflow-hidden rounded-3xl border border-slate-200 bg-white">\r
      {screen ? (\r
        <div>\r
          <header className="flex items-center gap-1 border-b border-slate-100 px-2 py-2">\r
            <button\r
              type="button"\r
              autoFocus\r
              onClick={() => setScreen(null)}\r
              className="flex items-center rounded-lg px-2 py-1 text-sm text-blue-700 hover:bg-slate-100"\r
            >\r
              <Chevron back />\r
              설정\r
            </button>\r
            <h3 className="text-sm font-bold text-slate-900">{screen}</h3>\r
          </header>\r
          <p className="p-4 text-sm text-slate-600">{screen} 설정 화면</p>\r
        </div>\r
      ) : (\r
        <>\r
          <h3 className="border-b border-slate-100 px-4 py-3 text-sm font-bold text-slate-900">\r
            설정\r
          </h3>\r
          <ul className="divide-y divide-slate-100">\r
            {ROWS.map((row) => (\r
              <li key={row}>\r
                <button\r
                  type="button"\r
                  onClick={() => setScreen(row)}\r
                  className="flex w-full items-center justify-between px-4 py-3 text-left text-sm hover:bg-slate-50"\r
                >\r
                  {row}\r
                  <span className="text-slate-400">\r
                    <Chevron />\r
                  </span>\r
                </button>\r
              </li>\r
            ))}\r
          </ul>\r
        </>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};