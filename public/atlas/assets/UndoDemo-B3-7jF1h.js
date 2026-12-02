var e=`import { useState } from "react";\r
\r
import { UndoBar } from "@/shared/ui/patterns/undo/UndoBar";\r
\r
const MAILS = ["주간 회의 안내", "배송이 시작됐어요", "청구서가 도착했어요"] as const;\r
\r
interface Pending {\r
  readonly mail: string;\r
  readonly index: number;\r
  readonly key: number;\r
}\r
\r
export function UndoDemo() {\r
  const [mails, setMails] = useState<readonly string[]>(MAILS);\r
  const [pending, setPending] = useState<Pending | null>(null);\r
  const [message, setMessage] = useState("");\r
\r
  function remove(mail: string) {\r
    // One undo at a time: a new delete commits the previous one.\r
    setMails((current) => current.filter((item) => item !== mail));\r
    setPending((previous) => ({\r
      mail,\r
      index: mails.indexOf(mail),\r
      key: (previous?.key ?? 0) + 1,\r
    }));\r
    setMessage("");\r
  }\r
\r
  function undo() {\r
    if (!pending) return;\r
    setMails((current) => current.toSpliced(pending.index, 0, pending.mail));\r
    setPending(null);\r
    setMessage("삭제를 되돌렸어요");\r
  }\r
\r
  return (\r
    <div className="w-full max-w-sm space-y-3">\r
      <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">\r
        {mails.map((mail) => (\r
          <li\r
            key={mail}\r
            className="flex items-center justify-between px-4 py-2.5 text-sm text-slate-800"\r
          >\r
            {mail}\r
            <button\r
              type="button"\r
              aria-label={\`\${mail} 삭제\`}\r
              onClick={() => remove(mail)}\r
              className="grid size-7 place-items-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-rose-600"\r
            >\r
              <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="size-4">\r
                <path d="M8 2a1 1 0 0 0-1 1v1H4a1 1 0 0 0 0 2h12a1 1 0 1 0 0-2h-3V3a1 1 0 0 0-1-1H8Zm-3 6 .8 8.1A2 2 0 0 0 7.8 18h4.4a2 2 0 0 0 2-1.9L15 8H5Z" />\r
              </svg>\r
            </button>\r
          </li>\r
        ))}\r
        {mails.length === 0 ? (\r
          <li className="px-4 py-2.5 text-sm text-slate-500">받은 메일이 없어요</li>\r
        ) : null}\r
      </ul>\r
      {pending ? (\r
        <UndoBar\r
          key={pending.key}\r
          message="메일 1개를 삭제했어요"\r
          undoLabel="되돌리기"\r
          onUndo={undo}\r
          onExpire={() => {\r
            setPending(null);\r
            setMessage("메일을 영구 삭제했어요");\r
          }}\r
        />\r
      ) : (\r
        <p role="status" className="min-h-5 text-center text-xs text-slate-500">\r
          {message}\r
        </p>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};