var e=`import { useState } from "react";\r
\r
import {\r
  ConfirmationDialogProvider,\r
  useConfirm,\r
} from "@/shared/ui/patterns/confirmation-dialog/ConfirmationDialog";\r
\r
const DRAFT = "다음 주 출시 일정 정리";\r
\r
function NoteEditor() {\r
  const confirm = useConfirm();\r
  const [view, setView] = useState<"edit" | "list">("edit");\r
  const [text, setText] = useState(DRAFT);\r
  const [savedText, setSavedText] = useState("");\r
  const [message, setMessage] = useState("");\r
  const hasUnsavedChanges = text !== savedText;\r
\r
  async function goToList() {\r
    if (hasUnsavedChanges) {\r
      const leave = await confirm({\r
        title: "저장하지 않고 나갈까요?",\r
        description: "작성 중인 내용이 사라져요.",\r
        confirmLabel: "나가기",\r
        cancelLabel: "계속 작성",\r
        tone: "danger",\r
      });\r
      if (!leave) return;\r
      setText(savedText);\r
    }\r
    setMessage("");\r
    setView("list");\r
  }\r
\r
  if (view === "list") {\r
    return (\r
      <div className="w-full max-w-xs rounded-xl border border-slate-200 bg-white p-4">\r
        <p className="text-sm font-semibold text-slate-900">회의록 목록</p>\r
        <p className="mt-2 text-xs text-slate-500">{savedText || "저장된 회의록이 없어요"}</p>\r
        <button\r
          type="button"\r
          onClick={() => {\r
            setText(savedText || DRAFT);\r
            setView("edit");\r
          }}\r
          className="mt-3 w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
        >\r
          새로 작성\r
        </button>\r
      </div>\r
    );\r
  }\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <div className="rounded-xl border border-slate-200 bg-white p-4">\r
        <label htmlFor="confirmation-demo-note" className="text-sm font-semibold text-slate-900">\r
          회의록\r
        </label>\r
        <textarea\r
          id="confirmation-demo-note"\r
          value={text}\r
          onChange={(event) => setText(event.target.value)}\r
          rows={2}\r
          className="mt-2 block w-full resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm"\r
        />\r
        <div className="mt-3 flex gap-2">\r
          <button\r
            type="button"\r
            onClick={goToList}\r
            className="flex-1 rounded-lg border border-slate-300 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"\r
          >\r
            목록으로\r
          </button>\r
          <button\r
            type="button"\r
            onClick={() => {\r
              setSavedText(text);\r
              setMessage("저장했어요");\r
            }}\r
            className="flex-1 rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
          >\r
            저장\r
          </button>\r
        </div>\r
      </div>\r
      <p role="status" className="min-h-5 text-center text-xs text-slate-500">\r
        {message}\r
      </p>\r
    </div>\r
  );\r
}\r
\r
export function ConfirmationDialogDemo() {\r
  return (\r
    <ConfirmationDialogProvider>\r
      <NoteEditor />\r
    </ConfirmationDialogProvider>\r
  );\r
}\r
`;export{e as default};