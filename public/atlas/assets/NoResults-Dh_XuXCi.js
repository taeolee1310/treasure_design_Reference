var e=`import type { ReactNode } from "react";\r
\r
export interface NoResultsProps {\r
  /** Repeat the query, e.g. "‘아메리가노’ 검색 결과가 없어요". */\r
  readonly title: string;\r
  /** A close match to offer instead, usually a button that runs that search. */\r
  readonly suggestion?: ReactNode;\r
  /** The usual fixes: spelling, shorter words. */\r
  readonly tips?: readonly string[];\r
  readonly onClear: () => void;\r
  readonly clearLabel?: string;\r
}\r
\r
/**\r
 * Empty search result that helps the user change the query instead of leaving.\r
 * Render it inside a polite live region so the result is announced.\r
 */\r
export function NoResults({\r
  title,\r
  suggestion,\r
  tips = [],\r
  onClear,\r
  clearLabel = "검색어 지우기",\r
}: NoResultsProps) {\r
  return (\r
    <div className="rounded-xl border border-slate-200 bg-white p-5 text-center">\r
      <p className="text-sm font-semibold text-slate-900">{title}</p>\r
      {suggestion ? <p className="mt-2 text-sm text-slate-600">{suggestion}</p> : null}\r
      {tips.length > 0 ? (\r
        <ul className="mt-3 space-y-0.5 text-xs text-slate-500">\r
          {tips.map((tip) => (\r
            <li key={tip}>{tip}</li>\r
          ))}\r
        </ul>\r
      ) : null}\r
      <button\r
        type="button"\r
        onClick={onClear}\r
        className="mt-4 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50"\r
      >\r
        {clearLabel}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};