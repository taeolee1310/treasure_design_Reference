var e=`import { useEffect, useState } from "react";\r
\r
import {\r
  ProgressToast,\r
  type ProgressToastStatus,\r
} from "@/shared/ui/patterns/progress-toast/ProgressToast";\r
\r
type Upload = { readonly status: ProgressToastStatus; readonly progress: number } | null;\r
\r
const STEP = 12;\r
const TICK_MS = 300;\r
\r
export function ProgressToastDemo() {\r
  const [upload, setUpload] = useState<Upload>(null);\r
  const running = upload?.status === "running";\r
\r
  useEffect(() => {\r
    if (!running) return;\r
    const timer = window.setInterval(() => {\r
      setUpload((current) => {\r
        if (!current || current.status !== "running") return current;\r
        const progress = Math.min(100, current.progress + STEP);\r
        return { progress, status: progress === 100 ? "done" : "running" };\r
      });\r
    }, TICK_MS);\r
    return () => window.clearInterval(timer);\r
  }, [running]);\r
\r
  return (\r
    <div className="flex flex-col items-center gap-4">\r
      <button\r
        type="button"\r
        disabled={running}\r
        onClick={() => setUpload({ status: "running", progress: 0 })}\r
        className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-50"\r
      >\r
        파일 올리기\r
      </button>\r
      {upload ? (\r
        <ProgressToast\r
          title="회의록.pdf 올리는 중"\r
          progress={upload.progress}\r
          status={upload.status}\r
          resultText={upload.status === "done" ? "회의록.pdf 올리기 완료" : "올리기를 취소했어요"}\r
          onCancel={() => setUpload({ status: "error", progress: upload.progress })}\r
        />\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};