var e=`import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";\r
\r
export interface MultiSelectProps {\r
  readonly label: string;\r
  readonly options: readonly string[];\r
  readonly selected: readonly string[];\r
  readonly onChange: (selected: readonly string[]) => void;\r
  readonly placeholder?: string;\r
  /** Name for each chip's remove button. */\r
  readonly removeLabel?: (option: string) => string;\r
  /** Button text once something is picked. */\r
  readonly summary?: (count: number) => string;\r
}\r
\r
/**\r
 * Button that opens a list with check marks for picking several items. Picked items\r
 * show as chips under the button, each with its own remove button.\r
 *\r
 * The list is a multi-select listbox: ↑/↓ move, Space or Enter toggles, Escape closes\r
 * and returns focus to the button.\r
 */\r
export function MultiSelect({\r
  label,\r
  options,\r
  selected,\r
  onChange,\r
  placeholder = "선택하세요",\r
  removeLabel = (option) => \`\${option} 빼기\`,\r
  summary = (count) => \`\${count}개 선택\`,\r
}: MultiSelectProps) {\r
  const id = useId();\r
  const buttonRef = useRef<HTMLButtonElement>(null);\r
  const listRef = useRef<HTMLUListElement>(null);\r
  const rootRef = useRef<HTMLDivElement>(null);\r
  const [open, setOpen] = useState(false);\r
  const [active, setActive] = useState(0);\r
\r
  useEffect(() => {\r
    if (!open) return;\r
    listRef.current?.focus();\r
    function handlePointerDown(event: PointerEvent) {\r
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);\r
    }\r
    document.addEventListener("pointerdown", handlePointerDown);\r
    return () => document.removeEventListener("pointerdown", handlePointerDown);\r
  }, [open]);\r
\r
  function toggle(option: string) {\r
    onChange(\r
      selected.includes(option)\r
        ? selected.filter((item) => item !== option)\r
        : [...selected, option],\r
    );\r
  }\r
\r
  function close() {\r
    setOpen(false);\r
    buttonRef.current?.focus();\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLUListElement>) {\r
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {\r
      event.preventDefault();\r
      const delta = event.key === "ArrowDown" ? 1 : -1;\r
      setActive((current) => (current + delta + options.length) % options.length);\r
    } else if (event.key === " " || event.key === "Enter") {\r
      event.preventDefault();\r
      toggle(options[active]!);\r
    } else if (event.key === "Escape" || event.key === "Tab") {\r
      event.preventDefault();\r
      close();\r
    }\r
  }\r
\r
  return (\r
    <div ref={rootRef} className="relative">\r
      <span id={\`\${id}-label\`} className="text-sm font-medium text-slate-800">\r
        {label}\r
      </span>\r
      <button\r
        ref={buttonRef}\r
        type="button"\r
        aria-haspopup="listbox"\r
        aria-expanded={open}\r
        aria-labelledby={\`\${id}-label \${id}-value\`}\r
        onClick={() => setOpen((current) => !current)}\r
        className="mt-1.5 flex w-full items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-left text-sm text-slate-900 hover:bg-slate-50"\r
      >\r
        <span id={\`\${id}-value\`} className={selected.length === 0 ? "text-slate-400" : ""}>\r
          {selected.length === 0 ? placeholder : summary(selected.length)}\r
        </span>\r
        <span aria-hidden="true" className="text-slate-500">\r
          ▾\r
        </span>\r
      </button>\r
      <ul\r
        ref={listRef}\r
        role="listbox"\r
        aria-multiselectable="true"\r
        aria-labelledby={\`\${id}-label\`}\r
        aria-activedescendant={open ? \`\${id}-option-\${active}\` : undefined}\r
        tabIndex={-1}\r
        hidden={!open}\r
        onKeyDown={handleKeyDown}\r
        className="absolute inset-x-0 top-full z-10 mt-1 rounded-lg border border-slate-200 bg-white py-1 shadow-lg focus:outline-none"\r
      >\r
        {options.map((option, index) => {\r
          const isSelected = selected.includes(option);\r
          return (\r
            <li\r
              key={option}\r
              id={\`\${id}-option-\${index}\`}\r
              role="option"\r
              aria-selected={isSelected}\r
              onClick={() => toggle(option)}\r
              onMouseMove={() => setActive(index)}\r
              className={\`flex cursor-pointer items-center gap-2 px-3 py-1.5 text-sm text-slate-800 \${index === active ? "bg-slate-100" : ""}\`}\r
            >\r
              <span\r
                aria-hidden="true"\r
                className={\`grid size-4 place-items-center rounded border text-[10px] \${isSelected ? "border-blue-600 bg-blue-600 text-white" : "border-slate-300"}\`}\r
              >\r
                {isSelected ? "✓" : ""}\r
              </span>\r
              {option}\r
            </li>\r
          );\r
        })}\r
      </ul>\r
      {selected.length > 0 ? (\r
        <ul className="mt-2 flex flex-wrap gap-1.5" aria-label={\`\${label} 선택 항목\`}>\r
          {selected.map((option) => (\r
            <li\r
              key={option}\r
              className="inline-flex items-center gap-1 rounded-full bg-slate-100 py-0.5 pr-1 pl-2.5 text-sm text-slate-800"\r
            >\r
              {option}\r
              <button\r
                type="button"\r
                aria-label={removeLabel(option)}\r
                onClick={() => toggle(option)}\r
                className="grid size-5 place-items-center rounded-full text-slate-500 hover:bg-slate-200"\r
              >\r
                <span aria-hidden="true">×</span>\r
              </button>\r
            </li>\r
          ))}\r
        </ul>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};