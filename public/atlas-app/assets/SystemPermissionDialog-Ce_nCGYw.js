var e=`import { useId } from "react";\r
\r
export interface SystemPermissionDialogProps {\r
  /** What the device asks, e.g. "‘동네가게’에서 사진에 접근하려고 합니다". */\r
  readonly title: string;\r
  /** The app's purpose string, shown under the title by the system. */\r
  readonly message: string;\r
  readonly allowLabel: string;\r
  readonly denyLabel: string;\r
  readonly limitedLabel?: string;\r
  readonly onDecide: (decision: "allow" | "limited" | "deny") => void;\r
}\r
\r
/**\r
 * Stand-in for the device's own permission prompt, for prototypes and docs. On a real\r
 * device the system draws it and the app only supplies the message, which should say\r
 * exactly what the access is for. It is shown after the app's own explanation.\r
 */\r
export function SystemPermissionDialog({\r
  title,\r
  message,\r
  allowLabel,\r
  denyLabel,\r
  limitedLabel,\r
  onDecide,\r
}: SystemPermissionDialogProps) {\r
  const id = useId();\r
  const button = "border-t border-slate-300/70 py-2.5 text-sm text-blue-600 hover:bg-slate-200/60";\r
  return (\r
    <div\r
      role="alertdialog"\r
      aria-labelledby={id}\r
      aria-describedby={\`\${id}-message\`}\r
      className="w-64 overflow-hidden rounded-2xl bg-slate-100/95 text-center shadow-2xl backdrop-blur"\r
    >\r
      <div className="px-4 pt-4 pb-3">\r
        <h2 id={id} className="text-sm font-semibold text-slate-900">\r
          {title}\r
        </h2>\r
        <p id={\`\${id}-message\`} className="mt-1 text-xs text-slate-700">\r
          {message}\r
        </p>\r
      </div>\r
      <div className="grid">\r
        {limitedLabel ? (\r
          <button type="button" onClick={() => onDecide("limited")} className={button}>\r
            {limitedLabel}\r
          </button>\r
        ) : null}\r
        <button\r
          type="button"\r
          onClick={() => onDecide("allow")}\r
          className={\`\${button} font-semibold\`}\r
        >\r
          {allowLabel}\r
        </button>\r
        <button type="button" onClick={() => onDecide("deny")} className={button}>\r
          {denyLabel}\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};