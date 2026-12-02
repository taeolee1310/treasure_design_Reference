var e=`import { useEffect, useState } from "react";\r
import {\r
  AutosaveIndicator,\r
  type AutosaveStatus,\r
} from "@/shared/ui/patterns/autosave-indicator/AutosaveIndicator";\r
\r
export function AutosaveIndicatorDemo() {\r
  const [text, setText] = useState("토요일 오후 서울숲 산책");\r
  const [offline, setOffline] = useState(false);\r
  const [status, setStatus] = useState<AutosaveStatus>("saved");\r
\r
  useEffect(() => {\r
    if (status !== "saving") return;\r
    const timer = window.setTimeout(() => setStatus(offline ? "offline" : "saved"), 600);\r
    return () => window.clearTimeout(timer);\r
  }, [status, offline, text]);\r
\r
  return (\r
    <section className="grid w-80 gap-2 rounded-3xl border border-slate-200 bg-white p-5 text-sm">\r
      <div className="flex items-center justify-between">\r
        <h3 className="font-semibold text-slate-900">주말 계획</h3>\r
        <AutosaveIndicator\r
          status={status}\r
          labels={{\r
            idle: "",\r
            saving: "저장 중…",\r
            saved: "방금 저장됨",\r
            offline: "연결이 끊겨 이 기기에만 저장했어요",\r
          }}\r
        />\r
      </div>\r
      <label className="sr-only" htmlFor="autosave-note">\r
        메모\r
      </label>\r
      <textarea\r
        id="autosave-note"\r
        value={text}\r
        onChange={(event) => {\r
          setText(event.target.value);\r
          setStatus("saving");\r
        }}\r
        rows={3}\r
        className="rounded-lg border border-slate-300 px-3 py-2 text-slate-900"\r
      />\r
      <label className="flex items-center gap-2 text-xs text-slate-600">\r
        <input\r
          type="checkbox"\r
          checked={offline}\r
          onChange={(event) => setOffline(event.target.checked)}\r
        />\r
        인터넷 연결 끊어 보기\r
      </label>\r
    </section>\r
  );\r
}\r
`;export{e as default};