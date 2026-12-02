var e=`import { useId, useState } from "react";\r
\r
export interface ReceiptLine {\r
  readonly name: string;\r
  readonly quantity: number;\r
  readonly price: number;\r
}\r
\r
export interface ReceiptSummaryProps {\r
  readonly items: readonly ReceiptLine[];\r
  readonly discount?: number;\r
  readonly shipping?: number;\r
  readonly paidWith: string;\r
  readonly currency?: (value: number) => string;\r
  readonly labels?: {\r
    readonly items: (count: number) => string;\r
    readonly subtotal: string;\r
    readonly discount: string;\r
    readonly shipping: string;\r
    readonly total: string;\r
    readonly free: string;\r
  };\r
}\r
\r
const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;\r
const DEFAULT_LABELS = {\r
  items: (count: number) => \`품목 \${count}개\`,\r
  subtotal: "상품 금액",\r
  discount: "할인",\r
  shipping: "배송비",\r
  free: "무료",\r
  total: "결제 금액",\r
};\r
\r
/**\r
 * Order summary that leads with the total and how it was paid, with the line items one\r
 * tap away. Amounts are right-aligned with tabular numbers, and discounts carry a minus\r
 * sign, not only a color.\r
 */\r
export function ReceiptSummary({\r
  items,\r
  discount = 0,\r
  shipping = 0,\r
  paidWith,\r
  currency = won,\r
  labels = DEFAULT_LABELS,\r
}: ReceiptSummaryProps) {\r
  const id = useId();\r
  const [open, setOpen] = useState(false);\r
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);\r
  const total = subtotal - discount + shipping;\r
  const row = "flex justify-between gap-3";\r
\r
  return (\r
    <section className="rounded-2xl border border-slate-200 bg-white p-4 text-sm tabular-nums">\r
      <div className="flex items-baseline justify-between">\r
        <span className="font-semibold text-slate-900">{labels.total}</span>\r
        <span className="text-xl font-bold text-slate-900">{currency(total)}</span>\r
      </div>\r
      <p className="mt-0.5 text-right text-xs text-slate-500">{paidWith}</p>\r
      <button\r
        type="button"\r
        aria-expanded={open}\r
        aria-controls={id}\r
        onClick={() => setOpen((value) => !value)}\r
        className="mt-3 flex w-full justify-between border-t border-slate-100 pt-3 text-left text-slate-700"\r
      >\r
        {labels.items(items.length)}\r
        <span\r
          aria-hidden="true"\r
          className={\`transition-transform motion-reduce:transition-none \${open ? "rotate-180" : ""}\`}\r
        >\r
          ▾\r
        </span>\r
      </button>\r
      <div id={id} hidden={!open} className="mt-2 grid gap-1.5 text-slate-700">\r
        {items.map((item) => (\r
          <p key={item.name} className={row}>\r
            <span>\r
              {item.name} × {item.quantity}\r
            </span>\r
            <span>{currency(item.price * item.quantity)}</span>\r
          </p>\r
        ))}\r
      </div>\r
      <dl className="mt-3 grid gap-1.5 border-t border-dashed border-slate-200 pt-3 text-slate-600">\r
        <div className={row}>\r
          <dt>{labels.subtotal}</dt>\r
          <dd>{currency(subtotal)}</dd>\r
        </div>\r
        {discount > 0 ? (\r
          <div className={row}>\r
            <dt>{labels.discount}</dt>\r
            <dd className="text-rose-600">−{currency(discount)}</dd>\r
          </div>\r
        ) : null}\r
        <div className={row}>\r
          <dt>{labels.shipping}</dt>\r
          <dd>{shipping === 0 ? labels.free : currency(shipping)}</dd>\r
        </div>\r
      </dl>\r
    </section>\r
  );\r
}\r
`;export{e as default};