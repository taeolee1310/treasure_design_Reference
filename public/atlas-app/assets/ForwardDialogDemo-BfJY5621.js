var e=`import { useState } from "react";\r
import { ForwardDialog } from "@/shared/ui/patterns/send-forward/ForwardDialog";\r
\r
const CONTACTS = [\r
  { id: "sky", name: "하늘" },\r
  { id: "doyun", name: "도윤" },\r
  { id: "seoyeon", name: "서연" },\r
  { id: "team", name: "디자인 팀" },\r
];\r
\r
export function ForwardDialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [result, setResult] = useState("");\r
  return (\r
    <section className="grid w-80 gap-3">\r
      <div className="flex items-end justify-between rounded-2xl border border-slate-200 bg-white p-3">\r
        <span className="h-20 w-32 rounded-xl bg-gradient-to-br from-emerald-200 to-sky-300" />\r
        <button\r
          type="button"\r
          onClick={() => setOpen(true)}\r
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
        >\r
          전달\r
        </button>\r
      </div>\r
      {open ? (\r
        <ForwardDialog\r
          title="사진 전달"\r
          contacts={CONTACTS}\r
          searchLabel="이름 검색"\r
          noteLabel="메시지 덧붙이기"\r
          sendLabel={(count) => \`\${count}명에게 보내기\`}\r
          closeLabel="닫기"\r
          onClose={() => setOpen(false)}\r
          onSend={(ids) => {\r
            setOpen(false);\r
            setResult(\`\${ids.length}명에게 보냈어요\`);\r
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