var e=`export interface DiscountBadgeProps {\r
  /** Verified reference price (e.g. the price it actually sold at for 30 days). */\r
  readonly referencePrice: number | null;\r
  readonly price: number;\r
  /** What the reference is, e.g. "최근 30일 판매가". */\r
  readonly referenceLabel: string;\r
  readonly format?: (value: number) => string;\r
  readonly labels?: {\r
    /** Visible basis, e.g. "최근 30일 판매가 39,000원 기준". */\r
    readonly basis: (reference: string) => string;\r
    /** Sentence read by screen readers. */\r
    readonly spoken: (reference: string, percent: number) => string;\r
  };\r
}\r
\r
const DEFAULT_LABELS = {\r
  basis: (reference: string) => \`\${reference} 기준\`,\r
  spoken: (reference: string, percent: number) => \`\${reference}보다 \${percent}% 낮은 가격\`,\r
};\r
\r
const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;\r
\r
/**\r
 * Discount percentage computed from a verified reference price, rounded down so it\r
 * never overstates the saving. With no verified reference it shows nothing, and screen\r
 * readers hear the whole sentence with the reference, not just "45%".\r
 */\r
export function DiscountBadge({\r
  referencePrice,\r
  price,\r
  referenceLabel,\r
  format = won,\r
  labels = DEFAULT_LABELS,\r
}: DiscountBadgeProps) {\r
  if (!referencePrice || referencePrice <= price) return null;\r
  const reference = \`\${referenceLabel} \${format(referencePrice)}\`;\r
  const percent = Math.floor(((referencePrice - price) / referencePrice) * 100);\r
  return (\r
    <span className="inline-flex items-baseline gap-1.5">\r
      <span\r
        aria-hidden="true"\r
        className="rounded bg-rose-600 px-1.5 py-0.5 text-sm font-bold text-white tabular-nums"\r
      >\r
        {percent}%\r
      </span>\r
      <span aria-hidden="true" className="text-xs text-slate-500">\r
        {labels.basis(reference)}\r
      </span>\r
      <span className="sr-only">{labels.spoken(reference, percent)}</span>\r
    </span>\r
  );\r
}\r
`;export{e as default};