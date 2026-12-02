var e=`import { useId, useState, type FormEvent } from "react";\r
\r
export interface LoginFormLabels {\r
  readonly email: string;\r
  readonly password: string;\r
  readonly show: string;\r
  readonly remember: string;\r
  readonly submit: string;\r
  readonly forgot: string;\r
}\r
\r
export interface LoginFormProps {\r
  /** Returns an error message to show, or null when signed in. */\r
  readonly onSubmit: (email: string, password: string, remember: boolean) => string | null;\r
  readonly onForgot: () => void;\r
  readonly labels?: LoginFormLabels;\r
  readonly emailPlaceholder?: string;\r
  readonly passwordPlaceholder?: string;\r
}\r
\r
const DEFAULT_LABELS: LoginFormLabels = {\r
  email: "이메일",\r
  password: "비밀번호",\r
  show: "보기",\r
  remember: "로그인 상태 유지",\r
  submit: "로그인",\r
  forgot: "비밀번호를 잊었나요?",\r
};\r
\r
const field =\r
  "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none";\r
\r
/**\r
 * Email and password sign-in. One error message covers both fields so it never says\r
 * which one was wrong, and it is announced as an alert next to the button. Autocomplete\r
 * hints let password managers fill the form.\r
 */\r
export function LoginForm({\r
  onSubmit,\r
  onForgot,\r
  labels = DEFAULT_LABELS,\r
  emailPlaceholder,\r
  passwordPlaceholder,\r
}: LoginFormProps) {\r
  const id = useId();\r
  const [email, setEmail] = useState("");\r
  const [password, setPassword] = useState("");\r
  const [visible, setVisible] = useState(false);\r
  const [remember, setRemember] = useState(true);\r
  const [error, setError] = useState<string | null>(null);\r
\r
  function handleSubmit(event: FormEvent) {\r
    event.preventDefault();\r
    setError(onSubmit(email.trim(), password, remember));\r
  }\r
\r
  return (\r
    <form onSubmit={handleSubmit} className="grid gap-3" noValidate>\r
      <label className="text-sm font-medium text-slate-800">\r
        {labels.email}\r
        <input\r
          type="email"\r
          autoComplete="username"\r
          value={email}\r
          placeholder={emailPlaceholder}\r
          onChange={(event) => setEmail(event.target.value)}\r
          aria-invalid={error ? true : undefined}\r
          aria-describedby={error ? \`\${id}-error\` : undefined}\r
          className={field}\r
        />\r
      </label>\r
      <label className="text-sm font-medium text-slate-800">\r
        {labels.password}\r
        <span className="relative block">\r
          <input\r
            type={visible ? "text" : "password"}\r
            autoComplete="current-password"\r
            value={password}\r
            placeholder={passwordPlaceholder}\r
            onChange={(event) => setPassword(event.target.value)}\r
            aria-invalid={error ? true : undefined}\r
            aria-describedby={error ? \`\${id}-error\` : undefined}\r
            className={\`\${field} pr-12\`}\r
          />\r
          <button\r
            type="button"\r
            aria-pressed={visible}\r
            onClick={() => setVisible((value) => !value)}\r
            className="absolute top-1/2 right-2 -translate-y-1/2 text-xs text-slate-600"\r
          >\r
            {labels.show}\r
          </button>\r
        </span>\r
      </label>\r
      <label className="flex items-center gap-2 text-sm text-slate-700">\r
        <input\r
          type="checkbox"\r
          checked={remember}\r
          onChange={(event) => setRemember(event.target.checked)}\r
        />\r
        {labels.remember}\r
      </label>\r
      <p id={\`\${id}-error\`} role="alert" className="min-h-4 text-xs font-medium text-rose-600">\r
        {error}\r
      </p>\r
      <button\r
        type="submit"\r
        className="rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
      >\r
        {labels.submit}\r
      </button>\r
      <button\r
        type="button"\r
        onClick={onForgot}\r
        className="justify-self-center text-xs text-slate-600 underline"\r
      >\r
        {labels.forgot}\r
      </button>\r
    </form>\r
  );\r
}\r
`;export{e as default};