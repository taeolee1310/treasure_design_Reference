var e=`import {\r
  useEffect,\r
  useId,\r
  useLayoutEffect,\r
  useRef,\r
  useState,\r
  type KeyboardEvent,\r
  type ReactNode,\r
} from "react";\r
\r
export interface OverflowTab {\r
  readonly id: string;\r
  readonly label: string;\r
}\r
\r
export interface OverflowTabsProps {\r
  readonly label: string;\r
  readonly tabs: readonly OverflowTab[];\r
  readonly selected: string;\r
  readonly onSelect: (id: string) => void;\r
  /** Text of the overflow button while the selected tab is still in the row, e.g. "더 보기". */\r
  readonly moreLabel: string;\r
  /**\r
   * Accessible name of the overflow button while it stands in for the selected tab,\r
   * e.g. (tab) => \`더 보기, \${tab} 선택됨\`.\r
   */\r
  readonly moreSelectedLabel: (tabLabel: string) => string;\r
  /** Content of the selected tab. */\r
  readonly children: ReactNode;\r
}\r
\r
const TAB_CLASS =\r
  "relative shrink-0 px-3 py-2.5 text-sm whitespace-nowrap text-slate-500 hover:text-slate-900 focus-visible:bg-slate-100 focus-visible:outline-none";\r
const SELECTED_CLASS =\r
  "font-semibold text-slate-900 after:absolute after:inset-x-3 after:bottom-0 after:h-0.5 after:bg-slate-900";\r
\r
/**\r
 * Tab row that keeps as many leading tabs as fit and moves the rest into a "more" button.\r
 * When the selected tab lives in the overflow list, the button takes its name and the\r
 * selected underline, so people can still see where they are. Widths are measured from an\r
 * invisible copy of the row, so the split follows the real text length in any language.\r
 */\r
export function OverflowTabs({\r
  label,\r
  tabs,\r
  selected,\r
  onSelect,\r
  moreLabel,\r
  moreSelectedLabel,\r
  children,\r
}: OverflowTabsProps) {\r
  const id = useId();\r
  const rowRef = useRef<HTMLDivElement>(null);\r
  const measureRef = useRef<HTMLDivElement>(null);\r
  const moreRef = useRef<HTMLButtonElement>(null);\r
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
  const [visibleCount, setVisibleCount] = useState(tabs.length);\r
  const [menuOpen, setMenuOpen] = useState(false);\r
\r
  function measure() {\r
    const row = rowRef.current;\r
    const ruler = measureRef.current;\r
    if (!row || !ruler) return;\r
    const available = row.clientWidth;\r
    const items = [...ruler.children] as HTMLElement[];\r
    const widths = items.map((item) => item.offsetWidth);\r
    const tabWidths = widths.slice(0, tabs.length);\r
    const total = tabWidths.reduce((sum, width) => sum + width, 0);\r
    // How many leading tabs fit beside a more button of the given width.\r
    const fitBeside = (moreWidth: number) => {\r
      let count = 0;\r
      let used = moreWidth;\r
      while (count < tabs.length && used + (tabWidths[count] ?? 0) <= available) {\r
        used += tabWidths[count] ?? 0;\r
        count += 1;\r
      }\r
      return count;\r
    };\r
    let count = tabs.length;\r
    if (total > available) {\r
      // The button shows "more" unless the selected tab ends up behind it; then it shows\r
      // the tab's name, which may be wider.\r
      count = fitBeside(widths[tabs.length] ?? 0);\r
      const selectedIndex = tabs.findIndex((tab) => tab.id === selected);\r
      if (selectedIndex >= count) {\r
        count = Math.min(count, fitBeside(widths[tabs.length + 1 + selectedIndex] ?? 0));\r
      }\r
    }\r
    setVisibleCount((current) => (current === count ? current : count));\r
  }\r
\r
  // Re-measure after every render (text or width props may change) and on container resize.\r
  useLayoutEffect(measure);\r
  useEffect(() => {\r
    const row = rowRef.current;\r
    if (!row || typeof ResizeObserver === "undefined") return;\r
    const observer = new ResizeObserver(() => measure());\r
    observer.observe(row);\r
    return () => observer.disconnect();\r
  });\r
\r
  const visible = tabs.slice(0, visibleCount);\r
  const overflow = tabs.slice(visibleCount);\r
  const selectedTab = tabs.find((tab) => tab.id === selected);\r
  const selectedInOverflow = overflow.some((tab) => tab.id === selected);\r
  const open = menuOpen && overflow.length > 0;\r
\r
  useEffect(() => {\r
    if (!open) return;\r
    function close(event: PointerEvent) {\r
      if (!rowRef.current?.contains(event.target as Node)) setMenuOpen(false);\r
    }\r
    document.addEventListener("pointerdown", close);\r
    return () => document.removeEventListener("pointerdown", close);\r
  }, [open]);\r
\r
  function selectVisible(index: number) {\r
    const tab = visible[(index + visible.length) % visible.length];\r
    if (!tab) return;\r
    onSelect(tab.id);\r
    tabRefs.current[tabs.indexOf(tab)]?.focus();\r
  }\r
\r
  function handleTabKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    const current = visible.findIndex((tab) => tab.id === selected);\r
    const moves: Record<string, number> = {\r
      ArrowRight: current + 1,\r
      ArrowLeft: current < 0 ? visible.length - 1 : current - 1,\r
      Home: 0,\r
      End: visible.length - 1,\r
    };\r
    const next = moves[event.key];\r
    if (next === undefined) return;\r
    event.preventDefault();\r
    selectVisible(next);\r
  }\r
\r
  function pick(tabId: string) {\r
    onSelect(tabId);\r
    setMenuOpen(false);\r
    moreRef.current?.focus();\r
  }\r
\r
  return (\r
    <div>\r
      {/* Invisible copy of every tab and every label the more button can take, for widths. */}\r
      <div aria-hidden="true" className="pointer-events-none invisible h-0 overflow-hidden">\r
        <div ref={measureRef} className="flex w-max">\r
          {tabs.map((tab) => (\r
            <span key={tab.id} className={\`\${TAB_CLASS} \${SELECTED_CLASS}\`}>\r
              {tab.label}\r
            </span>\r
          ))}\r
          {[moreLabel, ...tabs.map((tab) => tab.label)].map((text, index) => (\r
            <span key={index} className={\`\${TAB_CLASS} \${SELECTED_CLASS} pr-7\`}>\r
              {text}\r
            </span>\r
          ))}\r
        </div>\r
      </div>\r
\r
      <div ref={rowRef} className="flex border-b border-slate-200">\r
        <div role="tablist" aria-label={label} onKeyDown={handleTabKeyDown} className="flex">\r
          {visible.map((tab) => {\r
            const isSelected = tab.id === selected;\r
            return (\r
              <button\r
                key={tab.id}\r
                ref={(element) => {\r
                  tabRefs.current[tabs.indexOf(tab)] = element;\r
                }}\r
                type="button"\r
                role="tab"\r
                id={\`\${id}-tab-\${tab.id}\`}\r
                aria-selected={isSelected}\r
                aria-controls={\`\${id}-panel\`}\r
                tabIndex={isSelected || (selectedInOverflow && tab === visible[0]) ? 0 : -1}\r
                onClick={() => onSelect(tab.id)}\r
                className={isSelected ? \`\${TAB_CLASS} \${SELECTED_CLASS}\` : TAB_CLASS}\r
              >\r
                {tab.label}\r
              </button>\r
            );\r
          })}\r
        </div>\r
\r
        {overflow.length > 0 && (\r
          <div\r
            className="relative"\r
            onKeyDown={(event) => {\r
              if (event.key !== "Escape" || !open) return;\r
              setMenuOpen(false);\r
              moreRef.current?.focus();\r
            }}\r
          >\r
            <button\r
              ref={moreRef}\r
              type="button"\r
              aria-expanded={open}\r
              aria-controls={\`\${id}-more\`}\r
              aria-label={\r
                selectedInOverflow && selectedTab ? moreSelectedLabel(selectedTab.label) : undefined\r
              }\r
              onClick={() => setMenuOpen((current) => !current)}\r
              className={\`\${selectedInOverflow ? \`\${TAB_CLASS} \${SELECTED_CLASS}\` : TAB_CLASS} pr-7\`}\r
            >\r
              {selectedInOverflow ? selectedTab?.label : moreLabel}\r
              <span\r
                aria-hidden="true"\r
                className="absolute top-1/2 right-3 -translate-y-1/2 text-xs"\r
              >\r
                ▾\r
              </span>\r
            </button>\r
            {open && (\r
              <ul\r
                id={\`\${id}-more\`}\r
                className="absolute top-full right-0 z-10 mt-1 w-36 rounded-lg border border-slate-200 bg-white py-1 shadow-lg"\r
              >\r
                {overflow.map((tab) => (\r
                  <li key={tab.id}>\r
                    <button\r
                      type="button"\r
                      aria-current={tab.id === selected ? "page" : undefined}\r
                      onClick={() => pick(tab.id)}\r
                      className="flex w-full items-center justify-between px-3 py-1.5 text-left text-sm text-slate-700 hover:bg-slate-100 focus-visible:bg-slate-100 focus-visible:outline-none aria-[current]:font-semibold aria-[current]:text-slate-900"\r
                    >\r
                      {tab.label}\r
                      {tab.id === selected && <span aria-hidden="true">✓</span>}\r
                    </button>\r
                  </li>\r
                ))}\r
              </ul>\r
            )}\r
          </div>\r
        )}\r
      </div>\r
\r
      <div\r
        role="tabpanel"\r
        id={\`\${id}-panel\`}\r
        tabIndex={0}\r
        {...(selectedInOverflow\r
          ? { "aria-label": selectedTab?.label }\r
          : { "aria-labelledby": \`\${id}-tab-\${selected}\` })}\r
        className="py-3 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};