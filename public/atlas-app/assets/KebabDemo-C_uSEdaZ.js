var e=`import { useState } from "react";\r
\r
const FILES = ["회의록.pdf", "예산표.xlsx", "사진.png"];\r
\r
export function KebabDemo() {\r
  const [files, setFiles] = useState(FILES);\r
  const [open, setOpen] = useState<string | null>(null);\r
  const [message, setMessage] = useState("");\r
\r
  return (\r
    <section className="w-72 rounded-3xl border border-slate-200 bg-white p-4">\r
      <h3 className="mb-2 text-sm font-bold text-slate-900">내 파일</h3>\r
      <ul className="divide-y divide-slate-100">\r
        {files.map((file) => (\r
          <li key={file} className="relative flex items-center justify-between py-2 text-sm">\r
            {file}\r
            <button\r
              type="button"\r
              aria-label={\`\${file} 더 보기\`}\r
              aria-haspopup="menu"\r
              aria-expanded={open === file}\r
              onClick={() => setOpen(open === file ? null : file)}\r
              className="grid size-8 place-items-center rounded-lg hover:bg-slate-100"\r
            >\r
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 fill-slate-700">\r
                <circle cx="12" cy="5" r="1.8" />\r
                <circle cx="12" cy="12" r="1.8" />\r
                <circle cx="12" cy="19" r="1.8" />\r
              </svg>\r
            </button>\r
            {open === file ? (\r
              <div\r
                role="menu"\r
                className="absolute top-9 right-0 z-10 grid w-32 rounded-xl bg-white p-1 shadow-lg ring-1 ring-slate-200"\r
              >\r
                <button\r
                  type="button"\r
                  role="menuitem"\r
                  autoFocus\r
                  onClick={() => {\r
                    setOpen(null);\r
                    setMessage(\`이름 바꾸기: \${file}\`);\r
                  }}\r
                  className="rounded-lg px-3 py-1.5 text-left hover:bg-slate-100"\r
                >\r
                  이름 바꾸기\r
                </button>\r
                <button\r
                  type="button"\r
                  role="menuitem"\r
                  onClick={() => {\r
                    setOpen(null);\r
                    setFiles(files.filter((item) => item !== file));\r
                    setMessage(\`삭제했어요: \${file}\`);\r
                  }}\r
                  className="rounded-lg px-3 py-1.5 text-left text-rose-600 hover:bg-slate-100"\r
                >\r
                  삭제\r
                </button>\r
              </div>\r
            ) : null}\r
          </li>\r
        ))}\r
      </ul>\r
      <p role="status" className="mt-2 h-4 text-xs text-slate-600">\r
        {message}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};