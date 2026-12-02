var e=`import { useId } from "react";\r
\r
export interface SwitchProps {\r
  readonly checked: boolean;\r
  readonly onCheckedChange: (checked: boolean) => void;\r
  readonly label: string;\r
  readonly description?: string;\r
  readonly disabled?: boolean;\r
}\r
\r
/**\r
 * On/off control that applies immediately, like a light switch.\r
 * Uses \`role="switch"\` on a native button so Space and Enter both toggle it.\r
 */\r
export function Switch({\r
  checked,\r
  onCheckedChange,\r
  label,\r
  description,\r
  disabled = false,\r
}: SwitchProps) {\r
  const buttonId = useId();\r
  const descriptionId = useId();\r
\r
  return (\r
    <div className="flex items-center justify-between gap-4">\r
      <div>\r
        <label htmlFor={buttonId} className="text-sm font-medium text-slate-900">\r
          {label}\r
        </label>\r
        {description ? (\r
          <p id={descriptionId} className="mt-0.5 text-xs text-slate-500">\r
            {description}\r
          </p>\r
        ) : null}\r
      </div>\r
      <button\r
        id={buttonId}\r
        type="button"\r
        role="switch"\r
        aria-checked={checked}\r
        aria-describedby={description ? descriptionId : undefined}\r
        disabled={disabled}\r
        onClick={() => onCheckedChange(!checked)}\r
        className="group relative inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-slate-300 transition-colors aria-checked:bg-slate-900 disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:transition-none"\r
      >\r
        <span\r
          aria-hidden="true"\r
          className="size-5 translate-x-0.5 rounded-full bg-white shadow-sm transition-transform group-aria-checked:translate-x-5.5 motion-reduce:transition-none"\r
        />\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};