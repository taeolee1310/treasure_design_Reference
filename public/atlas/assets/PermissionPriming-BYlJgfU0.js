var e=`import type { ReactNode } from "react";\r
\r
export interface PermissionPrimingProps {\r
  readonly icon: ReactNode;\r
  readonly title: string;\r
  /** Concrete reasons: what people get, and what you will not do. */\r
  readonly reasons: readonly string[];\r
  readonly allowLabel: string;\r
  readonly laterLabel?: string;\r
  readonly onAllow: () => void;\r
  readonly onLater: () => void;\r
}\r
\r
/**\r
 * Screen shown before the system permission prompt that says why the app needs it, at\r
 * the moment it is needed. 나중에 is a real choice that does not trigger the system\r
 * prompt, so a "no" here leaves the system prompt for a better time.\r
 */\r
export function PermissionPriming({\r
  icon,\r
  title,\r
  reasons,\r
  allowLabel,\r
  laterLabel = "나중에",\r
  onAllow,\r
  onLater,\r
}: PermissionPrimingProps) {\r
  return (\r
    <section aria-label={title} className="rounded-2xl bg-white p-5 text-center">\r
      <div\r
        aria-hidden="true"\r
        className="mx-auto mb-3 grid size-12 place-items-center rounded-2xl bg-blue-50 text-2xl text-blue-700"\r
      >\r
        {icon}\r
      </div>\r
      <h2 className="text-base font-bold text-slate-900">{title}</h2>\r
      <ul className="mt-3 grid gap-1.5 text-left text-sm text-slate-700">\r
        {reasons.map((reason) => (\r
          <li key={reason} className="flex gap-2">\r
            <span aria-hidden="true" className="text-blue-600">\r
              ✓\r
            </span>\r
            {reason}\r
          </li>\r
        ))}\r
      </ul>\r
      <div className="mt-4 grid gap-2">\r
        <button\r
          type="button"\r
          onClick={onAllow}\r
          className="rounded-lg bg-slate-900 py-2 text-sm font-semibold text-white"\r
        >\r
          {allowLabel}\r
        </button>\r
        <button\r
          type="button"\r
          onClick={onLater}\r
          className="rounded-lg py-2 text-sm text-slate-600 hover:bg-slate-100"\r
        >\r
          {laterLabel}\r
        </button>\r
      </div>\r
    </section>\r
  );\r
}\r
`;export{e as default};