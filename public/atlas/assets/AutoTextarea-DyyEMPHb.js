var e=`import { useId, useLayoutEffect, useRef } from "react";\r
\r
export interface AutoTextareaProps {\r
  readonly label: string;\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
  readonly maxLength: number;\r
  readonly placeholder?: string;\r
  /** Rows shown before any text. */\r
  readonly minRows?: number;\r
}\r
\r
/**\r
 * Textarea that grows with its content and shows how many characters are left.\r
 *\r
 * The counter is linked with aria-describedby. It is not a live region on every\r
 * keystroke; it switches to an alert style only near the limit.\r
 */\r
export function AutoTextarea({\r
  label,\r
  value,\r
  onChange,\r
  maxLength,\r
  placeholder,\r
  minRows = 2,\r
}: AutoTextareaProps) {\r
  const id = useId();\r
  const ref = useRef<HTMLTextAreaElement>(null);\r
  const nearLimit = value.length >= maxLength * 0.9;\r
\r
  useLayoutEffect(() => {\r
    const element = ref.current;\r
    if (!element) return;\r
    // Reset first so the box can also shrink when text is deleted.\r
    element.style.height = "auto";\r
    element.style.height = \`\${element.scrollHeight + 2}px\`;\r
  }, [value]);\r
\r
  return (\r
    <div>\r
      <label htmlFor={id} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </label>\r
      <textarea\r
        ref={ref}\r
        id={id}\r
        rows={minRows}\r
        value={value}\r
        maxLength={maxLength}\r
        placeholder={placeholder}\r
        aria-describedby={\`\${id}-count\`}\r
        onChange={(event) => onChange(event.target.value)}\r
        className="mt-1.5 block w-full resize-none overflow-hidden rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm leading-6 text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"\r
      />\r
      <p\r
        id={\`\${id}-count\`}\r
        className={\`mt-1 text-right text-xs tabular-nums \${nearLimit ? "text-rose-600" : "text-slate-500"}\`}\r
      >\r
        {value.length}/{maxLength}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};