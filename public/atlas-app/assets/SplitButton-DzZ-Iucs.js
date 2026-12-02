var e=`import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";\r
\r
export interface SplitAction {\r
  readonly id: string;\r
  readonly label: string;\r
}\r
\r
export interface SplitButtonProps {\r
  readonly primary: SplitAction;\r
  readonly actions: readonly SplitAction[];\r
  readonly onAction: (id: string) => void;\r
  /** Name of the arrow button, e.g. "저장 옵션". */\r
  readonly menuLabel: string;\r
}\r
\r
/**\r
 * The common action as a button, with an arrow button next to it that opens the other\r
 * choices in a menu. Two separate buttons, each with its own name; the menu follows the\r
 * WAI-ARIA menu button pattern (↑/↓, Enter, Escape returns focus).\r
 */\r
export function SplitButton({ primary, actions, onAction, menuLabel }: SplitButtonProps) {\r
  const menuId = useId();\r
  const [open, setOpen] = useState(false);\r
  const [active, setActive] = useState(0);\r
  const toggleRef = useRef<HTMLButtonElement>(null);\r
  const itemsRef = useRef<(HTMLButtonElement | null)[]>([]);\r
  const rootRef = useRef<HTMLDivElement>(null);\r
\r
  useEffect(() => {\r
    if (open) itemsRef.current[active]?.focus();\r
  }, [open, active]);\r
\r
  useEffect(() => {\r
    if (!open) return;\r
    function handlePointerDown(event: PointerEvent) {\r
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) setOpen(false);\r
    }\r
    document.addEventListener("pointerdown", handlePointerDown);\r
    return () => document.removeEventListener("pointerdown", handlePointerDown);\r
  }, [open]);\r
\r
  function close() {\r
    setOpen(false);\r
    toggleRef.current?.focus();\r
  }\r
\r
  function handleMenuKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {\r
      event.preventDefault();\r
      const delta = event.key === "ArrowDown" ? 1 : -1;\r
      setActive((current) => (current + delta + actions.length) % actions.length);\r
    } else if (event.key === "Escape" || event.key === "Tab") {\r
      event.preventDefault();\r
      close();\r
    }\r
  }\r
\r
  return (\r
    <div ref={rootRef} className="relative inline-flex">\r
      <button\r
        type="button"\r
        onClick={() => onAction(primary.id)}\r
        className="h-10 rounded-l-lg bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-700 focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"\r
      >\r
        {primary.label}\r
      </button>\r
      <button\r
        ref={toggleRef}\r
        type="button"\r
        aria-label={menuLabel}\r
        aria-haspopup="menu"\r
        aria-expanded={open}\r
        aria-controls={menuId}\r
        onClick={() => {\r
          setActive(0);\r
          setOpen((current) => !current);\r
        }}\r
        className="grid h-10 w-9 place-items-center rounded-r-lg border-l border-white/20 bg-slate-900 text-white hover:bg-slate-700 focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none"\r
      >\r
        <span aria-hidden="true">▾</span>\r
      </button>\r
      <div\r
        id={menuId}\r
        role="menu"\r
        aria-label={menuLabel}\r
        hidden={!open}\r
        onKeyDown={handleMenuKeyDown}\r
        className="absolute top-full right-0 z-10 mt-1 min-w-44 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"\r
      >\r
        {actions.map((action, index) => (\r
          <button\r
            key={action.id}\r
            ref={(element) => {\r
              itemsRef.current[index] = element;\r
            }}\r
            type="button"\r
            role="menuitem"\r
            tabIndex={index === active ? 0 : -1}\r
            onClick={() => {\r
              onAction(action.id);\r
              close();\r
            }}\r
            className="block w-full px-3 py-2 text-left text-sm text-slate-800 hover:bg-slate-100 focus:bg-slate-100 focus:outline-none"\r
          >\r
            {action.label}\r
          </button>\r
        ))}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};