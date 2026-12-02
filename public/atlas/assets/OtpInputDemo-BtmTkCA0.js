var e=`import { useState } from "react";\r
\r
import { OtpInput } from "@/shared/ui/patterns/otp-input/OtpInput";\r
\r
const DEMO_CODE = "123456";\r
\r
export function OtpInputDemo() {\r
  const [code, setCode] = useState("");\r
  const [result, setResult] = useState<"ok" | "wrong" | null>(null);\r
\r
  return (\r
    <div className="flex flex-col items-center gap-3 text-center">\r
      <p className="text-sm text-slate-700">문자로 받은 6자리 코드를 입력해 주세요</p>\r
      <OtpInput\r
        label="인증번호"\r
        value={code}\r
        invalid={result === "wrong"}\r
        onChange={(next) => {\r
          setCode(next);\r
          setResult(null);\r
        }}\r
        onComplete={(value) => setResult(value === DEMO_CODE ? "ok" : "wrong")}\r
      />\r
      <p\r
        role="status"\r
        className={\`min-h-5 text-sm \${result === "wrong" ? "text-rose-600" : "text-emerald-700"}\`}\r
      >\r
        {result === "ok" ? "인증됐어요" : result === "wrong" ? "코드가 맞지 않아요" : ""}\r
      </p>\r
      <p className="text-xs text-slate-400">예시 코드: {DEMO_CODE}</p>\r
    </div>\r
  );\r
}\r
`;export{e as default};