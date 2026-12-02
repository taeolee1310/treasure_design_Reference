var e=`import { useId, useLayoutEffect, useRef, type InputHTMLAttributes } from "react";\r
\r
/** Formats digits into a mask where "0" is a digit slot, e.g. "000-0000-0000". */\r
export function formatWithMask(digits: string, mask: string) {\r
  let result = "";\r
  let index = 0;\r
  for (const slot of mask) {\r
    if (index >= digits.length) break;\r
    if (slot === "0") {\r
      result += digits[index];\r
      index += 1;\r
    } else {\r
      result += slot;\r
    }\r
  }\r
  return result;\r
}\r
\r
export interface MaskedInputProps extends Omit<\r
  InputHTMLAttributes<HTMLInputElement>,\r
  "id" | "value" | "onChange" | "className"\r
> {\r
  readonly label: string;\r
  readonly mask: string;\r
  /** Digits only, without the separators. */\r
  readonly value: string;\r
  readonly onChange: (digits: string) => void;\r
  readonly hint?: string;\r
}\r
\r
/**\r
 * Input that inserts separators (hyphens, spaces) as digits are typed. The value you\r
 * store is the raw digits; the caret stays after the digit that was just typed even\r
 * when a separator is inserted before it. Pasting a formatted number works too.\r
 */\r
export function MaskedInput({\r
  label,\r
  mask,\r
  value,\r
  onChange,\r
  hint,\r
  ...inputProps\r
}: MaskedInputProps) {\r
  const id = useId();\r
  const inputRef = useRef<HTMLInputElement>(null);\r
  const caretDigitsRef = useRef<number | null>(null);\r
  const maxDigits = [...mask].filter((slot) => slot === "0").length;\r
  const formatted = formatWithMask(value, mask);\r
\r
  useLayoutEffect(() => {\r
    const input = inputRef.current;\r
    const digitsBefore = caretDigitsRef.current;\r
    if (!input || digitsBefore === null || document.activeElement !== input) return;\r
    // Put the caret back after the same number of digits it had before formatting.\r
    let position = 0;\r
    let seen = 0;\r
    while (position < formatted.length && seen < digitsBefore) {\r
      if (/\\d/.test(formatted[position] ?? "")) seen += 1;\r
      position += 1;\r
    }\r
    input.setSelectionRange(position, position);\r
    caretDigitsRef.current = null;\r
  }, [formatted]);\r
\r
  return (\r
    <div>\r
      <label htmlFor={id} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </label>\r
      <input\r
        ref={inputRef}\r
        id={id}\r
        inputMode="numeric"\r
        value={formatted}\r
        maxLength={mask.length}\r
        aria-describedby={hint ? \`\${id}-hint\` : undefined}\r
        onChange={(event) => {\r
          const { value: raw, selectionStart } = event.target;\r
          caretDigitsRef.current = raw\r
            .slice(0, selectionStart ?? raw.length)\r
            .replace(/\\D/g, "").length;\r
          onChange(raw.replace(/\\D/g, "").slice(0, maxDigits));\r
        }}\r
        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 tabular-nums placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"\r
        {...inputProps}\r
      />\r
      {hint ? (\r
        <p id={\`\${id}-hint\`} className="mt-1.5 text-xs text-slate-500">\r
          {hint}\r
        </p>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};