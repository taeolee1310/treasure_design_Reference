var e=`import { useId } from "react";\r
\r
export interface CartItem {\r
  readonly id: string;\r
  readonly name: string;\r
  readonly price: number;\r
  readonly quantity: number;\r
  readonly selected: boolean;\r
}\r
\r
export interface CartLabels {\r
  readonly selectAll: string;\r
  readonly decrease: (name: string) => string;\r
  readonly increase: (name: string) => string;\r
  readonly remove: (name: string) => string;\r
  readonly total: string;\r
  readonly order: (count: number) => string;\r
  readonly empty: string;\r
}\r
\r
export interface CartProps {\r
  readonly items: readonly CartItem[];\r
  readonly onChange: (items: readonly CartItem[]) => void;\r
  readonly onOrder: (items: readonly CartItem[]) => void;\r
  readonly maxQuantity?: number;\r
  readonly format?: (value: number) => string;\r
  readonly labels?: CartLabels;\r
}\r
\r
const won = (value: number) => \`\${value.toLocaleString("ko-KR")}원\`;\r
\r
const DEFAULT_LABELS: CartLabels = {\r
  selectAll: "전체 선택",\r
  decrease: (name) => \`\${name} 수량 줄이기\`,\r
  increase: (name) => \`\${name} 수량 늘리기\`,\r
  remove: (name) => \`\${name} 빼기\`,\r
  total: "주문 금액",\r
  order: (count) => \`\${count}개 상품 주문하기\`,\r
  empty: "장바구니가 비어 있어요",\r
};\r
\r
/**\r
 * Cart where each line can be included or left for later, its quantity changed and\r
 * removed. The total and the order button count only the selected lines, so what is\r
 * paid for is never a surprise.\r
 */\r
export function Cart({\r
  items,\r
  onChange,\r
  onOrder,\r
  maxQuantity = 9,\r
  format = won,\r
  labels = DEFAULT_LABELS,\r
}: CartProps) {\r
  const id = useId();\r
  const selected = items.filter((item) => item.selected);\r
  const total = selected.reduce((sum, item) => sum + item.price * item.quantity, 0);\r
  const update = (itemId: string, change: Partial<CartItem>) =>\r
    onChange(items.map((item) => (item.id === itemId ? { ...item, ...change } : item)));\r
\r
  if (items.length === 0) return <p className="text-sm text-slate-500">{labels.empty}</p>;\r
\r
  return (\r
    <div className="grid gap-3 text-sm">\r
      <label className="flex items-center gap-2 text-slate-700">\r
        <input\r
          type="checkbox"\r
          checked={selected.length === items.length}\r
          ref={(node) => {\r
            if (node) node.indeterminate = selected.length > 0 && selected.length < items.length;\r
          }}\r
          onChange={(event) =>\r
            onChange(items.map((item) => ({ ...item, selected: event.target.checked })))\r
          }\r
        />\r
        {labels.selectAll} ({selected.length}/{items.length})\r
      </label>\r
      <ul className="divide-y divide-slate-100 border-y border-slate-100">\r
        {items.map((item) => (\r
          <li key={item.id} className="flex items-center gap-2 py-2">\r
            <input\r
              type="checkbox"\r
              aria-labelledby={\`\${id}-\${item.id}\`}\r
              checked={item.selected}\r
              onChange={(event) => update(item.id, { selected: event.target.checked })}\r
            />\r
            <span className="min-w-0 flex-1">\r
              <span id={\`\${id}-\${item.id}\`} className="block truncate text-slate-900">\r
                {item.name}\r
              </span>\r
              <span className="text-xs text-slate-500 tabular-nums">\r
                {format(item.price * item.quantity)}\r
              </span>\r
            </span>\r
            <span className="flex items-center gap-1">\r
              <button\r
                type="button"\r
                aria-label={labels.decrease(item.name)}\r
                disabled={item.quantity <= 1}\r
                onClick={() => update(item.id, { quantity: item.quantity - 1 })}\r
                className="grid size-6 place-items-center rounded border border-slate-300 disabled:opacity-30"\r
              >\r
                −\r
              </button>\r
              <output aria-live="polite" className="w-5 text-center tabular-nums">\r
                {item.quantity}\r
              </output>\r
              <button\r
                type="button"\r
                aria-label={labels.increase(item.name)}\r
                disabled={item.quantity >= maxQuantity}\r
                onClick={() => update(item.id, { quantity: item.quantity + 1 })}\r
                className="grid size-6 place-items-center rounded border border-slate-300 disabled:opacity-30"\r
              >\r
                +\r
              </button>\r
            </span>\r
            <button\r
              type="button"\r
              aria-label={labels.remove(item.name)}\r
              onClick={() => onChange(items.filter((entry) => entry.id !== item.id))}\r
              className="text-slate-400 hover:text-slate-700"\r
            >\r
              ✕\r
            </button>\r
          </li>\r
        ))}\r
      </ul>\r
      <p className="flex justify-between">\r
        <span className="text-slate-600">{labels.total}</span>\r
        <b aria-live="polite" className="text-slate-900 tabular-nums">\r
          {format(total)}\r
        </b>\r
      </p>\r
      <button\r
        type="button"\r
        disabled={selected.length === 0}\r
        onClick={() => onOrder(selected)}\r
        className="rounded-lg bg-slate-900 py-2 font-semibold text-white disabled:opacity-40"\r
      >\r
        {labels.order(selected.length)}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};