var e=`import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";\r
\r
export interface SortOption {\r
  readonly value: string;\r
  readonly label: string;\r
}\r
\r
export interface SearchSortProps {\r
  readonly options: readonly SortOption[];\r
  readonly value: string;\r
  readonly onChange: (value: string) => void;\r
  /** Read before the current order, e.g. "정렬". */\r
  readonly label?: string;\r
}\r
\r
/**\r
 * Button that shows the current order and opens a menu of orders (menuitemradio).\r
 * Opening focuses the current order; ↑/↓ move, Enter picks, Escape closes and returns\r
 * focus to the button.\r
 */\r
export function SearchSort({ options, value, onChange, label = "정렬" }: SearchSortProps) {\r
  const id = useId();\r
  const [open, setOpen] = useState(false);\r
  const buttonRef = useRef<HTMLButtonElement>(null);\r
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
  const current = options.find((option) => option.value === value) ?? options[0];\r
\r
  useEffect(() => {\r
    if (!open) return;\r
    const index = Math.max(\r
      options.findIndex((option) => option.value === value),\r
      0,\r
    );\r
    itemRefs.current[index]?.focus();\r
  }, [open, options, value]);\r
\r
  function close() {\r
    setOpen(false);\r
    buttonRef.current?.focus();\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {\r
    const items = itemRefs.current.filter(Boolean);\r
    const index = items.indexOf(document.activeElement as HTMLButtonElement);\r
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {\r
      event.preventDefault();\r
      const delta = event.key === "ArrowDown" ? 1 : -1;\r
      items[(index + delta + items.length) % items.length]?.focus();\r
    } else if (event.key === "Escape") {\r
      event.preventDefault();\r
      close();\r
    } else if (event.key === "Tab") {\r
      setOpen(false);\r
    }\r
  }\r
\r
  return (\r
    <div className="relative inline-block">\r
      <button\r
        ref={buttonRef}\r
        type="button"\r
        aria-label={\`\${label}: \${current?.label ?? ""}\`}\r
        aria-haspopup="menu"\r
        aria-expanded={open}\r
        aria-controls={\`\${id}-menu\`}\r
        onClick={() => setOpen((value) => !value)}\r
        className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-slate-800"\r
      >\r
        {current?.label}\r
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 text-slate-500">\r
          <path d="m4 6 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" />\r
        </svg>\r
      </button>\r
      {open ? (\r
        <ul\r
          id={\`\${id}-menu\`}\r
          role="menu"\r
          aria-label={label}\r
          onKeyDown={handleKeyDown}\r
          className="absolute right-0 z-10 mt-1 w-36 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"\r
        >\r
          {options.map((option, index) => (\r
            <li key={option.value} role="none">\r
              <button\r
                ref={(node) => {\r
                  itemRefs.current[index] = node;\r
                }}\r
                type="button"\r
                role="menuitemradio"\r
                aria-checked={option.value === value}\r
                tabIndex={-1}\r
                onClick={() => {\r
                  onChange(option.value);\r
                  close();\r
                }}\r
                className="flex w-full items-center justify-between px-3 py-1.5 text-left text-sm text-slate-700 focus:bg-slate-100 focus:outline-none aria-checked:font-semibold aria-checked:text-slate-900"\r
              >\r
                {option.label}\r
                {option.value === value ? (\r
                  <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">\r
                    <path d="m3 8 3 3 7-7" fill="none" stroke="currentColor" strokeWidth="1.8" />\r
                  </svg>\r
                ) : null}\r
              </button>\r
            </li>\r
          ))}\r
        </ul>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};