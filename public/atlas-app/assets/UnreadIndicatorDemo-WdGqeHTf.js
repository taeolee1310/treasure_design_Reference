var e=`import { useState } from "react";\r
\r
import { UnreadIndicator } from "@/shared/ui/patterns/unread-indicator/UnreadIndicator";\r
\r
const INITIAL = [\r
  { id: "a", from: "김하늘", subject: "시안 확인 부탁드려요", unread: true },\r
  { id: "b", from: "이도윤", subject: "회의록 공유해요", unread: true },\r
  { id: "c", from: "박서준", subject: "점심 메뉴 투표", unread: false },\r
];\r
\r
export function UnreadIndicatorDemo() {\r
  const [mails, setMails] = useState(INITIAL);\r
\r
  return (\r
    <div className="w-full max-w-xs">\r
      <ul\r
        aria-label="받은 메일"\r
        className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white"\r
      >\r
        {mails.map((mail) => (\r
          <li key={mail.id}>\r
            <button\r
              type="button"\r
              onClick={() =>\r
                setMails((current) =>\r
                  current.map((item) => (item.id === mail.id ? { ...item, unread: false } : item)),\r
                )\r
              }\r
              className="flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-slate-50"\r
            >\r
              <UnreadIndicator unread={mail.unread} label="안 읽음" />\r
              <span className="min-w-0 flex-1">\r
                <span\r
                  className={\`block text-sm \${mail.unread ? "font-semibold text-slate-900" : "text-slate-600"}\`}\r
                >\r
                  {mail.subject}\r
                </span>\r
                <span className="block text-xs text-slate-500">{mail.from}</span>\r
              </span>\r
            </button>\r
          </li>\r
        ))}\r
      </ul>\r
      <button\r
        type="button"\r
        onClick={() => setMails(INITIAL)}\r
        className="mt-2 text-xs text-slate-500 underline"\r
      >\r
        처음 상태로\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};