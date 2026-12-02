var e=`import { useId, useState, type FormEvent } from "react";\r
\r
export interface SignupRule {\r
  readonly label: string;\r
  readonly test: (password: string) => boolean;\r
}\r
\r
export interface SignupFormLabels {\r
  readonly name: string;\r
  readonly email: string;\r
  readonly password: string;\r
  readonly taken: string;\r
  readonly met: string;\r
  readonly unmet: string;\r
  readonly submit: string;\r
  readonly fix: string;\r
}\r
\r
export interface SignupFormProps {\r
  readonly rules: readonly SignupRule[];\r
  /** Checked when the email field loses focus, so a taken address is caught early. */\r
  readonly isEmailTaken: (email: string) => boolean;\r
  readonly onSubmit: (values: { name: string; email: string; password: string }) => void;\r
  readonly labels?: SignupFormLabels;\r
}\r
\r
const DEFAULT_LABELS: SignupFormLabels = {\r
  name: "이름",\r
  email: "이메일",\r
  password: "비밀번호",\r
  taken: "이미 가입된 이메일이에요",\r
  met: "충족",\r
  unmet: "미충족",\r
  submit: "가입하기",\r
  fix: "표시된 항목을 고쳐 주세요",\r
};\r
\r
const field =\r
  "mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 aria-invalid:border-rose-500";\r
\r
/**\r
 * Sign-up with three fields. A taken email is reported when the field loses focus, the\r
 * password rules are listed before typing and tick off as they are met, and submitting\r
 * with problems keeps the values and points at what to fix.\r
 */\r
export function SignupForm({\r
  rules,\r
  isEmailTaken,\r
  onSubmit,\r
  labels = DEFAULT_LABELS,\r
}: SignupFormProps) {\r
  const id = useId();\r
  const [name, setName] = useState("");\r
  const [email, setEmail] = useState("");\r
  const [password, setPassword] = useState("");\r
  const [taken, setTaken] = useState(false);\r
  const [tried, setTried] = useState(false);\r
  const rulesMet = rules.every((rule) => rule.test(password));\r
  const valid = name.trim() !== "" && /.+@.+\\..+/.test(email) && !taken && rulesMet;\r
\r
  function handleSubmit(event: FormEvent) {\r
    event.preventDefault();\r
    setTried(true);\r
    if (valid) onSubmit({ name: name.trim(), email: email.trim(), password });\r
  }\r
\r
  return (\r
    <form onSubmit={handleSubmit} className="grid gap-3" noValidate>\r
      <label className="text-sm font-medium text-slate-800">\r
        {labels.name}\r
        <input\r
          value={name}\r
          autoComplete="name"\r
          onChange={(event) => setName(event.target.value)}\r
          aria-invalid={tried && name.trim() === "" ? true : undefined}\r
          className={field}\r
        />\r
      </label>\r
      <label className="text-sm font-medium text-slate-800">\r
        {labels.email}\r
        <input\r
          type="email"\r
          autoComplete="email"\r
          value={email}\r
          onChange={(event) => {\r
            setEmail(event.target.value);\r
            setTaken(false);\r
          }}\r
          onBlur={() => setTaken(isEmailTaken(email.trim()))}\r
          aria-invalid={taken || (tried && !/.+@.+\\..+/.test(email)) ? true : undefined}\r
          aria-describedby={\`\${id}-email\`}\r
          className={field}\r
        />\r
      </label>\r
      <p id={\`\${id}-email\`} aria-live="polite" className="-mt-2 min-h-4 text-xs text-rose-600">\r
        {taken ? labels.taken : ""}\r
      </p>\r
      <label className="text-sm font-medium text-slate-800">\r
        {labels.password}\r
        <input\r
          type="password"\r
          autoComplete="new-password"\r
          value={password}\r
          onChange={(event) => setPassword(event.target.value)}\r
          aria-invalid={tried && !rulesMet ? true : undefined}\r
          aria-describedby={\`\${id}-rules\`}\r
          className={field}\r
        />\r
      </label>\r
      <ul id={\`\${id}-rules\`} className="grid gap-1 text-xs">\r
        {rules.map((rule) => {\r
          const met = rule.test(password);\r
          return (\r
            <li key={rule.label} className={met ? "text-emerald-700" : "text-slate-500"}>\r
              <span aria-hidden="true">{met ? "✓ " : "· "}</span>\r
              {rule.label}\r
              <span className="sr-only"> {met ? labels.met : labels.unmet}</span>\r
            </li>\r
          );\r
        })}\r
      </ul>\r
      <p role="alert" className="min-h-4 text-xs font-medium text-rose-600">\r
        {tried && !valid ? labels.fix : ""}\r
      </p>\r
      <button\r
        type="submit"\r
        className="rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
      >\r
        {labels.submit}\r
      </button>\r
    </form>\r
  );\r
}\r
`;export{e as default};