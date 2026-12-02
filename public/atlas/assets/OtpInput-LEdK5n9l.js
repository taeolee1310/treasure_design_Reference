var e=`import { useRef, type ClipboardEvent, type KeyboardEvent } from "react";\r
\r
export interface OtpInputProps {\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
  /** Called once every box is filled. */\r
  readonly onComplete?: (value: string) => void;\r
  readonly length?: number;\r
  /** Group name, e.g. "인증번호". Each box is named "인증번호 1/6자리". */\r
  readonly label: string;\r
  readonly invalid?: boolean;\r
}\r
\r
/**\r
 * One-time code split into boxes. Typing moves to the next box, Backspace goes back,\r
 * pasting or SMS autofill (autocomplete="one-time-code") fills every box at once.\r
 * Only digits are accepted, and mobile keyboards open on the number pad.\r
 */\r
export function OtpInput({\r
  value,\r
  onChange,\r
  onComplete,\r
  length = 6,\r
  label,\r
  invalid = false,\r
}: OtpInputProps) {\r
  const refs = useRef<(HTMLInputElement | null)[]>([]);\r
  const digits = Array.from({ length }, (_, index) => value[index] ?? "");\r
\r
  function commit(next: string, focusIndex: number) {\r
    const clean = next.replace(/\\D/g, "").slice(0, length);\r
    onChange(clean);\r
    refs.current[Math.min(focusIndex, length - 1)]?.focus();\r
    if (clean.length === length) onComplete?.(clean);\r
  }\r
\r
  function handleInput(index: number, typed: string) {\r
    const digitsOnly = typed.replace(/\\D/g, "");\r
    if (!digitsOnly) return;\r
    // Autofill and fast typing can put several digits into one box.\r
    const next = (value.slice(0, index) + digitsOnly).slice(0, length);\r
    commit(next, index + digitsOnly.length);\r
  }\r
\r
  function handleKeyDown(index: number, event: KeyboardEvent<HTMLInputElement>) {\r
    if (event.key === "Backspace") {\r
      event.preventDefault();\r
      const target = digits[index] ? index : index - 1;\r
      if (target < 0) return;\r
      commit(value.slice(0, target) + value.slice(target + 1), target);\r
    } else if (event.key === "ArrowLeft") {\r
      refs.current[index - 1]?.focus();\r
    } else if (event.key === "ArrowRight") {\r
      refs.current[index + 1]?.focus();\r
    }\r
  }\r
\r
  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {\r
    event.preventDefault();\r
    const pasted = event.clipboardData.getData("text");\r
    commit(pasted, pasted.replace(/\\D/g, "").length);\r
  }\r
\r
  return (\r
    <div role="group" aria-label={label} className="flex gap-2">\r
      {digits.map((digit, index) => (\r
        <input\r
          key={index}\r
          ref={(element) => {\r
            refs.current[index] = element;\r
          }}\r
          value={digit}\r
          inputMode="numeric"\r
          autoComplete={index === 0 ? "one-time-code" : "off"}\r
          aria-label={\`\${label} \${index + 1}/\${length}자리\`}\r
          aria-invalid={invalid || undefined}\r
          onChange={(event) => handleInput(index, event.target.value)}\r
          onKeyDown={(event) => handleKeyDown(index, event)}\r
          onPaste={handlePaste}\r
          onFocus={(event) => event.target.select()}\r
          className="size-11 rounded-lg border border-slate-300 bg-white text-center text-lg font-semibold text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none aria-invalid:border-rose-500"\r
        />\r
      ))}\r
    </div>\r
  );\r
}\r
`;export{e as default};