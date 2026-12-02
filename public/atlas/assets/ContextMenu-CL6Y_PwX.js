var e=`import {\r
  useEffect,\r
  useRef,\r
  useState,\r
  type KeyboardEvent,\r
  type PointerEvent as ReactPointerEvent,\r
  type ReactNode,\r
} from "react";\r
\r
export interface ContextMenuItem {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly tone?: "default" | "danger";\r
  readonly separatorBefore?: boolean;\r
}\r
\r
export interface ContextMenuProps {\r
  /** Accessible name of the menu, e.g. "사진.png 메뉴". */\r
  readonly label: string;\r
  readonly items: readonly ContextMenuItem[];\r
  readonly onSelect: (id: string) => void;\r
  /**\r
   * The element the menu belongs to. It must be focusable so keyboard users can open\r
   * the menu with Shift+F10 or the context menu key.\r
   */\r
  readonly children: ReactNode;\r
}\r
\r
const LONG_PRESS_MS = 500;\r
const MENU_WIDTH = 176;\r
\r
interface Position {\r
  readonly x: number;\r
  readonly y: number;\r
}\r
\r
/**\r
 * Menu opened from the item itself: right click, long press on touch, or Shift+F10 /\r
 * the context menu key. It appears at the pointer (or under the focused item), moves\r
 * focus to the first action and returns it to the item when closed.\r
 */\r
export function ContextMenu({ label, items, onSelect, children }: ContextMenuProps) {\r
  const [position, setPosition] = useState<Position | null>(null);\r
  const [activeIndex, setActiveIndex] = useState(0);\r
  const targetRef = useRef<HTMLDivElement>(null);\r
  const menuRef = useRef<HTMLUListElement>(null);\r
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
  const pressTimer = useRef<number | undefined>(undefined);\r
  const open = position !== null;\r
\r
  useEffect(() => {\r
    if (open) itemRefs.current[activeIndex]?.focus();\r
  }, [open, activeIndex]);\r
\r
  useEffect(() => {\r
    if (!open) return;\r
    function handlePointerDown(event: PointerEvent) {\r
      if (event.target instanceof Node && !menuRef.current?.contains(event.target))\r
        setPosition(null);\r
    }\r
    function handleScroll() {\r
      setPosition(null);\r
    }\r
    document.addEventListener("pointerdown", handlePointerDown);\r
    window.addEventListener("scroll", handleScroll, true);\r
    return () => {\r
      document.removeEventListener("pointerdown", handlePointerDown);\r
      window.removeEventListener("scroll", handleScroll, true);\r
    };\r
  }, [open]);\r
\r
  useEffect(() => () => window.clearTimeout(pressTimer.current), []);\r
\r
  function openAt(x: number, y: number) {\r
    // Keep the menu inside the viewport.\r
    setPosition({ x: Math.max(8, Math.min(x, window.innerWidth - MENU_WIDTH - 8)), y });\r
    setActiveIndex(0);\r
  }\r
\r
  function openUnderTarget() {\r
    const rect = targetRef.current?.getBoundingClientRect();\r
    if (rect) openAt(rect.left + 8, rect.bottom + 4);\r
  }\r
\r
  function close() {\r
    setPosition(null);\r
    targetRef.current?.querySelector<HTMLElement>("[tabindex], a, button")?.focus();\r
  }\r
\r
  function handleTargetKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    if (event.key === "ContextMenu" || (event.shiftKey && event.key === "F10")) {\r
      event.preventDefault();\r
      openUnderTarget();\r
    }\r
  }\r
\r
  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {\r
    if (event.pointerType !== "touch") return;\r
    const { clientX, clientY } = event;\r
    pressTimer.current = window.setTimeout(() => openAt(clientX, clientY), LONG_PRESS_MS);\r
  }\r
\r
  function cancelLongPress() {\r
    window.clearTimeout(pressTimer.current);\r
  }\r
\r
  function handleMenuKeyDown(event: KeyboardEvent<HTMLUListElement>) {\r
    const last = items.length - 1;\r
    if (event.key === "ArrowDown") {\r
      event.preventDefault();\r
      setActiveIndex((index) => (index === last ? 0 : index + 1));\r
    } else if (event.key === "ArrowUp") {\r
      event.preventDefault();\r
      setActiveIndex((index) => (index === 0 ? last : index - 1));\r
    } else if (event.key === "Home" || event.key === "End") {\r
      event.preventDefault();\r
      setActiveIndex(event.key === "Home" ? 0 : last);\r
    } else if (event.key === "Escape" || event.key === "Tab") {\r
      event.preventDefault();\r
      close();\r
    }\r
  }\r
\r
  return (\r
    <>\r
      <div\r
        ref={targetRef}\r
        onContextMenu={(event) => {\r
          event.preventDefault();\r
          openAt(event.clientX, event.clientY);\r
        }}\r
        onKeyDown={handleTargetKeyDown}\r
        onPointerDown={handlePointerDown}\r
        onPointerUp={cancelLongPress}\r
        onPointerLeave={cancelLongPress}\r
        onPointerCancel={cancelLongPress}\r
        className="touch-manipulation select-none"\r
      >\r
        {children}\r
      </div>\r
      {position ? (\r
        <ul\r
          ref={menuRef}\r
          role="menu"\r
          aria-label={label}\r
          onKeyDown={handleMenuKeyDown}\r
          style={{ left: position.x, top: position.y, width: MENU_WIDTH }}\r
          className="fixed z-50 rounded-xl border border-slate-200 bg-white p-1 shadow-lg"\r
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
                onClick={() => {\r
                  close();\r
                  onSelect(item.id);\r
                }}\r
                onPointerMove={() => setActiveIndex(index)}\r
                className={\`flex w-full rounded-lg px-3 py-2 text-left text-sm outline-none focus:bg-slate-100 \${\r
                  item.tone === "danger" ? "text-rose-600" : "text-slate-700"\r
                }\`}\r
              >\r
                {item.label}\r
              </button>\r
            </li>\r
          ))}\r
        </ul>\r
      ) : null}\r
    </>\r
  );\r
}\r
`;export{e as default};