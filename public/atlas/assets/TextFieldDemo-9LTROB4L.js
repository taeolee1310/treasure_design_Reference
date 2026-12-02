var e=`import { useState, type FormEvent } from "react";\r
\r
import { TextField } from "@/shared/ui/patterns/text-field/TextField";\r
\r
function validate(value: string) {\r
  if (!value.trim()) return "닉네임을 입력해 주세요";\r
  if (value.trim().length > 12) return "12자 이하로 입력해 주세요";\r
  return undefined;\r
}\r
\r
export function TextFieldDemo() {\r
  const [nickname, setNickname] = useState("");\r
  const [error, setError] = useState<string>();\r
  const [saved, setSaved] = useState(false);\r
\r
  function handleSubmit(event: FormEvent<HTMLFormElement>) {\r
    event.preventDefault();\r
    const next = validate(nickname);\r
    setError(next);\r
    setSaved(!next);\r
  }\r
\r
  return (\r
    <form noValidate onSubmit={handleSubmit} className="w-full max-w-xs space-y-3">\r
      <TextField\r
        label="닉네임"\r
        required\r
        requiredLabel="필수"\r
        placeholder="예: 하늘"\r
        hint="2~12자로 입력해 주세요"\r
        error={error}\r
        value={nickname}\r
        onChange={(event) => {\r
          setNickname(event.target.value);\r
          setSaved(false);\r
          // Once an error is shown, re-check while typing so it clears as soon as it is fixed.\r
          if (error) setError(validate(event.target.value));\r
        }}\r
      />\r
      <button\r
        type="submit"\r
        className="w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
      >\r
        저장\r
      </button>\r
      <p role="status" className="min-h-5 text-center text-xs text-emerald-700">\r
        {saved ? "저장했어요" : ""}\r
      </p>\r
    </form>\r
  );\r
}\r
`;export{e as default};