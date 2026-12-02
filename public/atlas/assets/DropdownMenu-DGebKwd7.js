var e=`import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";\r
\r
export interface DropdownMenuItem {\r
  readonly id: string;\r
  readonly label: string;\r
  /** \`danger\` marks destructive actions such as delete. */\r
  readonly tone?: "default" | "danger";\r
  /** Draw a divider above this item to group related actions. */\r
  readonly separatorBefore?: boolean;\r
  readonly disabled?: boolean;\r
}\r
\r
const alignClasses = {\r
  start: "left-0",\r
  end: "right-0",\r
} as const;\r
\r
export interface DropdownMenuProps {\r
  /** Accessible name of the trigger, e.g. "기획서 더보기". */\r
  readonly label: string;\r
  /** Visible content of the trigger button (text or icon). */\r
  readonly trigger: ReactNode;\r
  readonly items: readonly DropdownMenuItem[];\r
  readonly onSelect: (id: string) => void;\r
  readonly align?: keyof typeof alignClasses;\r
}\r
\r
/**\r
 * Menu button (WAI-ARIA APG): a button that opens a list of actions.\r
 *\r
 * Keyboard: Enter, Space or ↓ opens on the first item, ↑ on the last; ↑/↓ move, Home/End\r
 * jump, typing a letter moves to the next item that starts with it; Escape closes and\r
 * returns focus to the button; Tab closes. Disabled items are announced but skipped.\r
 */\r
export function DropdownMenu({\r
  label,\r
  trigger,\r
  items,\r
  onSelect,\r
  align = "start",\r
}: DropdownMenuProps) {\r
  const [open, setOpen] = useState(false);\r
  const [activeIndex, setActiveIndex] = useState(-1);\r
  const rootRef = useRef<HTMLDivElement>(null);\r
  const triggerRef = useRef<HTMLButtonElement>(null);\r
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
  const triggerId = useId();\r
  const menuId = useId();\r
\r
  const enabledIndexes = items.flatMap((item, index) => (item.disabled ? [] : [index]));\r
\r
  useEffect(() => {\r
    if (open && activeIndex >= 0) itemRefs.current[activeIndex]?.focus();\r
  }, [open, activeIndex]);\r
\r
  useEffect(() => {\r
    if (!open) return;\r
    function handlePointerDown(event: PointerEvent) {\r
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {\r
        setOpen(false);\r
      }\r
    }\r
    document.addEventListener("pointerdown", handlePointerDown);\r
    return () => document.removeEventListener("pointerdown", handlePointerDown);\r
  }, [open]);\r
\r
  function openAt(index: number) {\r
    setOpen(true);\r
    setActiveIndex(index);\r
  }\r
\r
  function close({ restoreFocus }: { restoreFocus: boolean }) {\r
    setOpen(false);\r
    setActiveIndex(-1);\r
    if (restoreFocus) triggerRef.current?.focus();\r
  }\r
\r
  function select(item: DropdownMenuItem) {\r
    if (item.disabled) return;\r
    close({ restoreFocus: true });\r
    onSelect(item.id);\r
  }\r
\r
  function step(direction: 1 | -1) {\r
    const position = enabledIndexes.indexOf(activeIndex);\r
    const next = (position + direction + enabledIndexes.length) % enabledIndexes.length;\r
    setActiveIndex(enabledIndexes[next] ?? -1);\r
  }\r
\r
  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {\r
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {\r
      event.preventDefault();\r
      openAt(enabledIndexes[0] ?? -1);\r
    } else if (event.key === "ArrowUp") {\r
      event.preventDefault();\r
      openAt(enabledIndexes.at(-1) ?? -1);\r
    }\r
  }\r
\r
  function handleMenuKeyDown(event: KeyboardEvent<HTMLUListElement>) {\r
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {\r
      event.preventDefault();\r
      step(event.key === "ArrowDown" ? 1 : -1);\r
    } else if (event.key === "Home" || event.key === "End") {\r
      event.preventDefault();\r
      setActiveIndex((event.key === "Home" ? enabledIndexes[0] : enabledIndexes.at(-1)) ?? -1);\r
    } else if (event.key === "Escape") {\r
      event.preventDefault();\r
      event.stopPropagation();\r
      close({ restoreFocus: true });\r
    } else if (event.key === "Tab") {\r
      close({ restoreFocus: false });\r
    } else if (event.key.length === 1 && /\\S/.test(event.key)) {\r
      // Typeahead: jump to the next enabled item whose label starts with the typed character.\r
      const key = event.key.toLowerCase();\r
      const start = enabledIndexes.indexOf(activeIndex);\r
      const ordered = [...enabledIndexes.slice(start + 1), ...enabledIndexes.slice(0, start + 1)];\r
      const match = ordered.find((index) => items[index]?.label.toLowerCase().startsWith(key));\r
      if (match !== undefined) setActiveIndex(match);\r
    }\r
  }\r
\r
  return (\r
    <div ref={rootRef} className="relative inline-block">\r
      <button\r
        ref={triggerRef}\r
        id={triggerId}\r
        type="button"\r
        aria-label={label}\r
        aria-haspopup="menu"\r
        aria-expanded={open}\r
        aria-controls={open ? menuId : undefined}\r
        onClick={() => (open ? close({ restoreFocus: false }) : openAt(enabledIndexes[0] ?? -1))}\r
        onKeyDown={handleTriggerKeyDown}\r
        className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"\r
      >\r
        {trigger}\r
      </button>\r
      {open ? (\r
        <ul\r
          id={menuId}\r
          role="menu"\r
          aria-labelledby={triggerId}\r
          onKeyDown={handleMenuKeyDown}\r
          className={\`absolute top-full z-20 mt-1.5 min-w-44 rounded-xl border border-slate-200 bg-white p-1 shadow-lg \${alignClasses[align]}\`}\r
        >\r
          {items.map((item, index) => (\r
            <li key={item.id} role="none">\r
              {item.separatorBefore ? (\r
                <div role="separator" className="mx-2 my-1 h-px bg-slate-200" />\r
              ) : null}\r
              <button\r
                ref={(element) => {\r
                  itemRefs.current[index] = element;\r
                }}\r
                type="button"\r
                role="menuitem"\r
                tabIndex={-1}\r
                aria-disabled={item.disabled || undefined}\r
                onClick={() => select(item)}\r
                onPointerMove={() => {\r
                  if (!item.disabled) setActiveIndex(index);\r
                }}\r
                className={\`flex w-full items-center rounded-lg px-3 py-2 text-left text-sm outline-none focus:bg-slate-100 aria-disabled:cursor-not-allowed aria-disabled:opacity-40 \${\r
                  item.tone === "danger" ? "text-rose-600" : "text-slate-700"\r
                }\`}\r
              >\r
                {item.label}\r
              </button>\r
            </li>\r
          ))}\r
        </ul>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};