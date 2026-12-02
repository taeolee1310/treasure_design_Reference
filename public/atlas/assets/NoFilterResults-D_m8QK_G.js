var e=`export interface AppliedFilter {\r
  readonly id: string;\r
  readonly label: string;\r
}\r
\r
export interface NoFilterResultsProps {\r
  readonly filters: readonly AppliedFilter[];\r
  readonly onRemove: (id: string) => void;\r
  readonly onReset: () => void;\r
  readonly title?: string;\r
  readonly hint?: string;\r
  readonly resetLabel?: string;\r
}\r
\r
/**\r
 * Empty result caused by filters: lists the filters that are on, so one can be loosened\r
 * right here, and offers a reset. Each chip says what removing it does.\r
 */\r
export function NoFilterResults({\r
  filters,\r
  onRemove,\r
  onReset,\r
  title = "조건에 맞는 결과가 없어요",\r
  hint = "필터를 하나 빼 보세요.",\r
  resetLabel = "필터 모두 지우기",\r
}: NoFilterResultsProps) {\r
  return (\r
    <div className="rounded-xl border border-dashed border-slate-300 bg-white p-5 text-center">\r
      <p className="text-sm font-semibold text-slate-900">{title}</p>\r
      <p className="mt-1 text-xs text-slate-500">{hint}</p>\r
      <ul className="mt-3 flex flex-wrap justify-center gap-1.5">\r
        {filters.map((filter) => (\r
          <li key={filter.id}>\r
            <button\r
              type="button"\r
              onClick={() => onRemove(filter.id)}\r
              aria-label={\`\${filter.label} 필터 빼기\`}\r
              className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200"\r
            >\r
              {filter.label}\r
              <span aria-hidden="true" className="text-slate-400">\r
                ×\r
              </span>\r
            </button>\r
          </li>\r
        ))}\r
      </ul>\r
      <button\r
        type="button"\r
        onClick={onReset}\r
        className="mt-3 text-xs font-medium text-blue-700 underline underline-offset-2"\r
      >\r
        {resetLabel}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};