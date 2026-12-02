var e=`import { useId, useRef, useState, type KeyboardEvent } from "react";\r
\r
export interface MentionPerson {\r
  readonly id: string;\r
  readonly name: string;\r
}\r
\r
export interface MentionInputProps {\r
  readonly label: string;\r
  readonly people: readonly MentionPerson[];\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
  readonly placeholder?: string;\r
  readonly emptyLabel?: string;\r
}\r
\r
/**\r
 * Text field that suggests people after "@". The list is a combobox listbox: arrow\r
 * keys move, Enter or Tab inserts "@이름 ", Escape closes, and the field keeps focus\r
 * the whole time.\r
 */\r
export function MentionInput({\r
  label,\r
  people,\r
  value,\r
  onChange,\r
  placeholder,\r
  emptyLabel = "찾는 사람이 없어요",\r
}: MentionInputProps) {\r
  const id = useId();\r
  const ref = useRef<HTMLTextAreaElement>(null);\r
  const [active, setActive] = useState(0);\r
  const [dismissed, setDismissed] = useState(false);\r
  const [caret, setCaret] = useState(value.length);\r
  const match = /(?:^|\\s)@([^\\s@]*)$/.exec(value.slice(0, caret));\r
  const query = match?.[1] ?? null;\r
  const options = query === null ? [] : people.filter((person) => person.name.includes(query));\r
  const open = query !== null && !dismissed;\r
\r
  function pick(person: MentionPerson) {\r
    if (query === null) return;\r
    const start = caret - query.length - 1;\r
    const next = \`\${value.slice(0, start)}@\${person.name} \${value.slice(caret)}\`;\r
    const position = start + person.name.length + 2;\r
    onChange(next);\r
    setCaret(position);\r
    setActive(0);\r
    requestAnimationFrame(() => ref.current?.setSelectionRange(position, position));\r
  }\r
\r
  function handleKey(event: KeyboardEvent<HTMLTextAreaElement>) {\r
    if (!open || options.length === 0) {\r
      if (open && event.key === "Escape") setDismissed(true);\r
      return;\r
    }\r
    if (event.key === "ArrowDown") {\r
      event.preventDefault();\r
      setActive((index) => (index + 1) % options.length);\r
    } else if (event.key === "ArrowUp") {\r
      event.preventDefault();\r
      setActive((index) => (index - 1 + options.length) % options.length);\r
    } else if (event.key === "Enter" || event.key === "Tab") {\r
      event.preventDefault();\r
      const person = options[active];\r
      if (person) pick(person);\r
    } else if (event.key === "Escape") {\r
      setDismissed(true);\r
    }\r
  }\r
\r
  return (\r
    <div className="relative grid gap-1">\r
      <label htmlFor={id} className="text-sm font-medium text-slate-900">\r
        {label}\r
      </label>\r
      <textarea\r
        ref={ref}\r
        id={id}\r
        rows={3}\r
        value={value}\r
        placeholder={placeholder}\r
        role="combobox"\r
        aria-expanded={open}\r
        aria-controls={\`\${id}-list\`}\r
        aria-autocomplete="list"\r
        aria-activedescendant={open && options[active] ? \`\${id}-\${options[active].id}\` : undefined}\r
        onChange={(event) => {\r
          onChange(event.target.value);\r
          setCaret(event.target.selectionStart ?? event.target.value.length);\r
          setActive(0);\r
          setDismissed(false);\r
        }}\r
        onSelect={(event) => setCaret(event.currentTarget.selectionStart ?? value.length)}\r
        onKeyDown={handleKey}\r
        className="resize-none rounded-lg border border-slate-300 px-3 py-2 text-sm"\r
      />\r
      {open ? (\r
        <ul\r
          id={\`\${id}-list\`}\r
          role="listbox"\r
          aria-label={label}\r
          className="absolute top-full left-0 z-10 mt-1 w-48 rounded-lg bg-white p-1 shadow-lg ring-1 ring-slate-200"\r
        >\r
          {options.length === 0 ? (\r
            <li className="px-2 py-1.5 text-xs text-slate-500">{emptyLabel}</li>\r
          ) : null}\r
          {options.map((person, index) => (\r
            <li\r
              key={person.id}\r
              id={\`\${id}-\${person.id}\`}\r
              role="option"\r
              aria-selected={index === active}\r
              onMouseDown={(event) => {\r
                event.preventDefault();\r
                pick(person);\r
              }}\r
              className="flex cursor-pointer items-center gap-2 rounded px-2 py-1.5 text-sm aria-selected:bg-blue-50 aria-selected:text-blue-800"\r
            >\r
              <span\r
                aria-hidden="true"\r
                className="grid size-6 place-items-center rounded-full bg-slate-200 text-xs"\r
              >\r
                {person.name[0]}\r
              </span>\r
              {person.name}\r
            </li>\r
          ))}\r
        </ul>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};