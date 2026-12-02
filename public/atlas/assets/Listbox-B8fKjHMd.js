var e=`import { useId, type KeyboardEvent } from "react";\r
\r
export interface ListboxOption {\r
  readonly value: string;\r
  readonly label: string;\r
  readonly description?: string;\r
}\r
\r
export interface ListboxProps {\r
  readonly label: string;\r
  readonly options: readonly ListboxOption[];\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
}\r
\r
/**\r
 * Always-open list for choosing one item (WAI-ARIA listbox, single select).\r
 * The list is one Tab stop; ↑/↓, Home/End and typing the first letter move the\r
 * selection, which follows focus. Useful when the options need room for a description.\r
 */\r
export function Listbox({ label, options, value, onChange }: ListboxProps) {\r
  const id = useId();\r
  const index = Math.max(\r
    0,\r
    options.findIndex((option) => option.value === value),\r
  );\r
\r
  function select(next: number) {\r
    const wrapped = (next + options.length) % options.length;\r
    onChange(options[wrapped]!.value);\r
    document.getElementById(\`\${id}-option-\${wrapped}\`)?.scrollIntoView?.({ block: "nearest" });\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {\r
    const keys: Record<string, number> = {\r
      ArrowDown: index + 1,\r
      ArrowUp: index - 1,\r
      Home: 0,\r
      End: options.length - 1,\r
    };\r
    if (event.key in keys) {\r
      event.preventDefault();\r
      select(keys[event.key]!);\r
      return;\r
    }\r
    if (event.key.length === 1) {\r
      const start = (index + 1) % options.length;\r
      const ordered = [...options.slice(start), ...options.slice(0, start)];\r
      const match = ordered.find((option) => option.label.startsWith(event.key));\r
      if (match) onChange(match.value);\r
    }\r
  }\r
\r
  return (\r
    <div>\r
      <span id={\`\${id}-label\`} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </span>\r
      <ul\r
        role="listbox"\r
        tabIndex={0}\r
        aria-labelledby={\`\${id}-label\`}\r
        aria-activedescendant={\`\${id}-option-\${index}\`}\r
        onKeyDown={handleKeyDown}\r
        className="mt-1.5 max-h-56 overflow-y-auto rounded-xl border border-slate-200 bg-white p-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600/30"\r
      >\r
        {options.map((option, optionIndex) => (\r
          <li\r
            key={option.value}\r
            id={\`\${id}-option-\${optionIndex}\`}\r
            role="option"\r
            aria-selected={option.value === value}\r
            onClick={() => onChange(option.value)}\r
            className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-800 aria-selected:bg-blue-50 aria-selected:text-blue-900"\r
          >\r
            <span>\r
              <span className="block font-medium">{option.label}</span>\r
              {option.description ? (\r
                <span className="block text-xs text-slate-500">{option.description}</span>\r
              ) : null}\r
            </span>\r
            {option.value === value ? <span aria-hidden="true">✓</span> : null}\r
          </li>\r
        ))}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};