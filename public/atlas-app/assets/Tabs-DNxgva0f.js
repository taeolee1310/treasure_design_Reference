var e=`import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";\r
\r
export interface TabItem {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly content: ReactNode;\r
}\r
\r
export interface TabsProps {\r
  readonly items: readonly TabItem[];\r
  /** Accessible name of the tab list. */\r
  readonly label: string;\r
  readonly defaultTabId?: string;\r
  readonly onTabChange?: (tabId: string) => void;\r
}\r
\r
/**\r
 * WAI-ARIA tabs with automatic activation and a roving \`tabIndex\`.\r
 * Arrow keys move between tabs, Home/End jump to the first/last tab.\r
 */\r
export function Tabs({ items, label, defaultTabId, onTabChange }: TabsProps) {\r
  const [selectedId, setSelectedId] = useState(defaultTabId ?? items[0]?.id);\r
  const tabRefs = useRef(new Map<string, HTMLButtonElement>());\r
  const baseId = useId();\r
\r
  function select(tabId: string) {\r
    setSelectedId(tabId);\r
    onTabChange?.(tabId);\r
  }\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {\r
    const lastIndex = items.length - 1;\r
    const nextIndexByKey: Record<string, number> = {\r
      ArrowRight: index === lastIndex ? 0 : index + 1,\r
      ArrowLeft: index === 0 ? lastIndex : index - 1,\r
      Home: 0,\r
      End: lastIndex,\r
    };\r
    const nextIndex = nextIndexByKey[event.key];\r
    const nextItem = nextIndex === undefined ? undefined : items[nextIndex];\r
    if (!nextItem) return;\r
    event.preventDefault();\r
    select(nextItem.id);\r
    tabRefs.current.get(nextItem.id)?.focus();\r
  }\r
\r
  return (\r
    <div>\r
      <div\r
        role="tablist"\r
        aria-label={label}\r
        className="flex gap-1 overflow-x-auto border-b border-slate-200"\r
      >\r
        {items.map((item, index) => {\r
          const selected = item.id === selectedId;\r
          return (\r
            <button\r
              key={item.id}\r
              ref={(element) => {\r
                if (element) tabRefs.current.set(item.id, element);\r
                else tabRefs.current.delete(item.id);\r
              }}\r
              type="button"\r
              role="tab"\r
              id={\`\${baseId}-tab-\${item.id}\`}\r
              aria-selected={selected}\r
              aria-controls={\`\${baseId}-panel-\${item.id}\`}\r
              tabIndex={selected ? 0 : -1}\r
              onClick={() => select(item.id)}\r
              onKeyDown={(event) => handleKeyDown(event, index)}\r
              className="-mb-px shrink-0 border-b-2 border-transparent px-3 py-2 text-sm font-medium whitespace-nowrap text-slate-500 hover:text-slate-900 aria-selected:border-slate-900 aria-selected:text-slate-900"\r
            >\r
              {item.label}\r
            </button>\r
          );\r
        })}\r
      </div>\r
      {items.map((item) => (\r
        <div\r
          key={item.id}\r
          role="tabpanel"\r
          id={\`\${baseId}-panel-\${item.id}\`}\r
          aria-labelledby={\`\${baseId}-tab-\${item.id}\`}\r
          hidden={item.id !== selectedId}\r
          tabIndex={0}\r
          className="pt-4"\r
        >\r
          {item.content}\r
        </div>\r
      ))}\r
    </div>\r
  );\r
}\r
`;export{e as default};