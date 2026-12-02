var e=`import { useId } from "react";\r
\r
export interface RecentSearchesProps {\r
  readonly items: readonly string[];\r
  readonly onSelect: (term: string) => void;\r
  readonly onRemove: (term: string) => void;\r
  readonly onClear: () => void;\r
  readonly title?: string;\r
  readonly clearLabel?: string;\r
  readonly removeLabel?: (term: string) => string;\r
  readonly emptyLabel?: string;\r
}\r
\r
/**\r
 * Terms searched before, newest first. Each one runs again with a tap and has its own\r
 * delete button named after the term; one more button clears the whole history.\r
 */\r
export function RecentSearches({\r
  items,\r
  onSelect,\r
  onRemove,\r
  onClear,\r
  title = "최근 검색어",\r
  clearLabel = "전체 삭제",\r
  removeLabel = (term) => \`\${term} 삭제\`,\r
  emptyLabel = "최근 검색어가 없어요",\r
}: RecentSearchesProps) {\r
  const id = useId();\r
  return (\r
    <section aria-labelledby={id}>\r
      <div className="flex items-center justify-between">\r
        <h3 id={id} className="text-sm font-semibold text-slate-900">\r
          {title}\r
        </h3>\r
        {items.length > 0 ? (\r
          <button type="button" onClick={onClear} className="text-xs text-slate-500">\r
            {clearLabel}\r
          </button>\r
        ) : null}\r
      </div>\r
      {items.length === 0 ? (\r
        <p className="mt-2 text-sm text-slate-500">{emptyLabel}</p>\r
      ) : (\r
        <ul className="mt-2 grid">\r
          {items.map((term) => (\r
            <li key={term} className="flex items-center">\r
              <button\r
                type="button"\r
                onClick={() => onSelect(term)}\r
                className="flex-1 py-1.5 text-left text-sm text-slate-800"\r
              >\r
                {term}\r
              </button>\r
              <button\r
                type="button"\r
                aria-label={removeLabel(term)}\r
                onClick={() => onRemove(term)}\r
                className="grid size-7 place-items-center rounded-full text-slate-400 hover:bg-slate-100"\r
              >\r
                <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5">\r
                  <path d="m4 4 8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" />\r
                </svg>\r
              </button>\r
            </li>\r
          ))}\r
        </ul>\r
      )}\r
    </section>\r
  );\r
}\r
`;export{e as default};