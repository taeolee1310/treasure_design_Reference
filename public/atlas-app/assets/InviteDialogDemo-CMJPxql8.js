var e=`import { useState } from "react";\r
import { InviteDialog } from "@/shared/ui/patterns/invite-dialog/InviteDialog";\r
\r
export function InviteDialogDemo() {\r
  const [open, setOpen] = useState(true);\r
  const [result, setResult] = useState("");\r
  return (\r
    <section className="grid w-80 gap-3">\r
      <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">\r
        <h3 className="text-sm font-bold text-slate-900">디자인 팀</h3>\r
        <button\r
          type="button"\r
          onClick={() => setOpen(true)}\r
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
        >\r
          초대하기\r
        </button>\r
      </div>\r
      {open ? (\r
        <InviteDialog\r
          title="팀에 초대하기"\r
          placeholder="name@example.com"\r
          inviteLabel={(count) => \`\${count}명 초대하기\`}\r
          closeLabel="닫기"\r
          emailLabel="이메일"\r
          invalidLabel="이메일 주소 형식을 확인해 주세요"\r
          onClose={() => setOpen(false)}\r
          onInvite={(emails) => {\r
            setOpen(false);\r
            setResult(\`\${emails.length}명에게 초대를 보냈어요\`);\r
          }}\r
        />\r
      ) : null}\r
      <p role="status" className="h-4 text-xs text-emerald-700">\r
        {result}\r
      </p>\r
    </section>\r
  );\r
}\r
`;export{e as default};