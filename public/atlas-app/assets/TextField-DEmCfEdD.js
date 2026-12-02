var e=`import { useId, type ComponentPropsWithoutRef } from "react";\r
\r
export interface TextFieldProps extends Omit<ComponentPropsWithoutRef<"input">, "id"> {\r
  readonly label: string;\r
  /** Persistent hint shown under the label. */\r
  readonly description?: string;\r
  /** Validation message. When set, the field is marked invalid and the message is announced. */\r
  readonly error?: string;\r
}\r
\r
/**\r
 * Text input with a visible label, an optional hint and an inline error message.\r
 * The hint and the error are linked with \`aria-describedby\`.\r
 */\r
export function TextField({ label, description, error, className, ...inputProps }: TextFieldProps) {\r
  const inputId = useId();\r
  const descriptionId = useId();\r
  const errorId = useId();\r
  const describedBy = [description ? descriptionId : null, error ? errorId : null]\r
    .filter(Boolean)\r
    .join(" ");\r
\r
  return (\r
    <div className={className}>\r
      <label htmlFor={inputId} className="block text-sm font-medium text-slate-800">\r
        {label}\r
      </label>\r
      {description ? (\r
        <p id={descriptionId} className="mt-1 text-xs text-slate-500">\r
          {description}\r
        </p>\r
      ) : null}\r
      <input\r
        {...inputProps}\r
        id={inputId}\r
        aria-invalid={error ? true : undefined}\r
        aria-describedby={describedBy || undefined}\r
        className="mt-2 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 shadow-xs placeholder:text-slate-400 focus:border-slate-900 focus:ring-2 focus:ring-slate-200 focus:outline-none aria-invalid:border-rose-500 aria-invalid:focus:ring-rose-100"\r
      />\r
      <p\r
        id={errorId}\r
        aria-live="polite"\r
        className="mt-1.5 min-h-5 text-xs font-medium text-rose-600"\r
      >\r
        {error ? (\r
          <>\r
            <span aria-hidden="true">! </span>\r
            {error}\r
          </>\r
        ) : null}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};