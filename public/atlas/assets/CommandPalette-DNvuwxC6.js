var e=`import { useEffect, useId, useRef, useState } from "react";\r
\r
export interface Command {\r
  readonly id: string;\r
  readonly label: string;\r
  /** Heading the command is listed under, e.g. "문서". */\r
  readonly group: string;\r
  /** Extra words that should find this command, e.g. ["멤버", "invite"]. */\r
  readonly keywords?: readonly string[];\r
  /** Shortcut hint shown on the right, e.g. "⌘N". Display only. */\r
  readonly shortcut?: string;\r
}\r
\r
export interface CommandPaletteProps {\r
  readonly open: boolean;\r
  readonly onOpenChange: (open: boolean) => void;\r
  readonly commands: readonly Command[];\r
  readonly onRun: (id: string) => void;\r
  readonly label?: string;\r
  readonly placeholder?: string;\r
  readonly emptyText?: (query: string) => string;\r
}\r
\r
/**\r
 * Opens the palette with ⌘K (Ctrl+K elsewhere). Register it once, near the app root;\r
 * the handler should toggle the palette's \`open\` state.\r
 */\r
export function useCommandShortcut(onTrigger: () => void) {\r
  useEffect(() => {\r
    function handleKeyDown(event: KeyboardEvent) {\r
      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === "k") {\r
        event.preventDefault();\r
        onTrigger();\r
      }\r
    }\r
    document.addEventListener("keydown", handleKeyDown);\r
    return () => document.removeEventListener("keydown", handleKeyDown);\r
  }, [onTrigger]);\r
}\r
\r
/**\r
 * Searchable command list in a modal dialog. Type to filter by label or keyword,\r
 * ↑/↓ to move, Enter to run, Escape or a backdrop click to close.\r
 *\r
 * The input is a combobox that controls a grouped listbox; the highlighted command is\r
 * exposed with aria-activedescendant so focus never leaves the input.\r
 */\r
export function CommandPalette({\r
  open,\r
  onOpenChange,\r
  commands,\r
  onRun,\r
  label = "명령 팔레트",\r
  placeholder = "명령 검색",\r
  emptyText = (query) => \`'\${query}'에 맞는 명령이 없어요\`,\r
}: CommandPaletteProps) {\r
  const dialogRef = useRef<HTMLDialogElement>(null);\r
\r
  useEffect(() => {\r
    const dialog = dialogRef.current;\r
    if (!dialog) return;\r
    if (open && !dialog.open) {\r
      dialog.showModal();\r
      dialog.querySelector("input")?.focus();\r
    }\r
    if (!open && dialog.open) dialog.close();\r
  }, [open]);\r
\r
  return (\r
    <dialog\r
      ref={dialogRef}\r
      aria-label={label}\r
      onCancel={(event) => {\r
        event.preventDefault();\r
        onOpenChange(false);\r
      }}\r
      onClose={() => {\r
        if (open) onOpenChange(false);\r
      }}\r
      onClick={(event) => {\r
        if (event.target === event.currentTarget) onOpenChange(false);\r
      }}\r
      className="mx-auto mt-24 w-[min(32rem,calc(100%-2rem))] rounded-2xl border border-slate-200 bg-white p-0 text-slate-900 shadow-2xl backdrop:bg-slate-950/40"\r
    >\r
      {/* Mounted only while open, so every opening starts with an empty query. */}\r
      {open ? (\r
        <PaletteBody\r
          commands={commands}\r
          placeholder={placeholder}\r
          emptyText={emptyText}\r
          onRun={(id) => {\r
            onOpenChange(false);\r
            onRun(id);\r
          }}\r
        />\r
      ) : null}\r
    </dialog>\r
  );\r
}\r
\r
function matches(command: Command, query: string): boolean {\r
  const needle = query.trim().toLowerCase();\r
  if (needle === "") return true;\r
  return [command.label, ...(command.keywords ?? [])].some((text) =>\r
    text.toLowerCase().includes(needle),\r
  );\r
}\r
\r
function PaletteBody({\r
  commands,\r
  placeholder,\r
  emptyText,\r
  onRun,\r
}: {\r
  readonly commands: readonly Command[];\r
  readonly placeholder: string;\r
  readonly emptyText: (query: string) => string;\r
  readonly onRun: (id: string) => void;\r
}) {\r
  const [query, setQuery] = useState("");\r
  const [activeIndex, setActiveIndex] = useState(0);\r
  const baseId = useId();\r
  const results = commands.filter((command) => matches(command, query));\r
  const active = Math.min(activeIndex, results.length - 1);\r
  const activeCommand = results[active];\r
  const groups = [...new Set(results.map((command) => command.group))];\r
  const optionId = (command: Command) => \`\${baseId}-option-\${command.id}\`;\r
\r
  useEffect(() => {\r
    if (!activeCommand) return;\r
    document\r
      .getElementById(\`\${baseId}-option-\${activeCommand.id}\`)\r
      ?.scrollIntoView?.({ block: "nearest" });\r
  }, [activeCommand, baseId]);\r
\r
  return (\r
    <div>\r
      <input\r
        type="text"\r
        role="combobox"\r
        aria-label={placeholder}\r
        aria-expanded={results.length > 0}\r
        aria-controls={\`\${baseId}-listbox\`}\r
        aria-activedescendant={activeCommand ? optionId(activeCommand) : undefined}\r
        aria-autocomplete="list"\r
        value={query}\r
        onChange={(event) => {\r
          setQuery(event.target.value);\r
          setActiveIndex(0);\r
        }}\r
        onKeyDown={(event) => {\r
          // Ignore keys that confirm Korean (or other IME) composition.\r
          if (event.nativeEvent.isComposing) return;\r
          if (event.key === "ArrowDown") {\r
            event.preventDefault();\r
            setActiveIndex(Math.min(active + 1, results.length - 1));\r
          } else if (event.key === "ArrowUp") {\r
            event.preventDefault();\r
            setActiveIndex(Math.max(active - 1, 0));\r
          } else if (event.key === "Enter" && activeCommand) {\r
            event.preventDefault();\r
            onRun(activeCommand.id);\r
          }\r
        }}\r
        placeholder={placeholder}\r
        autoComplete="off"\r
        spellCheck={false}\r
        className="h-14 w-full border-b border-slate-200 bg-transparent px-4 text-base outline-none placeholder:text-slate-400"\r
      />\r
      {results.length > 0 ? (\r
        <div\r
          id={\`\${baseId}-listbox\`}\r
          role="listbox"\r
          aria-label="명령"\r
          className="max-h-80 overflow-y-auto p-2"\r
        >\r
          {groups.map((group) => (\r
            <div key={group} role="group" aria-labelledby={\`\${baseId}-group-\${group}\`}>\r
              <div\r
                id={\`\${baseId}-group-\${group}\`}\r
                role="presentation"\r
                className="px-3 pt-2 pb-1 text-xs font-medium text-slate-500"\r
              >\r
                {group}\r
              </div>\r
              {results\r
                .filter((command) => command.group === group)\r
                .map((command) => {\r
                  const index = results.indexOf(command);\r
                  return (\r
                    <div\r
                      key={command.id}\r
                      id={optionId(command)}\r
                      role="option"\r
                      aria-selected={index === active}\r
                      onPointerMove={() => setActiveIndex(index)}\r
                      onClick={() => onRun(command.id)}\r
                      className="flex cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-sm text-slate-700 aria-selected:bg-slate-100 aria-selected:text-slate-900"\r
                    >\r
                      {command.label}\r
                      {command.shortcut ? (\r
                        <kbd className="font-sans text-xs text-slate-400">{command.shortcut}</kbd>\r
                      ) : null}\r
                    </div>\r
                  );\r
                })}\r
            </div>\r
          ))}\r
        </div>\r
      ) : (\r
        <p className="px-4 py-8 text-center text-sm text-slate-500">{emptyText(query)}</p>\r
      )}\r
    </div>\r
  );\r
}\r
`;export{e as default};