var e=`import { useId, useState, type FormEvent } from "react";\r
\r
export interface PasswordResetLabels {\r
  readonly title: string;\r
  readonly intro: string;\r
  readonly email: string;\r
  readonly submit: string;\r
  readonly invalid: string;\r
  readonly sentTitle: string;\r
  readonly sent: (email: string) => string;\r
  readonly again: string;\r
}\r
\r
export interface PasswordResetProps {\r
  readonly onRequest: (email: string) => void;\r
  readonly labels?: PasswordResetLabels;\r
  readonly placeholder?: string;\r
}\r
\r
const DEFAULT_LABELS: PasswordResetLabels = {\r
  title: "비밀번호 재설정",\r
  intro: "가입한 이메일을 입력하면 재설정 링크를 보내 드려요.",\r
  email: "이메일",\r
  submit: "재설정 링크 받기",\r
  invalid: "이메일 형식을 확인해 주세요",\r
  sentTitle: "메일을 확인해 주세요",\r
  sent: (email) =>\r
    \`\${email} 주소가 가입되어 있다면 재설정 링크를 보냈어요. 링크는 30분 동안 쓸 수 있어요.\`,\r
  again: "다른 이메일로 다시 받기",\r
};\r
\r
/**\r
 * Request step of a password reset. The confirmation reads the same whether or not the\r
 * address has an account, so the form cannot be used to find out who is a member.\r
 */\r
export function PasswordReset({\r
  onRequest,\r
  labels = DEFAULT_LABELS,\r
  placeholder,\r
}: PasswordResetProps) {\r
  const id = useId();\r
  const [email, setEmail] = useState("");\r
  const [sent, setSent] = useState<string | null>(null);\r
  const [invalid, setInvalid] = useState(false);\r
\r
  function handleSubmit(event: FormEvent) {\r
    event.preventDefault();\r
    const value = email.trim();\r
    if (!/.+@.+\\..+/.test(value)) {\r
      setInvalid(true);\r
      return;\r
    }\r
    onRequest(value);\r
    setSent(value);\r
  }\r
\r
  if (sent) {\r
    return (\r
      <section role="status" className="grid gap-3 text-sm text-slate-700">\r
        <h2 className="text-lg font-bold text-slate-900">{labels.sentTitle}</h2>\r
        <p>{labels.sent(sent)}</p>\r
        <button\r
          type="button"\r
          onClick={() => {\r
            setSent(null);\r
            setEmail("");\r
          }}\r
          className="justify-self-start text-xs text-slate-600 underline"\r
        >\r
          {labels.again}\r
        </button>\r
      </section>\r
    );\r
  }\r
\r
  return (\r
    <form onSubmit={handleSubmit} noValidate className="grid gap-3 text-sm text-slate-700">\r
      <h2 className="text-lg font-bold text-slate-900">{labels.title}</h2>\r
      <p>{labels.intro}</p>\r
      <label className="font-medium text-slate-800">\r
        {labels.email}\r
        <input\r
          type="email"\r
          autoComplete="email"\r
          value={email}\r
          placeholder={placeholder}\r
          aria-invalid={invalid ? true : undefined}\r
          aria-describedby={id}\r
          onChange={(event) => {\r
            setEmail(event.target.value);\r
            setInvalid(false);\r
          }}\r
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 placeholder:text-slate-400 aria-invalid:border-rose-500"\r
        />\r
      </label>\r
      <p id={id} aria-live="polite" className="min-h-4 text-xs text-rose-600">\r
        {invalid ? labels.invalid : ""}\r
      </p>\r
      <button type="submit" className="rounded-lg bg-slate-900 py-2 font-semibold text-white">\r
        {labels.submit}\r
      </button>\r
    </form>\r
  );\r
}\r
`;export{e as default};