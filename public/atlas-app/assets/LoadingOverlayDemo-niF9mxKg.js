var e=`import { useEffect, useRef, useState, type FormEvent } from "react";\r
\r
import { LoadingOverlay } from "@/shared/ui/patterns/loading-overlay/LoadingOverlay";\r
\r
const SAVE_MS = 1500;\r
\r
export function LoadingOverlayDemo() {\r
  const [saving, setSaving] = useState(false);\r
  const [message, setMessage] = useState("");\r
  const timerRef = useRef(0);\r
\r
  useEffect(() => () => window.clearTimeout(timerRef.current), []);\r
\r
  function handleSubmit(event: FormEvent<HTMLFormElement>) {\r
    event.preventDefault();\r
    setSaving(true);\r
    setMessage("");\r
    timerRef.current = window.setTimeout(() => {\r
      setSaving(false);\r
      setMessage("저장했어요");\r
    }, SAVE_MS);\r
  }\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-2">\r
      <div className="rounded-xl border border-slate-200 bg-white">\r
        <LoadingOverlay loading={saving} label="저장하는 중">\r
          <form onSubmit={handleSubmit} className="space-y-3 p-4">\r
            <p className="text-sm font-semibold text-slate-900">프로필</p>\r
            <label className="block text-xs text-slate-600">\r
              이름\r
              <input\r
                defaultValue="김하늘"\r
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900"\r
              />\r
            </label>\r
            <label className="block text-xs text-slate-600">\r
              소개\r
              <input\r
                defaultValue="프로덕트 디자이너"\r
                className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900"\r
              />\r
            </label>\r
            <button\r
              type="submit"\r
              className="w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
            >\r
              저장\r
            </button>\r
          </form>\r
        </LoadingOverlay>\r
      </div>\r
      <p role="status" className="min-h-4 text-center text-xs text-emerald-700">\r
        {message}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};