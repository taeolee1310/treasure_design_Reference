var e=`import { useState } from "react";\r
import { QrShare } from "@/shared/ui/patterns/qr-sharing/QrShare";\r
\r
const URL = "https://atlas.example/i/7KQ2";\r
\r
export function QrShareDemo() {\r
  const [open, setOpen] = useState(false);\r
  return (\r
    <section className="grid w-72 justify-items-center gap-3 rounded-3xl border border-slate-200 bg-white p-5 text-center">\r
      <h3 className="text-base font-bold text-slate-900">토요일 독서 모임</h3>\r
      {open ? (\r
        <>\r
          <QrShare url={URL} label="모임 초대 QR 코드" size={144} />\r
          <p className="text-xs text-slate-600">카메라로 찍으면 초대 페이지가 열려요</p>\r
          <p className="text-xs break-all text-slate-500">{URL}</p>\r
          <button\r
            type="button"\r
            onClick={() => setOpen(false)}\r
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs"\r
          >\r
            닫기\r
          </button>\r
        </>\r
      ) : (\r
        <button\r
          type="button"\r
          onClick={() => setOpen(true)}\r
          className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white"\r
        >\r
          QR 코드로 초대하기\r
        </button>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};