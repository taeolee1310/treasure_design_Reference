var e=`import { useId, useState } from "react";\r
\r
export interface CheckoutLine {\r
  readonly label: string;\r
  /** Negative for discounts. */\r
  readonly amount: number;\r
}\r
\r
export interface CheckoutSummaryLabels {\r
  readonly title: string;\r
  readonly total: string;\r
  readonly consent: string;\r
  readonly pay: (total: string) => string;\r
}\r
\r
export interface CheckoutSummaryProps {\r
  readonly lines: readonly CheckoutLine[];\r
  readonly onPay: (total: number) => void;\r
  readonly format?: (value: number) => string;\r
  readonly labels?: CheckoutSummaryLabels;\r
}\r
\r
const won = (value: number) =>\r
  \`\${value < 0 ? "−" : ""}\${Math.abs(value).toLocaleString("ko-KR")}원\`;\r
\r
const DEFAULT_LABELS: CheckoutSummaryLabels = {\r
  title: "결제 금액",\r
  total: "최종 결제 금액",\r
  consent: "주문 내용을 확인했고 결제에 동의해요(필수)",\r
  pay: (total) => \`\${total} 결제하기\`,\r
};\r
\r
/**\r
 * Last look before paying: every amount that makes up the total on its own line,\r
 * discounts shown as minus amounts, and a pay button that repeats the exact total and\r
 * waits for the required agreement.\r
 */\r
export function CheckoutSummary({\r
  lines,\r
  onPay,\r
  format = won,\r
  labels = DEFAULT_LABELS,\r
}: CheckoutSummaryProps) {\r
  const id = useId();\r
  const [agreed, setAgreed] = useState(false);\r
  const total = lines.reduce((sum, line) => sum + line.amount, 0);\r
  return (\r
    <section aria-labelledby={id} className="grid gap-3 text-sm">\r
      <h3 id={id} className="font-semibold text-slate-900">\r
        {labels.title}\r
      </h3>\r
      <dl className="grid gap-1.5">\r
        {lines.map((line) => (\r
          <div key={line.label} className="flex justify-between">\r
            <dt className="text-slate-600">{line.label}</dt>\r
            <dd className={\`tabular-nums \${line.amount < 0 ? "text-rose-600" : "text-slate-900"}\`}>\r
              {format(line.amount)}\r
            </dd>\r
          </div>\r
        ))}\r
        <div className="mt-1 flex justify-between border-t border-slate-200 pt-2 text-base font-bold text-slate-900">\r
          <dt>{labels.total}</dt>\r
          <dd aria-live="polite" className="tabular-nums">\r
            {format(total)}\r
          </dd>\r
        </div>\r
      </dl>\r
      <label className="flex items-start gap-2 text-xs text-slate-700">\r
        <input\r
          type="checkbox"\r
          checked={agreed}\r
          onChange={(event) => setAgreed(event.target.checked)}\r
          className="mt-0.5"\r
        />\r
        {labels.consent}\r
      </label>\r
      <button\r
        type="button"\r
        disabled={!agreed}\r
        onClick={() => onPay(total)}\r
        className="rounded-lg bg-slate-900 py-2.5 font-semibold text-white disabled:opacity-40"\r
      >\r
        {labels.pay(format(total))}\r
      </button>\r
    </section>\r
  );\r
}\r
`;export{e as default};