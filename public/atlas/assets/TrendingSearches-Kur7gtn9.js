var e=`import { useId } from "react";\r
\r
export type TrendChange = "up" | "down" | "same" | "new";\r
\r
export interface TrendingItem {\r
  readonly term: string;\r
  readonly change: TrendChange;\r
}\r
\r
export interface TrendingSearchesProps {\r
  readonly items: readonly TrendingItem[];\r
  /** When and over what period it was counted, e.g. "11월 23일 14:00 기준". */\r
  readonly basis: string;\r
  readonly onSelect: (term: string) => void;\r
  readonly title?: string;\r
  readonly changeLabels?: Readonly<Record<TrendChange, string>>;\r
}\r
\r
const DEFAULT_CHANGE_LABELS: Record<TrendChange, string> = {\r
  up: "상승",\r
  down: "하락",\r
  same: "변동 없음",\r
  new: "새로 들어옴",\r
};\r
\r
const MARK: Record<TrendChange, { readonly glyph: string; readonly tone: string }> = {\r
  up: { glyph: "▲", tone: "text-rose-600" },\r
  down: { glyph: "▼", tone: "text-blue-600" },\r
  same: { glyph: "–", tone: "text-slate-400" },\r
  new: { glyph: "N", tone: "text-emerald-700 font-bold" },\r
};\r
\r
/**\r
 * Ranked popular terms with the counting time and period, so people can tell how\r
 * fresh the list is. The change mark has a text name for screen readers.\r
 */\r
export function TrendingSearches({\r
  items,\r
  basis,\r
  onSelect,\r
  title = "인기 검색어",\r
  changeLabels = DEFAULT_CHANGE_LABELS,\r
}: TrendingSearchesProps) {\r
  const id = useId();\r
  return (\r
    <section aria-labelledby={id}>\r
      <div className="flex items-baseline justify-between">\r
        <h3 id={id} className="text-sm font-semibold text-slate-900">\r
          {title}\r
        </h3>\r
        <p className="text-xs text-slate-500">{basis}</p>\r
      </div>\r
      <ol className="mt-2 grid">\r
        {items.map((item, index) => (\r
          <li key={item.term}>\r
            <button\r
              type="button"\r
              onClick={() => onSelect(item.term)}\r
              className="flex w-full items-center gap-3 py-1.5 text-left text-sm text-slate-800"\r
            >\r
              <span className="w-4 text-right font-semibold text-slate-900 tabular-nums">\r
                {index + 1}\r
              </span>\r
              <span className="flex-1">{item.term}</span>\r
              <span className={\`text-xs \${MARK[item.change].tone}\`}>\r
                <span aria-hidden="true">{MARK[item.change].glyph}</span>\r
                <span className="sr-only">{changeLabels[item.change]}</span>\r
              </span>\r
            </button>\r
          </li>\r
        ))}\r
      </ol>\r
    </section>\r
  );\r
}\r
`;export{e as default};