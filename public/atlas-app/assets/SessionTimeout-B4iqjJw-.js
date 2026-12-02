var e=`import { useEffect, useId, useRef } from "react";\r
\r
export interface SessionTimeoutProps {\r
  /** Seconds left before signing out; 0 means it already happened. */\r
  readonly remaining: number;\r
  readonly onExtend: () => void;\r
  readonly onSignOut: () => void;\r
  readonly onSignIn: () => void;\r
  readonly labels?: {\r
    readonly title: string;\r
    readonly body: (time: string) => string;\r
    readonly extend: string;\r
    readonly signOut: string;\r
    readonly expiredTitle: string;\r
    readonly expiredBody: string;\r
    readonly signIn: string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  title: "곧 자동으로 로그아웃돼요",\r
  body: (time: string) => \`\${time} 뒤 로그아웃돼요. 계속 쓰려면 아래 버튼을 눌러 주세요\`,\r
  extend: "계속 이용하기",\r
  signOut: "지금 로그아웃",\r
  expiredTitle: "오래 쉬어 로그아웃했어요",\r
  expiredBody: "쓰던 내용은 저장해 두었어요. 다시 로그인하면 이어서 쓸 수 있어요",\r
  signIn: "다시 로그인",\r
};\r
\r
function format(seconds: number) {\r
  const minutes = Math.floor(seconds / 60);\r
  return \`\${minutes}:\${String(seconds % 60).padStart(2, "0")}\`;\r
}\r
\r
/**\r
 * Warns before a session ends for inactivity, with the time left and one button to stay.\r
 * After it ends, says what was kept and how to get back.\r
 */\r
export function SessionTimeout({\r
  remaining,\r
  onExtend,\r
  onSignOut,\r
  onSignIn,\r
  labels = DEFAULT_LABELS,\r
}: SessionTimeoutProps) {\r
  const id = useId();\r
  const expired = remaining <= 0;\r
  const primary = useRef<HTMLButtonElement>(null);\r
  const shown = useRef(false);\r
\r
  // Move focus when the state flips (warning -> signed out); mount it where the\r
  // warning should take focus, e.g. only once the idle timer fires.\r
  useEffect(() => {\r
    if (shown.current) primary.current?.focus();\r
    shown.current = true;\r
  }, [expired]);\r
\r
  return (\r
    <div\r
      role="alertdialog"\r
      aria-labelledby={\`\${id}-title\`}\r
      aria-describedby={\`\${id}-body\`}\r
      className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm shadow-lg"\r
    >\r
      <h3 id={\`\${id}-title\`} className="font-semibold text-slate-900">\r
        {expired ? labels.expiredTitle : labels.title}\r
      </h3>\r
      <p id={\`\${id}-body\`} className="text-slate-600">\r
        {expired ? labels.expiredBody : labels.body(format(remaining))}\r
      </p>\r
      {expired ? (\r
        <button\r
          ref={primary}\r
          type="button"\r
          onClick={onSignIn}\r
          className="rounded-lg bg-slate-900 px-3 py-2 font-medium text-white"\r
        >\r
          {labels.signIn}\r
        </button>\r
      ) : (\r
        <div className="grid grid-cols-2 gap-2">\r
          <button\r
            type="button"\r
            onClick={onSignOut}\r
            className="rounded-lg border border-slate-300 px-3 py-2 font-medium text-slate-700"\r
          >\r
            {labels.signOut}\r
          </button>\r
          <button\r
            ref={primary}\r
            type="button"\r
            onClick={onExtend}\r
            className="rounded-lg bg-slate-900 px-3 py-2 font-medium text-white"\r
          >\r
            {labels.extend}\r
          </button>\r
        </div>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};