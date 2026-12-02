var e=`import { useEffect, useRef, useState } from "react";\r
import { ProgressBar } from "@/shared/ui/patterns/progress-bar/ProgressBar";\r
\r
export function ProgressBarDemo() {\r
  const [percent, setPercent] = useState(0);\r
  const timer = useRef<number | undefined>(undefined);\r
  useEffect(() => () => window.clearInterval(timer.current), []);\r
\r
  function upload() {\r
    if (timer.current !== undefined) return;\r
    let current = 0;\r
    setPercent(current);\r
    timer.current = window.setInterval(() => {\r
      current += 20;\r
      setPercent(current);\r
      if (current === 100) {\r
        window.clearInterval(timer.current);\r
        timer.current = undefined;\r
      }\r
    }, 220);\r
  }\r
\r
  return (\r
    <div className="grid w-full max-w-xs gap-3 rounded-xl bg-white p-4">\r
      <button\r
        type="button"\r
        onClick={upload}\r
        disabled={percent > 0 && percent < 100}\r
        className="justify-self-start rounded-md bg-blue-700 px-3 py-2 text-sm font-medium text-white disabled:opacity-60"\r
      >\r
        업로드 시작\r
      </button>\r
      <ProgressBar label="포트폴리오 파일" percent={percent} smoothMs={220} />\r
      <p role="status" className="min-h-5 text-sm text-slate-700">\r
        {percent === 100 ? "업로드 완료" : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};