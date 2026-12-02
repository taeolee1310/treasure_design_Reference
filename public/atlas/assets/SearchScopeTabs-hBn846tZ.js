var e=`import { useId, useRef, type KeyboardEvent, type ReactNode } from "react";\r
\r
export interface SearchScope {\r
  readonly id: string;\r
  readonly label: string;\r
  readonly count: number;\r
}\r
\r
export interface SearchScopeTabsProps {\r
  /** Name of the tab list, e.g. "검색 범위". */\r
  readonly label: string;\r
  readonly scopes: readonly SearchScope[];\r
  readonly value: string;\r
  readonly onChange: (id: string) => void;\r
  /** Results of the selected scope. */\r
  readonly children: ReactNode;\r
}\r
\r
/**\r
 * Tabs that switch what the same search looks in (all, products, brands…), each with\r
 * its result count. The query stays; ←/→, Home and End move between tabs.\r
 */\r
export function SearchScopeTabs({\r
  label,\r
  scopes,\r
  value,\r
  onChange,\r
  children,\r
}: SearchScopeTabsProps) {\r
  const id = useId();\r
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);\r
\r
  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {\r
    const index = scopes.findIndex((scope) => scope.id === value);\r
    const next =\r
      event.key === "ArrowRight"\r
        ? (index + 1) % scopes.length\r
        : event.key === "ArrowLeft"\r
          ? (index - 1 + scopes.length) % scopes.length\r
          : event.key === "Home"\r
            ? 0\r
            : event.key === "End"\r
              ? scopes.length - 1\r
              : -1;\r
    if (next < 0) return;\r
    event.preventDefault();\r
    const scope = scopes[next];\r
    if (!scope) return;\r
    onChange(scope.id);\r
    tabRefs.current[next]?.focus();\r
  }\r
\r
  return (\r
    <div>\r
      <div\r
        role="tablist"\r
        aria-label={label}\r
        onKeyDown={handleKeyDown}\r
        className="flex gap-4 border-b border-slate-200"\r
      >\r
        {scopes.map((scope, index) => {\r
          const selected = scope.id === value;\r
          return (\r
            <button\r
              key={scope.id}\r
              ref={(node) => {\r
                tabRefs.current[index] = node;\r
              }}\r
              type="button"\r
              role="tab"\r
              id={\`\${id}-tab-\${scope.id}\`}\r
              aria-selected={selected}\r
              aria-controls={\`\${id}-panel\`}\r
              tabIndex={selected ? 0 : -1}\r
              onClick={() => onChange(scope.id)}\r
              className="-mb-px border-b-2 border-transparent pb-2 text-sm text-slate-500 aria-selected:border-slate-900 aria-selected:font-semibold aria-selected:text-slate-900"\r
            >\r
              {scope.label} <span className="tabular-nums">{scope.count}</span>\r
            </button>\r
          );\r
        })}\r
      </div>\r
      <div\r
        role="tabpanel"\r
        id={\`\${id}-panel\`}\r
        aria-labelledby={\`\${id}-tab-\${value}\`}\r
        className="pt-3"\r
      >\r
        {children}\r
      </div>\r
    </div>\r
  );\r
}\r
`;export{e as default};