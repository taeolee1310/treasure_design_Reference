var e=`import type { ReactNode } from "react";\r
\r
export interface SignInProvider {\r
  readonly id: string;\r
  /** Full button text, e.g. "Google로 계속하기". */\r
  readonly label: string;\r
  readonly mark: ReactNode;\r
  readonly className: string;\r
}\r
\r
export interface SocialSignInProps {\r
  readonly providers: readonly SignInProvider[];\r
  /** Provider whose sign-in is in progress. */\r
  readonly pending?: string | null;\r
  readonly onSelect: (id: string) => void;\r
  readonly pendingLabel?: string;\r
  readonly notice?: ReactNode;\r
}\r
\r
/**\r
 * Stack of "continue with" buttons, one per account provider, each with the provider's\r
 * name in words. The chosen one shows that it is connecting and the rest wait, so a\r
 * second tap cannot start another sign-in.\r
 */\r
export function SocialSignIn({\r
  providers,\r
  pending = null,\r
  onSelect,\r
  pendingLabel = "연결하는 중",\r
  notice,\r
}: SocialSignInProps) {\r
  return (\r
    <div className="grid gap-2">\r
      {providers.map((provider) => (\r
        <button\r
          key={provider.id}\r
          type="button"\r
          disabled={pending !== null}\r
          aria-busy={pending === provider.id}\r
          onClick={() => onSelect(provider.id)}\r
          className={\`relative flex h-11 items-center justify-center rounded-lg text-sm font-semibold disabled:cursor-not-allowed \${pending !== null && pending !== provider.id ? "opacity-50" : ""} \${provider.className}\`}\r
        >\r
          <span aria-hidden="true" className="absolute left-4">\r
            {provider.mark}\r
          </span>\r
          {pending === provider.id ? pendingLabel : provider.label}\r
        </button>\r
      ))}\r
      {notice ? <p className="mt-1 text-center text-xs text-slate-500">{notice}</p> : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};