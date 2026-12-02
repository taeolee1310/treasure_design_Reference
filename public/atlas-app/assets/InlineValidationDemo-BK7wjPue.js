var e=`import { useState, type FormEvent } from "react";\r
\r
import { TextField } from "@/shared/ui/patterns/inline-validation/TextField";\r
\r
const EMAIL_PATTERN = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\r
\r
export function validateEmail(value: string): string | undefined {\r
  if (value.trim() === "") return "이메일을 입력해 주세요.";\r
  if (!EMAIL_PATTERN.test(value)) return "이메일 형식이 올바르지 않아요. 예: name@example.com";\r
  return undefined;\r
}\r
\r
export function InlineValidationDemo() {\r
  const [email, setEmail] = useState("");\r
  const [touched, setTouched] = useState(false);\r
  const [submitted, setSubmitted] = useState(false);\r
  // Validate after the user leaves the field, not on every keystroke.\r
  const error = touched ? validateEmail(email) : undefined;\r
\r
  function handleSubmit(event: FormEvent<HTMLFormElement>) {\r
    event.preventDefault();\r
    setTouched(true);\r
    setSubmitted(validateEmail(email) === undefined);\r
  }\r
\r
  return (\r
    <form noValidate onSubmit={handleSubmit} className="w-full max-w-xs">\r
      <TextField\r
        label="이메일"\r
        description="영수증을 받을 주소를 입력해 주세요."\r
        type="email"\r
        autoComplete="email"\r
        placeholder="name@example.com"\r
        value={email}\r
        error={error}\r
        onChange={(event) => {\r
          setEmail(event.target.value);\r
          setSubmitted(false);\r
        }}\r
        onBlur={() => setTouched(true)}\r
      />\r
      <button\r
        type="submit"\r
        className="mt-2 w-full rounded-lg bg-slate-900 py-2.5 text-sm font-semibold text-white hover:bg-slate-700"\r
      >\r
        영수증 받기\r
      </button>\r
      <p role="status" className="mt-2 min-h-5 text-center text-xs text-emerald-700">\r
        {submitted ? "영수증을 보냈어요." : ""}\r
      </p>\r
    </form>\r
  );\r
}\r
`;export{e as default};