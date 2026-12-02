var e=`import { useId } from "react";\r
\r
export interface QuickDateOption {\r
  readonly label: string;\r
  readonly date: Date;\r
}\r
\r
export interface QuickDateChipsProps {\r
  readonly label: string;\r
  readonly options: readonly QuickDateOption[];\r
  readonly value: Date | null;\r
  readonly onChange: (date: Date) => void;\r
  /** Label of the native date input for any other day. */\r
  readonly customLabel?: string;\r
}\r
\r
const sameDay = (a: Date, b: Date) =>\r
  a.getFullYear() === b.getFullYear() &&\r
  a.getMonth() === b.getMonth() &&\r
  a.getDate() === b.getDate();\r
const toInput = (date: Date) =>\r
  \`\${date.getFullYear()}-\${String(date.getMonth() + 1).padStart(2, "0")}-\${String(date.getDate()).padStart(2, "0")}\`;\r
\r
/**\r
 * The few dates people pick most (오늘, 내일, 이번 주말) as one-tap chips, with the\r
 * browser's date input for any other day. Build the options from today's date; each chip\r
 * is a pressed/unpressed button.\r
 */\r
export function QuickDateChips({\r
  label,\r
  options,\r
  value,\r
  onChange,\r
  customLabel = "직접 고르기",\r
}: QuickDateChipsProps) {\r
  const id = useId();\r
  return (\r
    <div role="group" aria-labelledby={\`\${id}-label\`}>\r
      <span id={\`\${id}-label\`} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </span>\r
      <div className="mt-2 flex flex-wrap gap-2">\r
        {options.map((option) => {\r
          const pressed = value ? sameDay(value, option.date) : false;\r
          return (\r
            <button\r
              key={option.label}\r
              type="button"\r
              aria-pressed={pressed}\r
              onClick={() => onChange(option.date)}\r
              className="rounded-full border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-50 aria-pressed:border-slate-900 aria-pressed:bg-slate-900 aria-pressed:text-white"\r
            >\r
              {option.label}\r
            </button>\r
          );\r
        })}\r
      </div>\r
      <label className="mt-3 flex items-center gap-2 text-sm text-slate-600">\r
        {customLabel}\r
        <input\r
          type="date"\r
          value={value ? toInput(value) : ""}\r
          onChange={(event) => {\r
            const [year, month, day] = event.target.value.split("-").map(Number);\r
            if (year && month && day) onChange(new Date(year, month - 1, day));\r
          }}\r
          className="rounded-lg border border-slate-300 px-2 py-1 text-sm"\r
        />\r
      </label>\r
    </div>\r
  );\r
}\r
`;export{e as default};