var e=`import { useId, useState, type ReactNode } from "react";\r
\r
export interface ReasonButtonProps {\r
  readonly children: ReactNode;\r
  readonly onClick: () => void;\r
  /** Why the button cannot be used yet. Leave undefined when it can be used. */\r
  readonly disabledReason?: string;\r
}\r
\r
/**\r
 * Button that explains why it cannot be pressed yet, instead of silently greying out.\r
 *\r
 * It uses aria-disabled, not disabled, so it stays focusable and screen readers read\r
 * the reason (linked with aria-describedby). Pressing it anyway highlights the reason.\r
 */\r
export function ReasonButton({ children, onClick, disabledReason }: ReasonButtonProps) {\r
  const reasonId = useId();\r
  const [nudged, setNudged] = useState(false);\r
  const disabled = disabledReason !== undefined;\r
\r
  return (\r
    <div>\r
      <button\r
        type="button"\r
        aria-disabled={disabled || undefined}\r
        aria-describedby={disabled ? reasonId : undefined}\r
        onClick={() => {\r
          if (disabled) setNudged(true);\r
          else onClick();\r
        }}\r
        className="h-10 w-full rounded-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none aria-disabled:cursor-not-allowed aria-disabled:bg-slate-200 aria-disabled:text-slate-500"\r
      >\r
        {children}\r
      </button>\r
      {disabled ? (\r
        <p\r
          id={reasonId}\r
          role={nudged ? "alert" : undefined}\r
          className={\`mt-1.5 text-xs \${nudged ? "font-medium text-rose-600" : "text-slate-500"}\`}\r
        >\r
          {disabledReason}\r
        </p>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};