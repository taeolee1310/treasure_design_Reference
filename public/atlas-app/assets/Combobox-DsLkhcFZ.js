var e=`import { useId, useState, type KeyboardEvent } from "react";\r
\r
export interface ComboboxProps {\r
  readonly label: string;\r
  readonly options: readonly string[];\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
  readonly placeholder?: string;\r
  readonly emptyText?: string;\r
}\r
\r
/**\r
 * Text input with a filtered list of suggestions (WAI-ARIA combobox with a listbox).\r
 *\r
 * Typing narrows the list; ↑/↓ move the highlighted option (aria-activedescendant, so\r
 * focus stays in the input); Enter picks it; Escape closes the list, then clears.\r
 */\r
export function Combobox({\r
  label,\r
  options,\r
  value,\r
  onChange,\r
  placeholder,\r
  emptyText = "일치하는 항목이 없어요",\r
}: ComboboxProps) {\r
  const id = useId();\r
  const listId = \`\${id}-list\`;\r
  const [query, setQuery] = useState(value);\r
  const [open, setOpen] = useState(false);\r
  const [active, setActive] = useState(0);\r
  const matches = options.filter((option) => option.includes(query.trim()));\r
\r
  function pick(option: string) {\r
    onChange(option);\r
    setQuery(option);\r
    setOpen(false);\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {\r
    if (event.nativeEvent.isComposing) return;\r
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {\r
      event.preventDefault();\r
      if (!open) {\r
        setOpen(true);\r
        return;\r
      }\r
      const delta = event.key === "ArrowDown" ? 1 : -1;\r
      setActive((current) => (current + delta + matches.length) % Math.max(matches.length, 1));\r
    } else if (event.key === "Enter" && open) {\r
      const option = matches[active];\r
      if (!option) return;\r
      event.preventDefault();\r
      pick(option);\r
    } else if (event.key === "Escape") {\r
      if (open) setOpen(false);\r
      else setQuery("");\r
    }\r
  }\r
\r
  return (\r
    <div className="relative">\r
      <label htmlFor={id} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </label>\r
      <input\r
        id={id}\r
        role="combobox"\r
        aria-expanded={open}\r
        aria-controls={listId}\r
        aria-autocomplete="list"\r
        aria-activedescendant={open && matches[active] ? \`\${id}-option-\${active}\` : undefined}\r
        autoComplete="off"\r
        value={query}\r
        placeholder={placeholder}\r
        onChange={(event) => {\r
          setQuery(event.target.value);\r
          setActive(0);\r
          setOpen(true);\r
        }}\r
        onFocus={() => setOpen(true)}\r
        onBlur={() => setOpen(false)}\r
        onKeyDown={handleKeyDown}\r
        className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:ring-2 focus:ring-blue-600/20 focus:outline-none"\r
      />\r
      <ul\r
        id={listId}\r
        role="listbox"\r
        aria-label={label}\r
        hidden={!open}\r
        className="absolute inset-x-0 top-full z-10 mt-1 max-h-48 overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-lg"\r
      >\r
        {matches.map((option, index) => (\r
          <li\r
            key={option}\r
            id={\`\${id}-option-\${index}\`}\r
            role="option"\r
            aria-selected={index === active}\r
            // Keep focus in the input while clicking an option.\r
            onMouseDown={(event) => event.preventDefault()}\r
            onClick={() => pick(option)}\r
            onMouseMove={() => setActive(index)}\r
            className="cursor-pointer px-3 py-1.5 text-sm text-slate-800 aria-selected:bg-blue-50 aria-selected:text-blue-800"\r
          >\r
            {option}\r
          </li>\r
        ))}\r
        {matches.length === 0 ? (\r
          <li className="px-3 py-1.5 text-sm text-slate-500">{emptyText}</li>\r
        ) : null}\r
      </ul>\r
    </div>\r
  );\r
}\r
`;export{e as default};