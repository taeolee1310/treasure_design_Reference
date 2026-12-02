var e=`import { useId, useState } from "react";\r
\r
export interface CancelItem {\r
  readonly id: string;\r
  readonly name: string;\r
  readonly price: number;\r
}\r
\r
export interface OrderCancellationLabels {\r
  readonly items: string;\r
  readonly reason: string;\r
  readonly noReason: string;\r
  readonly refund: string;\r
  readonly couponBack: string;\r
  readonly refundTotal: string;\r
  readonly method: string;\r
  readonly submit: (count: number) => string;\r
  readonly done: (amount: string) => string;\r
}\r
\r
export interface OrderCancellationProps {\r
  readonly items: readonly CancelItem[];\r
  readonly reasons: readonly string[];\r
  /** Coupon discount that is taken back when the order drops below its condition. */\r
  readonly couponBack: (keptTotal: number) => number;\r
  readonly refundMethod: string;\r
  readonly onCancel: (ids: readonly string[], reason: string) => void;\r
  readonly format?: (value: number) => string;\r
  readonly labels?: OrderCancellationLabels;\r
}\r
\r
const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;\r
\r
const DEFAULT_LABELS: OrderCancellationLabels = {\r
  items: "취소할 상품",\r
  reason: "취소 사유",\r
  noReason: "사유를 골라 주세요",\r
  refund: "상품 금액",\r
  couponBack: "쿠폰 할인 회수",\r
  refundTotal: "환불 예정 금액",\r
  method: "환불 방법",\r
  submit: (count) => \`\${count}개 상품 취소하기\`,\r
  done: (amount) => \`취소를 접수했어요. \${amount}을 환불해 드려요.\`,\r
};\r
\r
/**\r
 * Partial or full cancellation: choose items, pick a reason, and see the refund worked\r
 * out before submitting, including any coupon discount that is taken back and where\r
 * the money goes.\r
 */\r
export function OrderCancellation({\r
  items,\r
  reasons,\r
  couponBack,\r
  refundMethod,\r
  onCancel,\r
  format = won,\r
  labels = DEFAULT_LABELS,\r
}: OrderCancellationProps) {\r
  const id = useId();\r
  const [chosen, setChosen] = useState<readonly string[]>([]);\r
  const [reason, setReason] = useState("");\r
  const [done, setDone] = useState<string | null>(null);\r
  const cancelled = items.filter((item) => chosen.includes(item.id));\r
  const amount = cancelled.reduce((sum, item) => sum + item.price, 0);\r
  const kept = items.reduce((sum, item) => sum + item.price, 0) - amount;\r
  const back = cancelled.length > 0 ? couponBack(kept) : 0;\r
  const refund = amount - back;\r
\r
  if (done) {\r
    return (\r
      <p role="status" className="text-sm text-slate-700">\r
        {labels.done(done)}\r
      </p>\r
    );\r
  }\r
\r
  return (\r
    <div className="grid gap-3 text-sm">\r
      <fieldset className="grid gap-1.5">\r
        <legend className="mb-1 font-semibold text-slate-900">{labels.items}</legend>\r
        {items.map((item) => (\r
          <label key={item.id} className="flex items-center gap-2">\r
            <input\r
              type="checkbox"\r
              checked={chosen.includes(item.id)}\r
              onChange={(event) =>\r
                setChosen((current) =>\r
                  event.target.checked\r
                    ? [...current, item.id]\r
                    : current.filter((entry) => entry !== item.id),\r
                )\r
              }\r
            />\r
            <span className="flex-1">{item.name}</span>\r
            <span className="tabular-nums text-slate-600">{format(item.price)}</span>\r
          </label>\r
        ))}\r
      </fieldset>\r
      <label className="grid gap-1 font-medium text-slate-800">\r
        {labels.reason}\r
        <select\r
          value={reason}\r
          onChange={(event) => setReason(event.target.value)}\r
          className="rounded-lg border border-slate-300 px-3 py-2 font-normal"\r
        >\r
          <option value="">{labels.noReason}</option>\r
          {reasons.map((item) => (\r
            <option key={item}>{item}</option>\r
          ))}\r
        </select>\r
      </label>\r
      <dl aria-labelledby={\`\${id}-total\`} className="grid gap-1 rounded-lg bg-slate-50 p-3">\r
        <div className="flex justify-between">\r
          <dt className="text-slate-600">{labels.refund}</dt>\r
          <dd className="tabular-nums">{format(amount)}</dd>\r
        </div>\r
        <div className="flex justify-between">\r
          <dt className="text-slate-600">{labels.couponBack}</dt>\r
          <dd className="text-rose-600 tabular-nums">−{format(back)}</dd>\r
        </div>\r
        <div className="flex justify-between border-t border-slate-200 pt-1 font-bold">\r
          <dt id={\`\${id}-total\`}>{labels.refundTotal}</dt>\r
          <dd aria-live="polite" className="tabular-nums">\r
            {format(refund)}\r
          </dd>\r
        </div>\r
        <div className="flex justify-between text-xs text-slate-500">\r
          <dt>{labels.method}</dt>\r
          <dd>{refundMethod}</dd>\r
        </div>\r
      </dl>\r
      <button\r
        type="button"\r
        disabled={cancelled.length === 0 || reason === ""}\r
        onClick={() => {\r
          onCancel(chosen, reason);\r
          setDone(format(refund));\r
        }}\r
        className="rounded-lg bg-slate-900 py-2 font-semibold text-white disabled:opacity-40"\r
      >\r
        {labels.submit(cancelled.length)}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};