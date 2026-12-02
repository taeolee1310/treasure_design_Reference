var e=`import { useEffect, useRef, type ReactNode } from "react";\r
\r
export interface LoadMoreProps<T> {\r
  readonly items: readonly T[];\r
  readonly total: number;\r
  readonly renderItem: (item: T) => ReactNode;\r
  readonly getKey: (item: T) => string;\r
  readonly onLoadMore: () => void;\r
  readonly loading?: boolean;\r
  /** Button text, e.g. (shown, total) => \`더 보기 (\${shown}/\${total})\`. */\r
  readonly buttonLabel: (shown: number, total: number) => string;\r
  readonly loadingLabel?: string;\r
}\r
\r
/**\r
 * List with a "더 보기" button that adds the next batch. The button shows how many are\r
 * shown out of the total; after loading, focus moves to the first new item so keyboard\r
 * users continue from there. The footer below the list stays reachable.\r
 */\r
export function LoadMore<T>({\r
  items,\r
  total,\r
  renderItem,\r
  getKey,\r
  onLoadMore,\r
  loading = false,\r
  buttonLabel,\r
  loadingLabel = "불러오는 중",\r
}: LoadMoreProps<T>) {\r
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);\r
  // Index of the first item of the batch being loaded, or null when nothing is pending.\r
  const focusIndexRef = useRef<number | null>(null);\r
\r
  useEffect(() => {\r
    const index = focusIndexRef.current;\r
    if (index !== null && index < items.length) {\r
      itemRefs.current[index]?.focus();\r
      focusIndexRef.current = null;\r
    }\r
  }, [items]);\r
\r
  return (\r
    <div>\r
      <ul className="divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white">\r
        {items.map((item, index) => (\r
          <li\r
            key={getKey(item)}\r
            tabIndex={-1}\r
            ref={(element) => {\r
              itemRefs.current[index] = element;\r
            }}\r
            className="focus:bg-blue-50 focus:outline-none"\r
          >\r
            {renderItem(item)}\r
          </li>\r
        ))}\r
      </ul>\r
      {items.length < total ? (\r
        <button\r
          type="button"\r
          disabled={loading}\r
          onClick={() => {\r
            focusIndexRef.current = items.length;\r
            onLoadMore();\r
          }}\r
          className="mt-3 w-full rounded-lg border border-slate-300 bg-white py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:text-slate-400"\r
        >\r
          {loading ? loadingLabel : buttonLabel(items.length, total)}\r
        </button>\r
      ) : null}\r
    </div>\r
  );\r
}\r
`;export{e as default};