var e=`import { useState } from "react";\r
\r
const APPS = [\r
  ["메일", "bg-rose-200"],\r
  ["채팅", "bg-violet-200"],\r
  ["일정", "bg-sky-200"],\r
  ["메모", "bg-amber-200"],\r
  ["사진", "bg-emerald-200"],\r
  ["설정", "bg-slate-200"],\r
];\r
\r
export function WaffleDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [app, setApp] = useState("메일");\r
  return (\r
    <div className="relative h-64 w-72 rounded-3xl border border-slate-200 bg-white">\r
      <header className="flex items-center gap-2 border-b border-slate-100 px-3 py-2">\r
        <button\r
          type="button"\r
          aria-label="앱 전환"\r
          aria-expanded={open}\r
          onClick={() => setOpen((value) => !value)}\r
          className="grid size-9 place-items-center rounded-lg hover:bg-slate-100"\r
        >\r
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-slate-700">\r
            {[5, 12, 19].flatMap((y) =>\r
              [5, 12, 19].map((x) => <circle key={\`\${x}-\${y}\`} cx={x} cy={y} r="2" />),\r
            )}\r
          </svg>\r
        </button>\r
        <h3 className="text-sm font-bold text-slate-900">{app}</h3>\r
      </header>\r
      {open ? (\r
        <div\r
          role="dialog"\r
          aria-label="앱 전환"\r
          onKeyDown={(event) => event.key === "Escape" && setOpen(false)}\r
          className="absolute top-12 left-3 z-10 grid w-52 grid-cols-3 gap-1 rounded-2xl bg-white p-2 shadow-xl ring-1 ring-slate-200"\r
        >\r
          {APPS.map(([name, tone], index) => (\r
            <button\r
              key={name}\r
              type="button"\r
              autoFocus={index === 0}\r
              onClick={() => {\r
                setApp(name!);\r
                setOpen(false);\r
              }}\r
              className="grid justify-items-center gap-1 rounded-xl py-2 text-xs text-slate-700 hover:bg-slate-100"\r
            >\r
              <span aria-hidden="true" className={\`size-8 rounded-full \${tone}\`} />\r
              {name}\r
            </button>\r
          ))}\r
        </div>\r
      ) : null}\r
      <p className="p-4 text-sm text-slate-500">둥근 점 아홉 개 아이콘으로 다른 앱으로 이동해요</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};