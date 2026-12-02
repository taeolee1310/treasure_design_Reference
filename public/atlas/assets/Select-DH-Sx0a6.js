var e=`import { useId } from "react";\r
\r
export interface SelectOption {\r
  readonly value: string;\r
  readonly label: string;\r
}\r
\r
export interface SelectProps {\r
  readonly label: string;\r
  readonly options: readonly SelectOption[];\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
  /** Shown while nothing is chosen; it cannot be chosen again. */\r
  readonly placeholder?: string;\r
  readonly hint?: string;\r
}\r
\r
/**\r
 * Dropdown for picking one item from a known list. It styles the native <select>, so\r
 * the list opens as the platform picker (a wheel on iOS, a sheet on Android) and keyboard,\r
 * type-ahead and screen reader support come for free.\r
 */\r
export function Select({ label, options, value, onChange, placeholder, hint }: SelectProps) {\r
  const id = useId();\r
  return (\r
    <div>\r
      <label htmlFor={id} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </label>\r
      <div className="relative mt-1.5">\r
        <select\r
          id={id}\r
          value={value}\r
          onChange={(event) => onChange(event.target.value)}\r
          aria-describedby={hint ? \`\${id}-hint\` : undefined}\r
          className="block w-full appearance-none rounded-lg border border-slate-300 bg-white py-2 pr-9 pl-3 text-sm text-slate-900 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none invalid:text-slate-400"\r
          required={placeholder !== undefined}\r
        >\r
          {placeholder !== undefined ? (\r
            <option value="" disabled>\r
              {placeholder}\r
            </option>\r
          ) : null}\r
          {options.map((option) => (\r
            <option key={option.value} value={option.value}>\r
              {option.label}\r
            </option>\r
          ))}\r
        </select>\r
        <svg\r
          viewBox="0 0 20 20"\r
          fill="currentColor"\r
          aria-hidden="true"\r
          className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-slate-500"\r
        >\r
          <path d="M5.2 7.2a.75.75 0 0 1 1.06 0L10 10.94l3.74-3.74a.75.75 0 1 1 1.06 1.06l-4.27 4.27a.75.75 0 0 1-1.06 0L5.2 8.26a.75.75 0 0 1 0-1.06Z" />\r
        </svg>\r
      </div>\r
      {hint ? (\r
        <p id={\`\${id}-hint\`} className="mt-1.5 text-xs text-slate-500">\r
          {hint}\r
        </p>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};