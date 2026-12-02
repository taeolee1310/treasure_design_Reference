var e=`import { useId, useState } from "react";\r
\r
export interface SplitBillLabels {\r
  readonly people: string;\r
  readonly balanced: string;\r
  /** Text while money is left to assign, e.g. (won) => \`남은 금액 \${won}\`. */\r
  readonly remaining: (amount: string) => string;\r
  /** Text when the shares add up to more than the bill, e.g. (won) => \`\${won} 초과\`. */\r
  readonly over: (amount: string) => string;\r
  readonly resplit: string;\r
  readonly request: string;\r
  readonly edited: string;\r
}\r
\r
export interface SplitBillProps {\r
  readonly total: number;\r
  readonly people: readonly string[];\r
  readonly labels: SplitBillLabels;\r
  readonly onRequest?: (shares: readonly number[]) => void;\r
}\r
\r
const won = (amount: number) => \`\${amount.toLocaleString("ko-KR")}원\`;\r
\r
/** Splits \`amount\` into \`count\` whole-won shares that add up exactly; leftovers go first. */\r
export function splitEvenly(amount: number, count: number) {\r
  const base = Math.floor(amount / count);\r
  const leftover = amount - base * count;\r
  return Array.from({ length: count }, (_, index) => base + (index < leftover ? 1 : 0));\r
}\r
\r
/**\r
 * Bill splitter that always adds up. It starts with an even split whose shares sum exactly to\r
 * the bill (one won goes to the first people, not lost to rounding). Editing a share marks it\r
 * as fixed and shows what is left or over right away; one press re-splits the rest among the\r
 * people not edited, and the request button waits until the shares balance.\r
 */\r
export function SplitBill({ total, people, labels, onRequest }: SplitBillProps) {\r
  const id = useId();\r
  const [shares, setShares] = useState(() => splitEvenly(total, people.length));\r
  const [edited, setEdited] = useState<readonly number[]>([]);\r
  const difference = total - shares.reduce((sum, share) => sum + share, 0);\r
  const free = people.map((_, index) => index).filter((index) => !edited.includes(index));\r
\r
  function edit(index: number, text: string) {\r
    const amount = Number(text.replace(/[^0-9]/g, "")) || 0;\r
    setShares((current) => current.map((share, position) => (position === index ? amount : share)));\r
    setEdited((current) => (current.includes(index) ? current : [...current, index]));\r
  }\r
\r
  function resplit() {\r
    const fixed = edited.reduce((sum, index) => sum + shares[index]!, 0);\r
    const split = splitEvenly(Math.max(0, total - fixed), free.length);\r
    setShares((current) =>\r
      current.map((share, index) => (free.includes(index) ? split[free.indexOf(index)]! : share)),\r
    );\r
  }\r
\r
  const balanceText =\r
    difference === 0\r
      ? labels.balanced\r
      : difference > 0\r
        ? labels.remaining(won(difference))\r
        : labels.over(won(-difference));\r
\r
  return (\r
    <div className="space-y-3 text-sm">\r
      <ul aria-label={labels.people} className="space-y-1.5">\r
        {people.map((person, index) => (\r
          <li key={person} className="flex items-center gap-2">\r
            <label htmlFor={\`\${id}-\${index}\`} className="w-12 shrink-0 text-slate-700">\r
              {person}\r
            </label>\r
            <span className="relative flex-1">\r
              <input\r
                id={\`\${id}-\${index}\`}\r
                inputMode="numeric"\r
                value={shares[index]!.toLocaleString("ko-KR")}\r
                onChange={(event) => edit(index, event.target.value)}\r
                className="w-full rounded-md border border-slate-300 py-1.5 pr-7 pl-2 text-right text-slate-900 tabular-nums focus-visible:border-blue-600 focus-visible:ring-2 focus-visible:ring-blue-600/30 focus-visible:outline-none"\r
              />\r
              <span\r
                aria-hidden="true"\r
                className="absolute top-1/2 right-2 -translate-y-1/2 text-slate-400"\r
              >\r
                원\r
              </span>\r
            </span>\r
            <span className="w-8 shrink-0 text-[11px] text-slate-500">\r
              {edited.includes(index) ? labels.edited : ""}\r
            </span>\r
          </li>\r
        ))}\r
      </ul>\r
\r
      <div className="flex items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2">\r
        <p\r
          role="status"\r
          className={difference === 0 ? "text-emerald-700" : "font-medium text-rose-700"}\r
        >\r
          {difference === 0 ? (\r
            <span aria-hidden="true">✓ </span>\r
          ) : (\r
            <span aria-hidden="true">! </span>\r
          )}\r
          {balanceText}\r
        </p>\r
        <button\r
          type="button"\r
          disabled={difference === 0 || edited.length === 0 || free.length === 0}\r
          onClick={resplit}\r
          className="shrink-0 rounded-md border border-slate-300 bg-white px-2 py-1 text-xs text-slate-700 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:hidden"\r
        >\r
          {labels.resplit}\r
        </button>\r
      </div>\r
\r
      <button\r
        type="button"\r
        disabled={difference !== 0}\r
        onClick={() => onRequest?.(shares)}\r
        className="w-full rounded-lg bg-slate-900 py-2.5 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"\r
      >\r
        {labels.request}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};