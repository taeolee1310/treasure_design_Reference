var e=`import { useEffect, useState } from "react";\r
\r
import { ProgressRing } from "@/shared/ui/patterns/progress-ring/ProgressRing";\r
\r
const STEP = 10;\r
const TICK_MS = 250;\r
\r
export function ProgressRingDemo() {\r
  const [progress, setProgress] = useState<number | null>(null);\r
  const running = progress !== null && progress < 100;\r
\r
  useEffect(() => {\r
    if (!running) return;\r
    const timer = window.setInterval(() => {\r
      setProgress((value) => Math.min(100, (value ?? 0) + STEP));\r
    }, TICK_MS);\r
    return () => window.clearInterval(timer);\r
  }, [running]);\r
\r
  return (\r
    <div className="flex w-full max-w-xs items-center gap-4 rounded-xl border border-slate-200 bg-white p-4">\r
      <ProgressRing value={progress ?? 0} label="사진 백업" smoothMs={TICK_MS} />\r
      <div className="flex-1">\r
        <p className="text-sm font-semibold text-slate-900">사진 백업</p>\r
        <p role="status" className="text-xs text-slate-500">\r
          {progress === 100 ? "백업 완료" : running ? "사진 120장 백업 중" : "사진 120장"}\r
        </p>\r
      </div>\r
      <button\r
        type="button"\r
        disabled={running}\r
        onClick={() => setProgress(0)}\r
        className="rounded-lg bg-slate-900 px-3 py-2 text-sm font-semibold text-white hover:bg-slate-700 disabled:opacity-50"\r
      >\r
        백업 시작\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};