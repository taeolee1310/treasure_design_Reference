var e=`import { useId, type InputHTMLAttributes } from "react";\r
\r
export interface TextFieldProps extends Omit<\r
  InputHTMLAttributes<HTMLInputElement>,\r
  "id" | "className"\r
> {\r
  readonly label: string;\r
  /** Format or rule shown under the field before anything goes wrong. */\r
  readonly hint?: string;\r
  /** Replaces the hint while the value is invalid. */\r
  readonly error?: string;\r
  /** Visible text for required fields; the input also gets \`required\`. */\r
  readonly requiredLabel?: string;\r
}\r
\r
/**\r
 * Labelled text input with a hint and an error message.\r
 *\r
 * The label is always visible (a placeholder is not a label). Hint and error are\r
 * linked with aria-describedby, and the error also sets aria-invalid.\r
 */\r
export function TextField({\r
  label,\r
  hint,\r
  error,\r
  required,\r
  requiredLabel = "필수",\r
  ...inputProps\r
}: TextFieldProps) {\r
  const id = useId();\r
  const messageId = \`\${id}-message\`;\r
  const message = error ?? hint;\r
\r
  return (\r
    <div>\r
      <label\r
        htmlFor={id}\r
        className="flex items-baseline gap-1.5 text-sm font-medium text-slate-800"\r
      >\r
        {label}\r
        {required ? (\r
          <span className="text-xs font-normal text-slate-500">({requiredLabel})</span>\r
        ) : null}\r
      </label>\r
      <input\r
        id={id}\r
        required={required}\r
        aria-invalid={error ? true : undefined}\r
        aria-describedby={message ? messageId : undefined}\r
        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none aria-invalid:border-rose-500 aria-invalid:focus:ring-rose-500/20"\r
        {...inputProps}\r
      />\r
      {message ? (\r
        <p\r
          id={messageId}\r
          className={\`mt-1.5 text-xs \${error ? "text-rose-600" : "text-slate-500"}\`}\r
        >\r
          {message}\r
        </p>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};