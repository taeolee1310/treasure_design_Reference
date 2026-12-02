var e=`import { useState } from "react";\r
\r
import { ReasonButton } from "@/shared/ui/patterns/disabled-button/ReasonButton";\r
\r
export function DisabledButtonDemo() {\r
  const [agreed, setAgreed] = useState(false);\r
  const [done, setDone] = useState(false);\r
\r
  return (\r
    <div className="w-full max-w-xs space-y-3">\r
      <label className="flex items-center gap-2 text-sm text-slate-800">\r
        <input\r
          type="checkbox"\r
          checked={agreed}\r
          onChange={(event) => {\r
            setAgreed(event.target.checked);\r
            setDone(false);\r
          }}\r
        />\r
        이용약관에 동의해요\r
      </label>\r
      <ReasonButton\r
        disabledReason={agreed ? undefined : "약관에 동의해야 가입할 수 있어요"}\r
        onClick={() => setDone(true)}\r
      >\r
        가입하기\r
      </ReasonButton>\r
      <p role="status" className="min-h-4 text-center text-xs text-emerald-700">\r
        {done ? "가입했어요" : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};