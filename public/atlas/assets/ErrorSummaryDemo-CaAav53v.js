var e=`import { useId, useState, type FormEvent } from "react";\r
\r
import { ErrorSummary, type FieldError } from "@/shared/ui/patterns/error-summary/ErrorSummary";\r
\r
export function ErrorSummaryDemo() {\r
  const emailId = useId();\r
  const passwordId = useId();\r
  const [email, setEmail] = useState("");\r
  const [password, setPassword] = useState("");\r
  const [errors, setErrors] = useState<readonly FieldError[]>([]);\r
  const [done, setDone] = useState(false);\r
\r
  function handleSubmit(event: FormEvent<HTMLFormElement>) {\r
    event.preventDefault();\r
    const next: FieldError[] = [];\r
    if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {\r
      next.push({ fieldId: emailId, message: "이메일 형식이 올바르지 않아요" });\r
    }\r
    if (password.length < 8) {\r
      next.push({ fieldId: passwordId, message: "비밀번호를 8자 이상 입력해 주세요" });\r
    }\r
    setErrors(next);\r
    setDone(next.length === 0);\r
  }\r
\r
  const errorFor = (fieldId: string) => errors.find((error) => error.fieldId === fieldId);\r
\r
  return (\r
    <form noValidate onSubmit={handleSubmit} className="w-full max-w-xs space-y-3">\r
      <ErrorSummary errors={errors} title={(count) => \`\${count}개 항목을 확인해 주세요\`} />\r
      {[\r
        { id: emailId, label: "이메일", type: "email", value: email, set: setEmail },\r
        { id: passwordId, label: "비밀번호", type: "password", value: password, set: setPassword },\r
      ].map((field) => {\r
        const error = errorFor(field.id);\r
        return (\r
          <div key={field.id}>\r
            <label htmlFor={field.id} className="text-sm font-medium text-slate-800">\r
              {field.label}\r
            </label>\r
            <input\r
              id={field.id}\r
              type={field.type}\r
              value={field.value}\r
              onChange={(event) => field.set(event.target.value)}\r
              aria-invalid={error ? true : undefined}\r
              aria-describedby={error ? \`\${field.id}-error\` : undefined}\r
              className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm aria-invalid:border-rose-500"\r
            />\r
            {error ? (\r
              <p id={\`\${field.id}-error\`} className="mt-1 text-xs text-rose-600">\r
                {error.message}\r
              </p>\r
            ) : null}\r
          </div>\r
        );\r
      })}\r
      <button\r
        type="submit"\r
        className="w-full rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white hover:bg-slate-700"\r
      >\r
        가입하기\r
      </button>\r
      <p role="status" className="text-center text-xs text-emerald-700">\r
        {done ? "가입했어요" : ""}\r
      </p>\r
    </form>\r
  );\r
}\r
`;export{e as default};