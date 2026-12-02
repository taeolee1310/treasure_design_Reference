var e=`export interface RatingBadgeProps {\r
  readonly score: number;\r
  readonly count: number;\r
  readonly max?: number;\r
  /** Spoken summary, e.g. "평점 5점 만점에 4.6점, 리뷰 1,284개". */\r
  readonly label?: (score: number, max: number, count: number) => string;\r
}\r
\r
/**\r
 * Compact star, score and review count for cards and lists. The count keeps a score\r
 * honest (4.9 from 7 reviews reads differently), and screen readers get one full\r
 * sentence instead of a star glyph and two numbers.\r
 */\r
export function RatingBadge({\r
  score,\r
  count,\r
  max = 5,\r
  label = (value, top, total) =>\r
    \`평점 \${top}점 만점에 \${value}점, 리뷰 \${total.toLocaleString("ko-KR")}개\`,\r
}: RatingBadgeProps) {\r
  return (\r
    <span className="inline-flex items-center gap-1 text-xs text-slate-700 tabular-nums">\r
      <span className="sr-only">{label(score, max, count)}</span>\r
      <span aria-hidden="true" className="text-amber-500">\r
        ★\r
      </span>\r
      <span aria-hidden="true" className="font-semibold text-slate-900">\r
        {score.toFixed(1)}\r
      </span>\r
      <span aria-hidden="true" className="text-slate-500">\r
        ({count.toLocaleString("ko-KR")})\r
      </span>\r
    </span>\r
  );\r
}\r
`;export{e as default};