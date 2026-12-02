var e=`import { useId, useState, type KeyboardEvent } from "react";\r
\r
export interface SlashCommand {\r
  readonly id: string;\r
  readonly label: string;\r
  /** One short line under the name. */\r
  readonly hint: string;\r
  /** Other words that find it, e.g. ["table", "그리드"]. */\r
  readonly keywords?: readonly string[];\r
}\r
\r
export interface SlashCommandMenuLabels {\r
  readonly input: string;\r
  readonly placeholder: string;\r
  readonly menu: string;\r
  readonly empty: string;\r
  readonly count: (count: number) => string;\r
}\r
\r
export interface SlashCommandMenuProps {\r
  readonly commands: readonly SlashCommand[];\r
  readonly labels: SlashCommandMenuLabels;\r
  /** Runs the chosen command; the typed "/query" is removed. */\r
  readonly onCommand: (id: string) => void;\r
  /** Enter on plain text. */\r
  readonly onText?: (text: string) => void;\r
}\r
\r
export function matchCommands(commands: readonly SlashCommand[], query: string) {\r
  const needle = query.trim().toLowerCase();\r
  if (!needle) return commands;\r
  return commands.filter((command) =>\r
    [command.label, ...(command.keywords ?? [])].some((word) =>\r
      word.toLowerCase().includes(needle),\r
    ),\r
  );\r
}\r
\r
/**\r
 * Line input that opens a command list when it starts with "/". Typing after the slash narrows\r
 * the list, ↑/↓ moves the highlight and Enter runs it in place of the typed text. Escape, or\r
 * Enter with nothing found, closes the list and leaves what was typed as ordinary text.\r
 */\r
export function SlashCommandMenu({ commands, labels, onCommand, onText }: SlashCommandMenuProps) {\r
  const id = useId();\r
  const [value, setValue] = useState("");\r
  const [dismissed, setDismissed] = useState(false);\r
  const [active, setActive] = useState(0);\r
  const open = value.startsWith("/") && !dismissed;\r
  const matches = open ? matchCommands(commands, value.slice(1)) : [];\r
  const current = matches[Math.min(active, matches.length - 1)];\r
\r
  function run(command: SlashCommand) {\r
    onCommand(command.id);\r
    setValue("");\r
    setActive(0);\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {\r
    // Enter while an IME is composing (typing 표) confirms the syllable, not the command.\r
    if (event.nativeEvent.isComposing) return;\r
    if (open && (event.key === "ArrowDown" || event.key === "ArrowUp") && matches.length) {\r
      event.preventDefault();\r
      const delta = event.key === "ArrowDown" ? 1 : -1;\r
      setActive((index) => (index + delta + matches.length) % matches.length);\r
    } else if (open && event.key === "Escape") {\r
      event.preventDefault();\r
      setDismissed(true);\r
    } else if (event.key === "Enter") {\r
      event.preventDefault();\r
      if (open && current) run(current);\r
      else if (open) setDismissed(true);\r
      else if (value.trim()) {\r
        onText?.(value.trim());\r
        setValue("");\r
        setDismissed(false);\r
      }\r
    }\r
  }\r
\r
  return (\r
    <div className="relative text-sm">\r
      <input\r
        role="combobox"\r
        aria-label={labels.input}\r
        aria-expanded={open}\r
        aria-controls={\`\${id}-menu\`}\r
        aria-autocomplete="list"\r
        aria-activedescendant={open && current ? \`\${id}-\${current.id}\` : undefined}\r
        value={value}\r
        placeholder={labels.placeholder}\r
        onChange={(event) => {\r
          setValue(event.target.value);\r
          setActive(0);\r
          if (!event.target.value.startsWith("/")) setDismissed(false);\r
        }}\r
        onKeyDown={handleKeyDown}\r
        onBlur={() => setDismissed(true)}\r
        onFocus={() => setDismissed(false)}\r
        className="w-full rounded-md px-2 py-1.5 text-slate-900 placeholder:text-slate-400 hover:bg-slate-50 focus:bg-slate-50 focus:outline-none"\r
      />\r
      <div\r
        className={\`absolute top-full left-0 z-10 mt-1 w-52 rounded-lg border border-slate-200 bg-white p-1 shadow-lg \${open ? "" : "hidden"}\`}\r
      >\r
        <ul id={\`\${id}-menu\`} role="listbox" aria-label={labels.menu}>\r
          {matches.map((command) => (\r
            <li\r
              key={command.id}\r
              id={\`\${id}-\${command.id}\`}\r
              role="option"\r
              aria-selected={command === current}\r
              onMouseDown={(event) => event.preventDefault()}\r
              onClick={() => run(command)}\r
              className="flex cursor-pointer items-baseline justify-between gap-2 rounded-md px-2 py-1 aria-selected:bg-slate-100"\r
            >\r
              <span className="font-medium text-slate-900">{command.label}</span>\r
              <span className="truncate text-xs text-slate-500">{command.hint}</span>\r
            </li>\r
          ))}\r
        </ul>\r
        {matches.length === 0 ? (\r
          <p className="px-2 py-1 text-xs text-slate-500">{labels.empty}</p>\r
        ) : null}\r
      </div>\r
      <p aria-live="polite" className="sr-only">\r
        {open ? (matches.length ? labels.count(matches.length) : labels.empty) : ""}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};