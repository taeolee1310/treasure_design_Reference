var e=`import { useEffect, useRef, useState } from "react";\r
\r
import {\r
  LoadingButton,\r
  type LoadingButtonState,\r
} from "@/shared/ui/patterns/loading-button/LoadingButton";\r
\r
const LABELS: Record<LoadingButtonState, string> = {\r
  idle: "저장",\r
  loading: "저장하는 중",\r
  success: "저장했어요",\r
  error: "다시 시도",\r
};\r
\r
export function LoadingButtonDemo() {\r
  const [state, setState] = useState<LoadingButtonState>("idle");\r
  const [fail, setFail] = useState(false);\r
  const timerRef = useRef(0);\r
\r
  useEffect(() => () => window.clearTimeout(timerRef.current), []);\r
\r
  function save() {\r
    setState("loading");\r
    timerRef.current = window.setTimeout(() => {\r
      setState(fail ? "error" : "success");\r
      if (!fail) timerRef.current = window.setTimeout(() => setState("idle"), 2000);\r
    }, 1200);\r
  }\r
\r
  return (\r
    <div className="flex flex-col items-center gap-4">\r
      <LoadingButton state={state} onClick={save} labels={LABELS} />\r
      <label className="flex items-center gap-2 text-xs text-slate-600">\r
        <input type="checkbox" checked={fail} onChange={(event) => setFail(event.target.checked)} />\r
        실패하게 하기\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};