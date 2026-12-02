var e=`import { useId } from "react";\r
\r
export interface MagicLinkFormProps {\r
  readonly email: string;\r
  readonly onEmailChange: (value: string) => void;\r
  readonly sent: boolean;\r
  readonly error?: string;\r
  readonly onSubmit: () => void;\r
  readonly onChangeEmail: () => void;\r
}\r
\r
/**\r
 * Passwordless email magic-link form that validates the email, sends a time-limited sign-in\r
 * link, and switches to a clear check-your-inbox screen with an option to correct the address.\r
 */\r
export function MagicLinkForm({\r
  email,\r
  onEmailChange,\r
  sent,\r
  error,\r
  onSubmit,\r
  onChangeEmail,\r
}: MagicLinkFormProps) {\r
  const inputId = useId();\r
  const errorId = useId();\r
\r
  if (sent) {\r
    return (\r
      <section\r
        aria-label="매직 링크 발송 완료"\r
        className="w-full max-w-xs space-y-2.5 rounded-2xl border border-slate-200 bg-white p-4"\r
      >\r
        <h3 className="text-sm font-semibold text-slate-900">메일함을 확인해 주세요</h3>\r
        <p role="status" className="text-xs leading-relaxed text-slate-600">\r
          <strong className="font-medium text-slate-900">{email}</strong> 주소로 로그인 링크를\r
          보냈어요. 15분 안에 눌러 로그인하세요.\r
        </p>\r
        <button\r
          type="button"\r
          onClick={onChangeEmail}\r
          className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs text-slate-700 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          이메일 바꾸기\r
        </button>\r
      </section>\r
    );\r
  }\r
\r
  return (\r
    <form\r
      onSubmit={(event) => {\r
        event.preventDefault();\r
        onSubmit();\r
      }}\r
      noValidate\r
      className="w-full max-w-xs space-y-3 rounded-2xl border border-slate-200 bg-white p-4"\r
    >\r
      <div className="space-y-1">\r
        <label htmlFor={inputId} className="block text-xs font-medium text-slate-700">\r
          이메일\r
        </label>\r
        <input\r
          id={inputId}\r
          type="email"\r
          autoComplete="email"\r
          value={email}\r
          aria-invalid={Boolean(error)}\r
          aria-describedby={error ? errorId : undefined}\r
          onChange={(event) => onEmailChange(event.target.value)}\r
          placeholder="name@example.com"\r
          className="w-full rounded-lg border border-slate-300 px-3 py-1.5 text-sm text-slate-900 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        />\r
        {error ? (\r
          <p id={errorId} role="alert" className="text-xs text-rose-600">\r
            {error}\r
          </p>\r
        ) : null}\r
      </div>\r
      <button\r
        type="submit"\r
        className="w-full rounded-lg bg-slate-900 px-3 py-2 text-xs font-medium text-white hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
      >\r
        로그인 링크 받기\r
      </button>\r
    </form>\r
  );\r
}\r
`;export{e as default};