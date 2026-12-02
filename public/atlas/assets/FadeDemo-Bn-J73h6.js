var e=`import { useRef, useState } from "react";\r
import { Fade } from "@/shared/ui/patterns/fade/Fade";\r
\r
export function FadeDemo() {\r
  const [show, setShow] = useState(false);\r
  const timerRef = useRef(0);\r
\r
  function save() {\r
    setShow(true);\r
    window.clearTimeout(timerRef.current);\r
    timerRef.current = window.setTimeout(() => setShow(false), 2000);\r
  }\r
\r
  return (\r
    <section className="w-full max-w-xs">\r
      <div className="rounded-2xl border border-slate-200 bg-white p-4">\r
        <p className="text-sm font-semibold text-slate-900">메모</p>\r
        <p className="mt-1 text-sm text-slate-600">우유, 달걀, 식빵 사기</p>\r
        <button\r
          type="button"\r
          onClick={save}\r
          className="mt-3 rounded-lg bg-slate-900 px-3 py-1.5 text-sm text-white"\r
        >\r
          저장\r
        </button>\r
      </div>\r
      <div role="status" className="mt-3 h-9">\r
        <Fade show={show}>\r
          <p className="rounded-lg bg-slate-900 px-3 py-2 text-sm text-white">저장했어요</p>\r
        </Fade>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};