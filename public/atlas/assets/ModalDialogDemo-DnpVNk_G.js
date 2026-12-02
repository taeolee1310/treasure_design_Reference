var e=`import { useState } from "react";\r
\r
import { ModalDialog } from "@/shared/ui/patterns/modal-dialog/ModalDialog";\r
\r
export function ModalDialogDemo() {\r
  const [open, setOpen] = useState(false);\r
  const [deleted, setDeleted] = useState(false);\r
\r
  return (\r
    <div className="flex flex-col items-center gap-3">\r
      <button\r
        type="button"\r
        onClick={() => setOpen(true)}\r
        className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"\r
      >\r
        삭제하기\r
      </button>\r
      <p role="status" className="min-h-5 text-xs text-slate-500">\r
        {deleted ? "프로젝트를 삭제했어요." : ""}\r
      </p>\r
\r
      <ModalDialog\r
        open={open}\r
        onClose={() => setOpen(false)}\r
        title="프로젝트를 삭제할까요?"\r
        description="삭제한 프로젝트와 파일은 복구할 수 없어요."\r
      >\r
        <div className="flex justify-end gap-2">\r
          {/* The safe action receives initial focus. */}\r
          <button\r
            type="button"\r
            autoFocus\r
            onClick={() => setOpen(false)}\r
            className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"\r
          >\r
            취소\r
          </button>\r
          <button\r
            type="button"\r
            onClick={() => {\r
              setDeleted(true);\r
              setOpen(false);\r
            }}\r
            className="rounded-lg bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"\r
          >\r
            삭제\r
          </button>\r
        </div>\r
      </ModalDialog>\r
    </div>\r
  );\r
}\r
`;export{e as default};