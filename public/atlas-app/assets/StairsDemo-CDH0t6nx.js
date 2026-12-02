var e=`import { useState } from "react";\r
\r
const SECTIONS = ["서울숲", "한강공원", "인왕산"];\r
\r
export function StairsDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [section, setSection] = useState<string | null>(null);\r
  return (\r
    <section className="relative h-64 w-72 rounded-3xl border border-slate-200 bg-white">\r
      <header className="flex items-center justify-between border-b border-slate-100 px-4 py-2">\r
        <h3 className="text-sm font-bold text-slate-900">주말 산책 코스</h3>\r
        <button\r
          type="button"\r
          aria-expanded={open}\r
          onClick={() => setOpen((value) => !value)}\r
          className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1 text-sm hover:bg-slate-100"\r
        >\r
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 stroke-slate-800 stroke-2">\r
            <path d="M4 6h10M8 12h10M12 18h8" strokeLinecap="round" />\r
          </svg>\r
          목차\r
        </button>\r
      </header>\r
      {open ? (\r
        <nav\r
          aria-label="목차"\r
          className="absolute top-12 right-3 z-10 grid w-40 rounded-xl bg-white p-1 text-sm shadow-lg ring-1 ring-slate-200"\r
        >\r
          {SECTIONS.map((item, index) => (\r
            <button\r
              key={item}\r
              type="button"\r
              autoFocus={index === 0}\r
              onClick={() => {\r
                setSection(item);\r
                setOpen(false);\r
              }}\r
              className="rounded-lg px-3 py-1.5 text-left hover:bg-slate-100"\r
            >\r
              {item}\r
            </button>\r
          ))}\r
        </nav>\r
      ) : null}\r
      <p role="status" className="p-4 text-sm text-slate-600">\r
        {section\r
          ? \`\${section} 부분으로 이동했어요\`\r
          : "엇갈린 가로줄 아이콘은 뜻이 덜 알려져 있어 글자를 함께 둬요"}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};