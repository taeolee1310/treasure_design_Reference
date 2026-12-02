var e=`import { useId, useState } from "react";\r
\r
export interface PickupItem {\r
  readonly id: string;\r
  readonly name: string;\r
  readonly quantity: number;\r
}\r
\r
export interface PickupStore {\r
  readonly id: string;\r
  readonly name: string;\r
  /** Pin position on the map, in percent. */\r
  readonly x: number;\r
  readonly y: number;\r
  /** Units in stock per item id. */\r
  readonly stock: Readonly<Record<string, number>>;\r
}\r
\r
export interface PickupStoreFinderLabels {\r
  readonly cart: string;\r
  readonly map: string;\r
  readonly stores: string;\r
  readonly allAvailable: string;\r
  /** Reason a store cannot fill the cart, e.g. (item, missing) => \`\${item} \${missing}개 부족\`. */\r
  readonly shortage: (itemName: string, missing: number) => string;\r
  readonly increase: (itemName: string) => string;\r
  readonly decrease: (itemName: string) => string;\r
  /** Status for the chosen store; \`reasons\` is empty when it has everything. */\r
  readonly status: (storeName: string, reasons: readonly string[]) => string;\r
}\r
\r
export interface PickupStoreFinderProps {\r
  readonly items: readonly PickupItem[];\r
  readonly stores: readonly PickupStore[];\r
  readonly initialStoreId: string;\r
  readonly maxQuantity?: number;\r
  readonly labels: PickupStoreFinderLabels;\r
}\r
\r
/**\r
 * Pickup chooser that checks the whole cart against each store. Changing a quantity\r
 * re-checks every store at once; a store that falls short shows the same reason on its map\r
 * pin and its card. The chosen store is never switched for the person: it stays chosen,\r
 * marked as short, until they pick another one.\r
 */\r
export function PickupStoreFinder({\r
  items: initialItems,\r
  stores,\r
  initialStoreId,\r
  maxQuantity = 9,\r
  labels,\r
}: PickupStoreFinderProps) {\r
  const id = useId();\r
  const [items, setItems] = useState(initialItems);\r
  const [storeId, setStoreId] = useState(initialStoreId);\r
\r
  const reasonsFor = (store: PickupStore) =>\r
    items.flatMap((item) => {\r
      const missing = item.quantity - (store.stock[item.id] ?? 0);\r
      return missing > 0 ? [labels.shortage(item.name, missing)] : [];\r
    });\r
  const chosen = stores.find((store) => store.id === storeId)!;\r
\r
  function changeQuantity(itemId: string, delta: number) {\r
    setItems((current) =>\r
      current.map((item) =>\r
        item.id === itemId\r
          ? { ...item, quantity: Math.min(maxQuantity, Math.max(1, item.quantity + delta)) }\r
          : item,\r
      ),\r
    );\r
  }\r
\r
  const stepper =\r
    "grid size-6 place-items-center rounded border border-slate-300 text-slate-600 hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none disabled:text-slate-300";\r
\r
  return (\r
    <div className="space-y-2 text-sm">\r
      <ul aria-label={labels.cart} className="space-y-1">\r
        {items.map((item) => (\r
          <li key={item.id} className="flex items-center justify-between gap-2">\r
            <span className="text-slate-800">{item.name}</span>\r
            <span className="flex items-center gap-1.5">\r
              <button\r
                type="button"\r
                aria-label={labels.decrease(item.name)}\r
                disabled={item.quantity <= 1}\r
                onClick={() => changeQuantity(item.id, -1)}\r
                className={stepper}\r
              >\r
                −\r
              </button>\r
              <span className="w-4 text-center tabular-nums">{item.quantity}</span>\r
              <button\r
                type="button"\r
                aria-label={labels.increase(item.name)}\r
                disabled={item.quantity >= maxQuantity}\r
                onClick={() => changeQuantity(item.id, 1)}\r
                className={stepper}\r
              >\r
                +\r
              </button>\r
            </span>\r
          </li>\r
        ))}\r
      </ul>\r
\r
      <div className="flex gap-2">\r
        <div\r
          role="img"\r
          aria-label={labels.map}\r
          className="relative h-24 w-28 shrink-0 overflow-hidden rounded-lg bg-emerald-50"\r
        >\r
          <span\r
            aria-hidden="true"\r
            className="absolute top-1/2 left-0 h-3 w-full -rotate-12 bg-sky-200"\r
          />\r
          {stores.map((store) => {\r
            const short = reasonsFor(store).length > 0;\r
            return (\r
              <span\r
                key={store.id}\r
                aria-hidden="true"\r
                className={\`absolute grid -translate-1/2 place-items-center rounded-full font-semibold text-white \${store.id === storeId ? "size-6 bg-slate-900 ring-2 ring-white" : "size-4 bg-slate-500"} \${short ? "text-[11px]" : "text-[8px]"}\`}\r
                style={{ left: \`\${store.x}%\`, top: \`\${store.y}%\` }}\r
              >\r
                {short ? "!" : ""}\r
                {short && <span className="absolute inset-0 rounded-full ring-2 ring-amber-400" />}\r
              </span>\r
            );\r
          })}\r
        </div>\r
\r
        <fieldset className="min-w-0 flex-1">\r
          <legend className="sr-only">{labels.stores}</legend>\r
          <div className="space-y-1">\r
            {stores.map((store) => {\r
              const reasons = reasonsFor(store);\r
              return (\r
                <label\r
                  key={store.id}\r
                  className="flex cursor-pointer items-baseline justify-between gap-2 rounded-lg border border-slate-200 px-2.5 py-1 has-checked:border-slate-900 has-checked:bg-slate-50 has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
                >\r
                  <input\r
                    type="radio"\r
                    name={\`\${id}-store\`}\r
                    checked={store.id === storeId}\r
                    onChange={() => setStoreId(store.id)}\r
                    className="sr-only"\r
                  />\r
                  <span className="shrink-0 font-medium text-slate-900">{store.name}</span>\r
                  <span\r
                    className={\`truncate text-xs \${reasons.length ? "text-amber-700" : "text-emerald-700"}\`}\r
                  >\r
                    <span aria-hidden="true">{reasons.length ? "! " : "✓ "}</span>\r
                    {reasons.length ? reasons.join(", ") : labels.allAvailable}\r
                  </span>\r
                </label>\r
              );\r
            })}\r
          </div>\r
        </fieldset>\r
      </div>\r
\r
      <p role="status" className="border-t border-slate-100 pt-1.5 text-slate-700">\r
        {labels.status(chosen.name, reasonsFor(chosen))}\r
      </p>\r
    </div>\r
  );\r
}\r
`;export{e as default};