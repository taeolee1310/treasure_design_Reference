var e=`import { useId, useState } from "react";\r
\r
export interface NumberStepperProps {\r
  readonly label: string;\r
  readonly value: number;\r
  readonly onChange: (value: number) => void;\r
  readonly min?: number;\r
  readonly max?: number;\r
  readonly step?: number;\r
  readonly decreaseLabel?: string;\r
  readonly increaseLabel?: string;\r
}\r
\r
/**\r
 * Quantity input with − and + buttons. The middle is a spinbutton: arrow keys step,\r
 * typing opens the number pad on phones, and the value is clamped when focus leaves.\r
 * The buttons are disabled at the limits.\r
 */\r
export function NumberStepper({\r
  label,\r
  value,\r
  onChange,\r
  min = 0,\r
  max = Number.MAX_SAFE_INTEGER,\r
  step = 1,\r
  decreaseLabel = "줄이기",\r
  increaseLabel = "늘리기",\r
}: NumberStepperProps) {\r
  const id = useId();\r
  const [draft, setDraft] = useState<string | null>(null);\r
  const clamp = (next: number) => Math.min(max, Math.max(min, next));\r
\r
  function commitDraft() {\r
    if (draft === null) return;\r
    const parsed = Number.parseInt(draft, 10);\r
    onChange(Number.isNaN(parsed) ? value : clamp(parsed));\r
    setDraft(null);\r
  }\r
\r
  const buttonClass =\r
    "grid size-9 place-items-center text-lg text-slate-700 hover:bg-slate-100 disabled:text-slate-300 disabled:hover:bg-transparent";\r
\r
  return (\r
    <div>\r
      <label htmlFor={id} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </label>\r
      <div className="mt-1.5 inline-flex items-center overflow-hidden rounded-lg border border-slate-300 bg-white">\r
        <button\r
          type="button"\r
          aria-label={\`\${label} \${decreaseLabel}\`}\r
          disabled={value <= min}\r
          onClick={() => onChange(clamp(value - step))}\r
          className={buttonClass}\r
        >\r
          <span aria-hidden="true">−</span>\r
        </button>\r
        <input\r
          id={id}\r
          role="spinbutton"\r
          inputMode="numeric"\r
          aria-valuenow={value}\r
          aria-valuemin={min}\r
          aria-valuemax={max === Number.MAX_SAFE_INTEGER ? undefined : max}\r
          value={draft ?? String(value)}\r
          onChange={(event) => setDraft(event.target.value.replace(/\\D/g, ""))}\r
          onBlur={commitDraft}\r
          onKeyDown={(event) => {\r
            if (event.key === "ArrowUp" || event.key === "ArrowDown") {\r
              event.preventDefault();\r
              onChange(clamp(value + (event.key === "ArrowUp" ? step : -step)));\r
            } else if (event.key === "Enter") {\r
              commitDraft();\r
            }\r
          }}\r
          className="h-9 w-12 border-x border-slate-200 text-center text-sm font-semibold text-slate-900 tabular-nums focus:outline-none"\r
        />\r
        <button\r
          type="button"\r
          aria-label={\`\${label} \${increaseLabel}\`}\r
          disabled={value >= max}\r
          onClick={() => onChange(clamp(value + step))}\r
          className={buttonClass}\r
        >\r
          <span aria-hidden="true">+</span>\r
        </button>\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};