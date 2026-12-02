var e=`import { useState } from "react";\r
import { EdgeSwipe } from "@/shared/ui/patterns/edge-swipe/EdgeSwipe";\r
\r
const FOLDERS = ["받은 편지함", "보낸 편지함", "임시 보관함"];\r
const MAILS = ["주간 회의 안내", "결제 영수증", "새 댓글 알림"];\r
\r
export function EdgeSwipeDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [folder, setFolder] = useState(FOLDERS[0]);\r
\r
  return (\r
    <div className="h-64 w-full max-w-xs overflow-hidden rounded-2xl border border-slate-200 bg-white">\r
      <EdgeSwipe\r
        open={open}\r
        onOpenChange={setOpen}\r
        panelLabel="편지함"\r
        width={168}\r
        panel={\r
          <ul className="grid gap-1 p-2 pt-4">\r
            {FOLDERS.map((item) => (\r
              <li key={item}>\r
                <button\r
                  type="button"\r
                  aria-current={item === folder ? "page" : undefined}\r
                  onClick={() => {\r
                    setFolder(item);\r
                    setOpen(false);\r
                  }}\r
                  className="w-full rounded-lg px-2 py-2 text-left text-sm aria-[current=page]:bg-blue-50 aria-[current=page]:font-semibold aria-[current=page]:text-blue-700"\r
                >\r
                  {item}\r
                </button>\r
              </li>\r
            ))}\r
          </ul>\r
        }\r
      >\r
        <header className="flex items-center gap-2 border-b border-slate-100 px-2 py-2">\r
          <button\r
            type="button"\r
            aria-label="편지함 열기"\r
            aria-expanded={open}\r
            onClick={() => setOpen(true)}\r
            className="grid size-8 place-items-center rounded-md hover:bg-slate-100"\r
          >\r
            <span aria-hidden="true">☰</span>\r
          </button>\r
          <h2 className="text-sm font-semibold text-slate-900">{folder}</h2>\r
        </header>\r
        <ul className="divide-y divide-slate-100 text-sm">\r
          {MAILS.map((mail) => (\r
            <li key={mail} className="px-4 py-3 text-slate-700">\r
              {mail}\r
            </li>\r
          ))}\r
        </ul>\r
      </EdgeSwipe>\r
    </div>\r
  );\r
}\r
`;export{e as default};