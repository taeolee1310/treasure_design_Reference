var e=`import { useId, useState } from "react";\r
\r
export interface PasswordRule {\r
  readonly label: string;\r
  readonly test: (value: string) => boolean;\r
}\r
\r
export interface PasswordFieldProps {\r
  readonly label: string;\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
  readonly rules?: readonly PasswordRule[];\r
  readonly showLabel?: string;\r
  readonly autoComplete?: "new-password" | "current-password";\r
}\r
\r
/**\r
 * Password input with a show/hide toggle and a live checklist of the rules.\r
 *\r
 * The toggle is a pressed/unpressed button next to the field. Rules are listed before\r
 * typing starts (not only as an error afterwards) and each one says whether it is met\r
 * in text, not only by colour.\r
 */\r
export function PasswordField({\r
  label,\r
  value,\r
  onChange,\r
  rules = [],\r
  showLabel = "비밀번호 보기",\r
  autoComplete = "new-password",\r
}: PasswordFieldProps) {\r
  const id = useId();\r
  const [visible, setVisible] = useState(false);\r
\r
  return (\r
    <div>\r
      <label htmlFor={id} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </label>\r
      <div className="relative mt-1.5">\r
        <input\r
          id={id}\r
          type={visible ? "text" : "password"}\r
          value={value}\r
          onChange={(event) => onChange(event.target.value)}\r
          autoComplete={autoComplete}\r
          aria-describedby={rules.length > 0 ? \`\${id}-rules\` : undefined}\r
          className="block w-full rounded-lg border border-slate-300 bg-white py-2 pr-10 pl-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"\r
        />\r
        <button\r
          type="button"\r
          aria-label={showLabel}\r
          aria-pressed={visible}\r
          onClick={() => setVisible((current) => !current)}\r
          className="absolute inset-y-0 right-0 grid w-10 place-items-center text-slate-500 hover:text-slate-800 aria-pressed:text-blue-700"\r
        >\r
          <svg\r
            viewBox="0 0 20 20"\r
            fill="none"\r
            stroke="currentColor"\r
            strokeWidth="1.6"\r
            aria-hidden="true"\r
            className="size-4"\r
          >\r
            <path d="M1.5 10S4.5 4 10 4s8.5 6 8.5 6-3 6-8.5 6-8.5-6-8.5-6Z" />\r
            <circle cx="10" cy="10" r="2.5" />\r
            {visible ? null : <path d="M3 17 17 3" strokeLinecap="round" />}\r
          </svg>\r
        </button>\r
      </div>\r
      {rules.length > 0 ? (\r
        <ul id={\`\${id}-rules\`} className="mt-2 space-y-1 text-xs">\r
          {rules.map((rule) => {\r
            const met = rule.test(value);\r
            return (\r
              <li\r
                key={rule.label}\r
                className={\`flex items-center gap-1.5 \${met ? "text-emerald-700" : "text-slate-500"}\`}\r
              >\r
                <span aria-hidden="true">{met ? "✓" : "·"}</span>\r
                {rule.label}\r
                <span className="sr-only">{met ? "(충족)" : "(미충족)"}</span>\r
              </li>\r
            );\r
          })}\r
        </ul>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};