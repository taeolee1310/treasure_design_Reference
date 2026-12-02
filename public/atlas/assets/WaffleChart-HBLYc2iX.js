var e=`export interface WafflePart {\r
  readonly label: string;\r
  /** Whole percentage points; the parts should add up to 100 or less. */\r
  readonly percent: number;\r
}\r
\r
export interface WaffleChartProps {\r
  readonly title: string;\r
  /** Up to three parts; whatever is left is drawn as empty grey squares. */\r
  readonly parts: readonly WafflePart[];\r
  readonly restLabel?: string;\r
}\r
\r
const TONES = ["bg-blue-600", "bg-orange-500", "bg-teal-500"];\r
\r
/**\r
 * Waffle chart: 100 squares where each square is one percent, so a share reads as a\r
 * count ("68 of 100"). Squares fill row by row in the same order as the legend, which\r
 * also writes every percentage.\r
 */\r
export function WaffleChart({ title, parts, restLabel = "나머지" }: WaffleChartProps) {\r
  const cells = parts.flatMap((part, index) => Array.from({ length: part.percent }, () => index));\r
  const rest = Math.max(100 - cells.length, 0);\r
  return (\r
    <figure className="grid gap-3">\r
      <figcaption className="text-sm font-semibold text-slate-900">{title}</figcaption>\r
      <div className="flex items-start gap-4">\r
        <div aria-hidden="true" className="grid w-32 shrink-0 grid-cols-10 gap-[2px]">\r
          {Array.from({ length: 100 }, (_, index) => {\r
            const part = cells[index];\r
            return (\r
              <span\r
                key={index}\r
                className={\`aspect-square rounded-[2px] transition-colors duration-300 \${part === undefined ? "bg-slate-200" : TONES[part]}\`}\r
              />\r
            );\r
          })}\r
        </div>\r
        <ul className="grid gap-1.5 text-xs">\r
          {parts.map((part, index) => (\r
            <li key={part.label} className="flex items-center gap-1.5 text-slate-700">\r
              <span aria-hidden="true" className={\`size-2.5 rounded-sm \${TONES[index]}\`} />\r
              {part.label}\r
              <b className="text-slate-900 tabular-nums">{part.percent}%</b>\r
            </li>\r
          ))}\r
          {rest > 0 ? (\r
            <li className="flex items-center gap-1.5 text-slate-700">\r
              <span aria-hidden="true" className="size-2.5 rounded-sm bg-slate-200" />\r
              {restLabel}\r
              <b className="text-slate-900 tabular-nums">{rest}%</b>\r
            </li>\r
          ) : null}\r
        </ul>\r
      </div>\r
    </figure>\r
  );\r
}\r
`;export{e as default};