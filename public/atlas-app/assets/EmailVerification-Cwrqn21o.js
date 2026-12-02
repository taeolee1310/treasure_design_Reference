var e=`import { useEffect, useId, useState } from "react";\r
\r
export interface EmailVerificationLabels {\r
  readonly title: string;\r
  readonly sent: (email: string) => string;\r
  readonly spam: string;\r
  readonly resend: string;\r
  readonly wait: (seconds: number) => string;\r
  readonly resent: string;\r
  readonly change: string;\r
}\r
\r
export interface EmailVerificationProps {\r
  readonly email: string;\r
  readonly onResend: () => void;\r
  readonly onChangeEmail: () => void;\r
  /** Seconds before another email can be sent. */\r
  readonly cooldown?: number;\r
  readonly labels?: EmailVerificationLabels;\r
}\r
\r
const DEFAULT_LABELS: EmailVerificationLabels = {\r
  title: "메일함을 확인해 주세요",\r
  sent: (email) => \`\${email} 주소로 인증 메일을 보냈어요.\`,\r
  spam: "몇 분이 지나도 없으면 스팸함도 확인해 주세요.",\r
  resend: "메일 다시 보내기",\r
  wait: (seconds) => \`\${seconds}초 뒤에 다시 보낼 수 있어요\`,\r
  resent: "메일을 다시 보냈어요",\r
  change: "이메일 주소 바꾸기",\r
};\r
\r
/**\r
 * Waiting screen after sign-up: says where the mail went, what to check if it does not\r
 * arrive, and lets people resend after a short cooldown or fix a mistyped address.\r
 */\r
export function EmailVerification({\r
  email,\r
  onResend,\r
  onChangeEmail,\r
  cooldown = 30,\r
  labels = DEFAULT_LABELS,\r
}: EmailVerificationProps) {\r
  const id = useId();\r
  const [left, setLeft] = useState(0);\r
  const [resent, setResent] = useState(false);\r
  const waiting = left > 0;\r
\r
  useEffect(() => {\r
    if (!waiting) return;\r
    const timer = window.setInterval(() => setLeft((value) => Math.max(value - 1, 0)), 1000);\r
    return () => window.clearInterval(timer);\r
  }, [waiting]);\r
\r
  return (\r
    <section aria-labelledby={id} className="grid gap-3 text-sm text-slate-700">\r
      <h2 id={id} className="text-lg font-bold text-slate-900">\r
        {labels.title}\r
      </h2>\r
      <p>{labels.sent(email)}</p>\r
      <p className="text-xs text-slate-500">{labels.spam}</p>\r
      <button\r
        type="button"\r
        disabled={waiting}\r
        onClick={() => {\r
          onResend();\r
          setResent(true);\r
          setLeft(cooldown);\r
        }}\r
        className="rounded-lg border border-slate-300 py-2 font-medium text-slate-900 disabled:text-slate-400"\r
      >\r
        {waiting ? labels.wait(left) : labels.resend}\r
      </button>\r
      <p role="status" className="min-h-4 text-xs text-emerald-700">\r
        {resent ? labels.resent : ""}\r
      </p>\r
      <button\r
        type="button"\r
        onClick={onChangeEmail}\r
        className="justify-self-center text-xs text-slate-600 underline"\r
      >\r
        {labels.change}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};