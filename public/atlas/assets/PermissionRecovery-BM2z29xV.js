var e=`import type { ReactNode } from "react";\r
\r
export interface PermissionRecoveryProps {\r
  readonly title: string;\r
  readonly body: string;\r
  /** "retry" when the app may ask again; "settings" once the system will not ask. */\r
  readonly mode: "retry" | "settings";\r
  readonly retryLabel?: string;\r
  readonly settingsLabel?: string;\r
  readonly onRetry: () => void;\r
  readonly onOpenSettings: () => void;\r
  /** The way to go on without the permission. */\r
  readonly fallback: ReactNode;\r
}\r
\r
/**\r
 * What to show after a permission was refused: what does not work now, one way to turn\r
 * it on (ask again if the system still allows it, otherwise open settings), and a way to\r
 * carry on without it.\r
 */\r
export function PermissionRecovery({\r
  title,\r
  body,\r
  mode,\r
  retryLabel = "다시 허용하기",\r
  settingsLabel = "설정 열기",\r
  onRetry,\r
  onOpenSettings,\r
  fallback,\r
}: PermissionRecoveryProps) {\r
  return (\r
    <section role="status" className="rounded-2xl border border-amber-200 bg-amber-50 p-4">\r
      <h2 className="text-sm font-semibold text-slate-900">{title}</h2>\r
      <p className="mt-1 text-xs text-slate-700">{body}</p>\r
      <div className="mt-3 flex flex-wrap items-center gap-2">\r
        <button\r
          type="button"\r
          onClick={mode === "retry" ? onRetry : onOpenSettings}\r
          className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white"\r
        >\r
          {mode === "retry" ? retryLabel : settingsLabel}\r
        </button>\r
        {fallback}\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};