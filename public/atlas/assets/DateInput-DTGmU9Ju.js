var e=`import { useId, useState } from "react";\r
\r
/** Inserts dots as digits are typed: 20261124 → 2026.11.24. */\r
export function formatDateDigits(digits: string) {\r
  const clean = digits.replace(/\\D/g, "").slice(0, 8);\r
  return [clean.slice(0, 4), clean.slice(4, 6), clean.slice(6, 8)].filter(Boolean).join(".");\r
}\r
\r
/** Returns the date for "YYYY.MM.DD", or null when the day does not exist. */\r
export function parseDate(text: string) {\r
  const match = /^(\\d{4})\\.(\\d{2})\\.(\\d{2})$/.exec(text);\r
  if (!match) return null;\r
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];\r
  const date = new Date(year, month - 1, day);\r
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day\r
    ? date\r
    : null;\r
}\r
\r
export interface DateInputProps {\r
  readonly label: string;\r
  readonly value: string;\r
  readonly onChange: (value: string, date: Date | null) => void;\r
  readonly hint?: string;\r
  readonly incompleteText?: string;\r
  readonly invalidText?: string;\r
}\r
\r
/**\r
 * Typed date in a fixed format (YYYY.MM.DD). Faster than a calendar for dates far\r
 * away, like a birthday. Dots are added automatically and the date is checked when\r
 * the field loses focus, so impossible days (2026.02.30) are caught early.\r
 */\r
export function DateInput({\r
  label,\r
  value,\r
  onChange,\r
  hint = "YYYY.MM.DD",\r
  incompleteText = "8자리 숫자로 입력해 주세요",\r
  invalidText = "없는 날짜예요",\r
}: DateInputProps) {\r
  const id = useId();\r
  const [error, setError] = useState<string>();\r
\r
  function check(text: string) {\r
    if (!text) return undefined;\r
    if (text.length < 10) return incompleteText;\r
    return parseDate(text) ? undefined : invalidText;\r
  }\r
\r
  return (\r
    <div>\r
      <label htmlFor={id} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </label>\r
      <input\r
        id={id}\r
        inputMode="numeric"\r
        autoComplete="bday"\r
        placeholder={hint}\r
        value={value}\r
        maxLength={10}\r
        aria-invalid={error ? true : undefined}\r
        aria-describedby={\`\${id}-message\`}\r
        onChange={(event) => {\r
          const next = formatDateDigits(event.target.value);\r
          onChange(next, parseDate(next));\r
          if (error) setError(check(next));\r
        }}\r
        onBlur={() => setError(check(value))}\r
        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none aria-invalid:border-rose-500"\r
      />\r
      <p\r
        id={\`\${id}-message\`}\r
        className={\`mt-1.5 text-xs \${error ? "text-rose-600" : "text-slate-500"}\`}\r
      >\r
        {error ?? hint}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};