var e=`import { useEffect, useRef, useState } from "react";\r
import { Spinner } from "@/shared/ui/patterns/spinner/Spinner";\r
\r
export function SpinnerDemo() {\r
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");\r
  const timer = useRef<number | undefined>(undefined);\r
  useEffect(() => () => window.clearTimeout(timer.current), []);\r
\r
  function load() {\r
    if (timer.current !== undefined) return;\r
    setState("loading");\r
    timer.current = window.setTimeout(() => {\r
      timer.current = undefined;\r
      setState("done");\r
    }, 1200);\r
  }\r
\r
  return (\r
    <div className="grid w-full max-w-xs gap-3 rounded-xl bg-white p-4">\r
      <button\r
        type="button"\r
        onClick={load}\r
        disabled={state === "loading"}\r
        className="justify-self-start rounded-md bg-blue-700 px-3 py-2 text-sm font-medium text-white disabled:opacity-60"\r
      >\r
        새 소식 확인\r
      </button>\r
      {state === "loading" ? <Spinner label="소식을 확인하고 있어요" /> : null}\r
      {state === "done" ? (\r
        <p role="status" className="text-sm text-slate-700">\r
          새 소식이 없어요\r
        </p>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};