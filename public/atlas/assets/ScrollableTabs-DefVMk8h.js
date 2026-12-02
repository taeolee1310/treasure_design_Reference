var e=`import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";\r
\r
export interface ScrollableTabsProps {\r
  readonly label: string;\r
  readonly tabs: readonly string[];\r
  readonly selected: number;\r
  readonly onSelect: (index: number) => void;\r
  readonly prevLabel?: string;\r
  readonly nextLabel?: string;\r
  /** Content of the selected tab. */\r
  readonly children: ReactNode;\r
}\r
\r
/**\r
 * Tab list that scrolls sideways when the tabs do not fit, with arrow buttons that turn\r
 * off at either end. The selected tab is always scrolled into view. Keyboard follows the\r
 * WAI-ARIA tabs pattern: ←/→ move and select, Home/End jump.\r
 */\r
export function ScrollableTabs({\r
  label,\r
  tabs,\r
  selected,\r
  onSelect,\r
  prevLabel = "이전 탭",\r
  nextLabel = "다음 탭",\r
  children,\r
}: ScrollableTabsProps) {\r
  const id = useId();\r
  const listRef = useRef<HTMLDivElement>(null);\r
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
  const [edges, setEdges] = useState({ start: true, end: false });\r
\r
  function update() {\r
    const list = listRef.current;\r
    if (!list) return;\r
    setEdges({\r
      start: list.scrollLeft <= 1,\r
      end: list.scrollLeft + list.clientWidth >= list.scrollWidth - 1,\r
    });\r
  }\r
\r
  useEffect(() => {\r
    tabRefs.current[selected]?.scrollIntoView?.({ block: "nearest", inline: "nearest" });\r
    update();\r
  }, [selected]);\r
\r
  function select(index: number) {\r
    const next = (index + tabs.length) % tabs.length;\r
    onSelect(next);\r
    tabRefs.current[next]?.focus();\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    const moves: Record<string, number> = {\r
      ArrowRight: selected + 1,\r
      ArrowLeft: selected - 1,\r
      Home: 0,\r
      End: tabs.length - 1,\r
    };\r
    const next = moves[event.key];\r
    if (next === undefined) return;\r
    event.preventDefault();\r
    select(next);\r
  }\r
\r
  function scrollBy(direction: -1 | 1) {\r
    const list = listRef.current;\r
    if (!list) return;\r
    const left = list.scrollLeft + direction * list.clientWidth * 0.7;\r
    if (list.scrollTo) list.scrollTo({ left, behavior: "smooth" });\r
    else list.scrollLeft = left;\r
    update();\r
  }\r
\r
  const arrowClass =\r
    "grid size-8 shrink-0 place-items-center rounded-md text-slate-600 hover:bg-slate-100 disabled:opacity-0 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none";\r
\r
  return (\r
    <div>\r
      <div className="flex items-center border-b border-slate-200">\r
        <button\r
          type="button"\r
          tabIndex={-1}\r
          aria-hidden="true"\r
          disabled={edges.start}\r
          onClick={() => scrollBy(-1)}\r
          className={arrowClass}\r
          title={prevLabel}\r
        >\r
          ‹\r
        </button>\r
        <div\r
          ref={listRef}\r
          role="tablist"\r
          aria-label={label}\r
          onScroll={update}\r
          onKeyDown={handleKeyDown}\r
          className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"\r
        >\r
          {tabs.map((tab, index) => (\r
            <button\r
              key={tab}\r
              ref={(element) => {\r
                tabRefs.current[index] = element;\r
              }}\r
              type="button"\r
              role="tab"\r
              id={\`\${id}-tab-\${index}\`}\r
              aria-selected={index === selected}\r
              aria-controls={\`\${id}-panel\`}\r
              tabIndex={index === selected ? 0 : -1}\r
              onClick={() => select(index)}\r
              className="relative shrink-0 px-3 py-2.5 text-sm whitespace-nowrap text-slate-500 hover:text-slate-900 focus-visible:bg-slate-100 focus-visible:outline-none aria-selected:font-semibold aria-selected:text-slate-900 aria-selected:after:absolute aria-selected:after:inset-x-3 aria-selected:after:bottom-0 aria-selected:after:h-0.5 aria-selected:after:bg-slate-900"\r
            >\r
              {tab}\r
            </button>\r
          ))}\r
        </div>\r
        <button\r
          type="button"\r
          tabIndex={-1}\r
          aria-hidden="true"\r
          disabled={edges.end}\r
          onClick={() => scrollBy(1)}\r
          className={arrowClass}\r
          title={nextLabel}\r
        >\r
          ›\r
        </button>\r
      </div>\r
      <div\r
        id={\`\${id}-panel\`}\r
        role="tabpanel"\r
        aria-labelledby={\`\${id}-tab-\${selected}\`}\r
        tabIndex={0}\r
        className="pt-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};