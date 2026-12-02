var e=`import { useEffect, useId, useRef, useState } from "react";\r
\r
export interface ModelOption {\r
  readonly id: string;\r
  readonly name: string;\r
  /** What it is good for, in plain words. */\r
  readonly hint: string;\r
}\r
\r
export interface ModelPickerProps {\r
  readonly label: string;\r
  readonly models: readonly ModelOption[];\r
  readonly value: string;\r
  readonly onChange: (id: string) => void;\r
}\r
\r
/**\r
 * Compact button that shows the current model and opens a menu of choices, each with a\r
 * one-line hint about when to use it. It is a menu of radio items: arrow keys move,\r
 * Enter picks, Escape closes and returns focus.\r
 */\r
export function ModelPicker({ label, models, value, onChange }: ModelPickerProps) {\r
  const id = useId();\r
  const [open, setOpen] = useState(false);\r
  const [active, setActive] = useState(0);\r
  const buttonRef = useRef<HTMLButtonElement>(null);\r
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);\r
  const current = models.find((model) => model.id === value);\r
\r
  useEffect(() => {\r
    if (open) itemsRef.current[active]?.focus();\r
  }, [open, active]);\r
\r
  function close() {\r
    setOpen(false);\r
    buttonRef.current?.focus();\r
  }\r
\r
  return (\r
    <div className="relative inline-block">\r
      <button\r
        ref={buttonRef}\r
        type="button"\r
        aria-haspopup="menu"\r
        aria-expanded={open}\r
        aria-controls={id}\r
        aria-label={\`\${label}: \${current?.name ?? ""}\`}\r
        onClick={() => {\r
          setActive(\r
            Math.max(\r
              0,\r
              models.findIndex((model) => model.id === value),\r
            ),\r
          );\r
          setOpen((state) => !state);\r
        }}\r
        className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-sm font-semibold text-slate-800 hover:bg-slate-100"\r
      >\r
        {current?.name}\r
        <span aria-hidden="true" className="text-xs text-slate-500">\r
          ▾\r
        </span>\r
      </button>\r
      {open ? (\r
        <div\r
          id={id}\r
          role="menu"\r
          aria-label={label}\r
          onKeyDown={(event) => {\r
            if (event.key === "Escape") close();\r
            if (event.key === "ArrowDown") setActive((index) => (index + 1) % models.length);\r
            if (event.key === "ArrowUp")\r
              setActive((index) => (index - 1 + models.length) % models.length);\r
          }}\r
          className="absolute top-full left-0 z-10 mt-1 grid w-60 gap-0.5 rounded-xl bg-white p-1 shadow-lg ring-1 ring-slate-200"\r
        >\r
          {models.map((model, index) => (\r
            <button\r
              key={model.id}\r
              ref={(element) => {\r
                itemsRef.current[index] = element;\r
              }}\r
              type="button"\r
              role="menuitemradio"\r
              aria-checked={model.id === value}\r
              tabIndex={index === active ? 0 : -1}\r
              onClick={() => {\r
                onChange(model.id);\r
                close();\r
              }}\r
              className="flex items-start gap-2 rounded-lg px-2 py-1.5 text-left hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none"\r
            >\r
              <span aria-hidden="true" className="w-3 text-sm text-blue-600">\r
                {model.id === value ? "✓" : ""}\r
              </span>\r
              <span>\r
                <span className="block text-sm font-semibold text-slate-900">{model.name}</span>\r
                <span className="block text-xs text-slate-500">{model.hint}</span>\r
              </span>\r
            </button>\r
          ))}\r
        </div>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};