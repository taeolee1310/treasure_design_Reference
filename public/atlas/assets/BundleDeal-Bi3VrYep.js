var e=`export interface BundleDealProps {\r
  readonly unitPrice: number;\r
  /** Quantity from which the bundle rate applies. */\r
  readonly threshold: number;\r
  /** Discount rate, e.g. 0.1 for 10%. */\r
  readonly rate: number;\r
  readonly quantity: number;\r
  readonly onQuantityChange: (quantity: number) => void;\r
  readonly max?: number;\r
  readonly format?: (value: number) => string;\r
  readonly labels?: {\r
    readonly applied: (percent: number) => string;\r
    readonly left: (count: number, percent: number) => string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  applied: (percent: number) => \`묶음 \${percent}% 할인 적용\`,\r
  left: (count: number, percent: number) => \`\${count}개 더 담으면 \${percent}% 할인\`,\r
};\r
\r
const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;\r
\r
/**\r
 * Quantity stepper that shows when the bundle price starts and what is left to reach\r
 * it ("1개 더 담으면 10% 할인"), then the total with and without the bundle once it\r
 * applies. The total is announced politely as it changes.\r
 */\r
export function BundleDeal({\r
  unitPrice,\r
  threshold,\r
  rate,\r
  quantity,\r
  onQuantityChange,\r
  max = 9,\r
  format = won,\r
  labels = DEFAULT_LABELS,\r
}: BundleDealProps) {\r
  const applies = quantity >= threshold;\r
  const full = unitPrice * quantity;\r
  const total = applies ? Math.round(full * (1 - rate)) : full;\r
  const percent = Math.round(rate * 100);\r
  const step =\r
    "grid size-8 place-items-center rounded-lg border border-slate-300 text-lg disabled:opacity-30";\r
\r
  return (\r
    <div className="grid gap-2">\r
      <div className="flex items-center gap-2">\r
        <button\r
          type="button"\r
          aria-label="수량 빼기"\r
          disabled={quantity <= 1}\r
          onClick={() => onQuantityChange(quantity - 1)}\r
          className={step}\r
        >\r
          −\r
        </button>\r
        <output aria-label="수량" className="w-8 text-center font-semibold tabular-nums">\r
          {quantity}\r
        </output>\r
        <button\r
          type="button"\r
          aria-label="수량 더하기"\r
          disabled={quantity >= max}\r
          onClick={() => onQuantityChange(quantity + 1)}\r
          className={step}\r
        >\r
          +\r
        </button>\r
        <span\r
          className={\`ml-2 rounded-full px-2 py-0.5 text-xs font-semibold \${applies ? "bg-emerald-100 text-emerald-800" : "bg-slate-100 text-slate-600"}\`}\r
        >\r
          {applies ? labels.applied(percent) : labels.left(threshold - quantity, percent)}\r
        </span>\r
      </div>\r
      <p aria-live="polite" className="text-sm text-slate-700 tabular-nums">\r
        {applies ? <s className="mr-2 text-slate-400">{format(full)}</s> : null}\r
        <b className="text-lg text-slate-900">{format(total)}</b>\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};