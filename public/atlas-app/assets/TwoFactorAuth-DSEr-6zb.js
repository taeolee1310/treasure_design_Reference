var e=`import { useId, useState, type FormEvent } from "react";\r
\r
export interface TwoFactorAuthLabels {\r
  readonly title: string;\r
  readonly codeHint: string;\r
  readonly backupHint: string;\r
  readonly code: string;\r
  readonly backup: string;\r
  readonly remember: string;\r
  readonly submit: string;\r
  readonly wrong: (left: number) => string;\r
  readonly locked: string;\r
  readonly useBackup: string;\r
  readonly useCode: string;\r
}\r
\r
export interface TwoFactorAuthProps {\r
  /** Returns true when the code is right. */\r
  readonly onVerify: (code: string, kind: "code" | "backup", remember: boolean) => boolean;\r
  readonly attempts?: number;\r
  readonly placeholders?: { readonly code: string; readonly backup: string };\r
  readonly labels?: TwoFactorAuthLabels;\r
}\r
\r
const DEFAULT_LABELS: TwoFactorAuthLabels = {\r
  title: "2단계 인증",\r
  codeHint: "휴대폰으로 받은 6자리 코드를 입력해 주세요.",\r
  backupHint: "저장해 둔 8자리 백업 코드를 입력해 주세요.",\r
  code: "인증 코드",\r
  backup: "백업 코드",\r
  remember: "이 기기에서 30일 동안 묻지 않기",\r
  submit: "확인",\r
  wrong: (left) => \`코드가 맞지 않아요. \${left}번 더 시도할 수 있어요\`,\r
  locked: "시도 횟수를 모두 썼어요. 잠시 뒤 다시 시도해 주세요",\r
  useBackup: "휴대폰을 쓸 수 없나요? 백업 코드로 인증",\r
  useCode: "휴대폰 코드로 인증",\r
};\r
\r
/**\r
 * Second step after the password: a one-time code with autofill from SMS, a limited\r
 * number of tries that are counted out loud, and a backup code for a lost phone.\r
 */\r
export function TwoFactorAuth({\r
  onVerify,\r
  attempts = 5,\r
  placeholders,\r
  labels = DEFAULT_LABELS,\r
}: TwoFactorAuthProps) {\r
  const id = useId();\r
  const [kind, setKind] = useState<"code" | "backup">("code");\r
  const [value, setValue] = useState("");\r
  const [remember, setRemember] = useState(false);\r
  const [left, setLeft] = useState(attempts);\r
  const [error, setError] = useState("");\r
  const length = kind === "code" ? 6 : 8;\r
\r
  function handleSubmit(event: FormEvent) {\r
    event.preventDefault();\r
    if (left === 0 || onVerify(value, kind, remember)) return;\r
    const next = left - 1;\r
    setLeft(next);\r
    setError(next === 0 ? labels.locked : labels.wrong(next));\r
  }\r
\r
  return (\r
    <form onSubmit={handleSubmit} className="grid gap-3 text-sm text-slate-700">\r
      <h2 className="text-lg font-bold text-slate-900">{labels.title}</h2>\r
      <p>{kind === "code" ? labels.codeHint : labels.backupHint}</p>\r
      <label className="font-medium text-slate-800">\r
        {kind === "code" ? labels.code : labels.backup}\r
        <input\r
          inputMode={kind === "code" ? "numeric" : "text"}\r
          autoComplete={kind === "code" ? "one-time-code" : "off"}\r
          maxLength={length}\r
          placeholder={kind === "code" ? placeholders?.code : placeholders?.backup}\r
          value={value}\r
          onChange={(event) =>\r
            setValue(kind === "code" ? event.target.value.replace(/\\D/g, "") : event.target.value)\r
          }\r
          aria-invalid={error ? true : undefined}\r
          aria-describedby={id}\r
          className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 tracking-[0.3em] text-slate-900 aria-invalid:border-rose-500"\r
        />\r
      </label>\r
      <label className="flex items-center gap-2">\r
        <input\r
          type="checkbox"\r
          checked={remember}\r
          onChange={(event) => setRemember(event.target.checked)}\r
        />\r
        {labels.remember}\r
      </label>\r
      <p id={id} role="alert" className="min-h-4 text-xs font-medium text-rose-600">\r
        {error}\r
      </p>\r
      <button\r
        type="submit"\r
        disabled={value.length < length || left === 0}\r
        className="rounded-lg bg-slate-900 py-2 font-semibold text-white disabled:opacity-40"\r
      >\r
        {labels.submit}\r
      </button>\r
      <button\r
        type="button"\r
        onClick={() => {\r
          setKind((current) => (current === "code" ? "backup" : "code"));\r
          setValue("");\r
          setError("");\r
        }}\r
        className="justify-self-center text-xs text-slate-600 underline"\r
      >\r
        {kind === "code" ? labels.useBackup : labels.useCode}\r
      </button>\r
    </form>\r
  );\r
}\r
`;export{e as default};