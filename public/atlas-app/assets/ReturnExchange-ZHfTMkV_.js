var e=`import { useId, useState } from "react";\r
\r
export interface ReturnItem {\r
  readonly id: string;\r
  readonly name: string;\r
  /** Chosen option shown under the name, e.g. "270". */\r
  readonly option?: string;\r
  readonly price: number;\r
  /** Options to exchange into; without them an exchange sends the same option again. */\r
  readonly options?: readonly string[];\r
}\r
\r
export interface ReturnReason {\r
  readonly id: string;\r
  readonly label: string;\r
  /** Who pays the shipping for this reason. */\r
  readonly payer: "customer" | "seller";\r
}\r
\r
export type ReturnMode = "exchange" | "return";\r
\r
export interface ReturnSummary {\r
  readonly mode: ReturnMode;\r
  readonly count: number;\r
  readonly reason: ReturnReason | null;\r
  /** Shipping fee for this request; 0 when the seller pays. */\r
  readonly fee: number;\r
  /** Refund after the fee, for returns. */\r
  readonly refund: number;\r
}\r
\r
export interface ReturnExchangeLabels {\r
  readonly items: string;\r
  readonly mode: string;\r
  readonly exchange: string;\r
  readonly return: string;\r
  readonly reason: string;\r
  readonly choose: string;\r
  /** Name of an item's new-option select, e.g. (item) => \`\${item} 교환할 사이즈\`. */\r
  readonly newOption: (itemName: string) => string;\r
  readonly summary: (summary: ReturnSummary) => string;\r
  readonly submit: (summary: ReturnSummary) => string;\r
}\r
\r
export interface ReturnExchangeProps {\r
  readonly items: readonly ReturnItem[];\r
  readonly reasons: readonly ReturnReason[];\r
  /** Round-trip fee for an exchange and one-way fee for a return. */\r
  readonly fees: { readonly exchange: number; readonly return: number };\r
  readonly labels: ReturnExchangeLabels;\r
  readonly format?: (value: number) => string;\r
  readonly onSubmit?: (request: {\r
    mode: ReturnMode;\r
    items: readonly { id: string; option?: string }[];\r
    reason: string;\r
  }) => void;\r
}\r
\r
/**\r
 * Return or exchange request for part of an order. Only the ticked items are included; the\r
 * reason decides who pays shipping, and the fee and refund are spelled out before the request\r
 * is sent. Exchanges ask for the new option of each item that has one.\r
 */\r
export function ReturnExchange({\r
  items,\r
  reasons,\r
  fees,\r
  labels,\r
  format = (value) => \`\${value.toLocaleString("ko-KR")}원\`,\r
  onSubmit,\r
}: ReturnExchangeProps) {\r
  const id = useId();\r
  const [picked, setPicked] = useState<readonly string[]>([]);\r
  const [mode, setMode] = useState<ReturnMode>("exchange");\r
  const [reasonId, setReasonId] = useState("");\r
  const [options, setOptions] = useState<Record<string, string>>({});\r
  const reason = reasons.find((candidate) => candidate.id === reasonId) ?? null;\r
  const chosen = items.filter((item) => picked.includes(item.id));\r
  const fee = reason?.payer === "customer" ? fees[mode] : 0;\r
  const total = chosen.reduce((sum, item) => sum + item.price, 0);\r
  const summary: ReturnSummary = {\r
    mode,\r
    count: chosen.length,\r
    reason,\r
    fee,\r
    refund: Math.max(total - fee, 0),\r
  };\r
  const missingOption =\r
    mode === "exchange" && chosen.some((item) => item.options && !options[item.id]);\r
  const ready = chosen.length > 0 && reason !== null && !missingOption;\r
\r
  function toggle(itemId: string) {\r
    setPicked((current) =>\r
      current.includes(itemId)\r
        ? current.filter((idValue) => idValue !== itemId)\r
        : [...current, itemId],\r
    );\r
  }\r
\r
  return (\r
    <div className="space-y-2.5 text-sm">\r
      <fieldset>\r
        <legend className="sr-only">{labels.items}</legend>\r
        <ul className="divide-y divide-slate-100 rounded-lg border border-slate-200">\r
          {items.map((item) => {\r
            const checked = picked.includes(item.id);\r
            return (\r
              <li key={item.id} className="flex items-center gap-2 px-2.5 py-1.5">\r
                <label className="flex min-w-0 flex-1 cursor-pointer items-center gap-2">\r
                  <input\r
                    type="checkbox"\r
                    checked={checked}\r
                    onChange={() => toggle(item.id)}\r
                    className="size-4 accent-slate-900"\r
                  />\r
                  <span className="min-w-0 truncate text-slate-900">\r
                    {item.name}\r
                    {item.option ? (\r
                      <span className="text-xs text-slate-500"> · {item.option}</span>\r
                    ) : null}\r
                  </span>\r
                </label>\r
                {checked && mode === "exchange" && item.options ? (\r
                  <select\r
                    aria-label={labels.newOption(item.name)}\r
                    value={options[item.id] ?? ""}\r
                    onChange={(event) => setOptions({ ...options, [item.id]: event.target.value })}\r
                    className="rounded-md border border-slate-300 px-1 py-0.5 text-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
                  >\r
                    <option value="">{labels.choose}</option>\r
                    {item.options\r
                      .filter((option) => option !== item.option)\r
                      .map((option) => (\r
                        <option key={option}>{option}</option>\r
                      ))}\r
                  </select>\r
                ) : (\r
                  <span className="shrink-0 text-xs text-slate-500 tabular-nums">\r
                    {format(item.price)}\r
                  </span>\r
                )}\r
              </li>\r
            );\r
          })}\r
        </ul>\r
      </fieldset>\r
\r
      <div className="flex gap-2">\r
        <div\r
          role="radiogroup"\r
          aria-label={labels.mode}\r
          className="flex shrink-0 rounded-lg bg-slate-100 p-0.5 text-xs"\r
        >\r
          {(["exchange", "return"] as const).map((option) => (\r
            <label\r
              key={option}\r
              className="cursor-pointer rounded-md px-2.5 py-1 text-slate-600 has-checked:bg-white has-checked:font-semibold has-checked:text-slate-900 has-checked:shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-blue-600"\r
            >\r
              <input\r
                type="radio"\r
                name={\`\${id}-mode\`}\r
                checked={mode === option}\r
                onChange={() => setMode(option)}\r
                className="sr-only"\r
              />\r
              {labels[option]}\r
            </label>\r
          ))}\r
        </div>\r
        <select\r
          aria-label={labels.reason}\r
          value={reasonId}\r
          onChange={(event) => setReasonId(event.target.value)}\r
          className="min-w-0 flex-1 rounded-lg border border-slate-300 px-2 text-xs focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:outline-none"\r
        >\r
          <option value="">{labels.reason}</option>\r
          {reasons.map((option) => (\r
            <option key={option.id} value={option.id}>\r
              {option.label}\r
            </option>\r
          ))}\r
        </select>\r
      </div>\r
\r
      <p\r
        role="status"\r
        className="min-h-8 rounded-lg bg-slate-50 px-2.5 py-1.5 text-xs text-slate-700"\r
      >\r
        {labels.summary(summary)}\r
      </p>\r
\r
      <button\r
        type="button"\r
        disabled={!ready}\r
        onClick={() =>\r
          reason &&\r
          onSubmit?.({\r
            mode,\r
            reason: reason.id,\r
            items: chosen.map((item) => ({ id: item.id, option: options[item.id] })),\r
          })\r
        }\r
        className="w-full rounded-lg bg-slate-900 py-2 font-semibold text-white hover:bg-slate-700 focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:outline-none disabled:bg-slate-200 disabled:text-slate-500"\r
      >\r
        {labels.submit(summary)}\r
      </button>\r
    </div>\r
  );\r
}\r
`;export{e as default};