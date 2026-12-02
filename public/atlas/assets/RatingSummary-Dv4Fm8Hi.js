var e=`export interface RatingSummaryProps {\r
  readonly average: number;\r
  /** Review counts for 5, 4, 3, 2 and 1 stars, in that order. */\r
  readonly counts: readonly [number, number, number, number, number];\r
  readonly filter: number | null;\r
  readonly onFilter: (stars: number | null) => void;\r
  readonly totalLabel?: (total: number) => string;\r
  readonly rowLabel?: (stars: number, count: number) => string;\r
}\r
\r
/**\r
 * Average score with a bar per star level. Each bar is a toggle that filters the\r
 * reviews to that level, and every bar has its count in text, so the chart is never\r
 * the only way to read the numbers.\r
 */\r
export function RatingSummary({\r
  average,\r
  counts,\r
  filter,\r
  onFilter,\r
  totalLabel = (total) => \`리뷰 \${total.toLocaleString("ko-KR")}개\`,\r
  rowLabel = (stars, count) => \`\${stars}점 \${count.toLocaleString("ko-KR")}개\`,\r
}: RatingSummaryProps) {\r
  const total = counts.reduce((sum, count) => sum + count, 0);\r
  return (\r
    <section className="flex gap-5 rounded-2xl border border-slate-200 bg-white p-4">\r
      <div className="grid content-center justify-items-center">\r
        <p className="text-4xl font-bold text-slate-900 tabular-nums">{average.toFixed(1)}</p>\r
        <p aria-hidden="true" className="text-amber-400">\r
          ★★★★★\r
        </p>\r
        <p className="mt-1 text-xs text-slate-500">{totalLabel(total)}</p>\r
      </div>\r
      <ul className="grid flex-1 gap-1">\r
        {counts.map((count, index) => {\r
          const stars = 5 - index;\r
          const active = filter === stars;\r
          return (\r
            <li key={stars}>\r
              <button\r
                type="button"\r
                aria-pressed={active}\r
                aria-label={rowLabel(stars, count)}\r
                onClick={() => onFilter(active ? null : stars)}\r
                className="grid w-full grid-cols-[1.5rem_1fr_2.5rem] items-center gap-2 rounded px-1 text-xs text-slate-600 hover:bg-slate-50 aria-pressed:bg-amber-50 aria-pressed:font-semibold aria-pressed:text-slate-900"\r
              >\r
                <span>{stars}점</span>\r
                <span aria-hidden="true" className="h-2 overflow-hidden rounded-full bg-slate-100">\r
                  <span\r
                    className="block h-full rounded-full bg-amber-400"\r
                    style={{ width: \`\${total ? (count / total) * 100 : 0}%\` }}\r
                  />\r
                </span>\r
                <span className="text-right tabular-nums">{count.toLocaleString("ko-KR")}</span>\r
              </button>\r
            </li>\r
          );\r
        })}\r
      </ul>\r
    </section>\r
  );\r
}\r
`;export{e as default};