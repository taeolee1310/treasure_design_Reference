var e=`import { useState } from "react";\r
import { UnsavedChangesDialog } from "@/shared/ui/patterns/unsaved-changes/UnsavedChangesDialog";\r
\r
const SAVED = "망원동에 사는 사진 찍는 사람";\r
\r
export function UnsavedChangesDialogDemo() {\r
  const [saved, setSaved] = useState(SAVED);\r
  const [draft, setDraft] = useState(SAVED);\r
  const [asking, setAsking] = useState(false);\r
  const [result, setResult] = useState("");\r
  const leave = (message: string) => {\r
    setAsking(false);\r
    setResult(message);\r
  };\r
\r
  return (\r
    <section className="relative grid w-80 gap-3 rounded-3xl border border-slate-200 bg-white p-5 text-sm">\r
      <div className="flex items-center gap-2">\r
        <button\r
          type="button"\r
          onClick={() => {\r
            if (draft === saved) leave("목록으로 나갔어요");\r
            else setAsking(true);\r
          }}\r
          className="rounded-lg border border-slate-300 px-2 py-1 text-xs text-slate-700"\r
        >\r
          ‹ 뒤로\r
        </button>\r
        <h3 className="font-semibold text-slate-900">프로필 편집</h3>\r
      </div>\r
      <label className="grid gap-1 text-slate-700">\r
        소개\r
        <input\r
          value={draft}\r
          onChange={(event) => {\r
            setDraft(event.target.value);\r
            setResult("");\r
          }}\r
          className="rounded-lg border border-slate-300 px-3 py-2 text-slate-900"\r
        />\r
      </label>\r
      <p role="status" className="min-h-4 text-xs text-slate-600">\r
        {result}\r
      </p>\r
      <div className="absolute inset-x-4 top-12">\r
        <UnsavedChangesDialog\r
          open={asking}\r
          onSave={() => {\r
            setSaved(draft);\r
            leave("소개를 저장하고 목록으로 나갔어요");\r
          }}\r
          onDiscard={() => {\r
            setDraft(saved);\r
            leave("바꾼 소개 없이 목록으로 나갔어요");\r
          }}\r
          onCancel={() => setAsking(false)}\r
          labels={{\r
            title: "저장하지 않은 내용이 있어요",\r
            body: "나가면 바꾼 소개가 사라져요",\r
            save: "저장하고 나가기",\r
            discard: "저장하지 않고 나가기",\r
            cancel: "계속 편집",\r
          }}\r
        />\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};